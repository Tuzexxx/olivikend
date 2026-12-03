/**
 * GPU WebGL Liquid-Prism Fullscreen Stage
 * Renders edge-to-edge photography with object-fit: cover math,
 * organic liquid displacement transitions, subtle rainbow prism dispersion
 * on wave crests, Ken-Burns motion, and automatic HTML/CSS fallback.
 */

const VERTEX_SHADER = `
  attribute vec2 aPos;
  varying vec2 vUv;
  void main() {
    vUv = aPos * 0.5 + 0.5;
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  varying vec2 vUv;

  uniform sampler2D uTexA;
  uniform sampler2D uTexB;
  uniform vec2 uRes;
  uniform vec2 uImgResA;
  uniform vec2 uImgResB;
  uniform vec2 uFocalA;
  uniform vec2 uFocalB;
  uniform float uZoomA;
  uniform float uZoomB;
  uniform float uMix;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uVelocity;
  uniform float uMotion;

  vec2 coverUV(vec2 uv, vec2 canvasRes, vec2 imgRes, float zoom, vec2 focalTopDown) {
    float canvasAspect = canvasRes.x / max(canvasRes.y, 1.0);
    float imgAspect = imgRes.x / max(imgRes.y, 1.0);
    vec2 scale = vec2(1.0);
    if (canvasAspect > imgAspect) {
      scale.y = imgAspect / canvasAspect;
    } else {
      scale.x = canvasAspect / imgAspect;
    }
    scale /= max(zoom, 1.0);
    vec2 focal = vec2(focalTopDown.x, 1.0 - focalTopDown.y);
    vec2 halfSpan = scale * 0.5;
    vec2 safeFocal = clamp(focal, halfSpan, 1.0 - halfSpan);
    return (uv - 0.5) * scale + safeFocal;
  }

  float liquidWave(vec2 p, float t) {
    float w1 = sin(p.x * 3.8 + t * 0.9) * cos(p.y * 3.1 - t * 0.7);
    float w2 = sin((p.x + p.y) * 6.2 - t * 1.1) * 0.5;
    return (w1 + w2) * 0.66;
  }

  void main() {
    float m = smoothstep(0.0, 1.0, uMix);
    float crest = sin(m * 3.14159265);
    float velBoost = clamp(abs(uVelocity) * 0.0022, 0.0, 0.025) * uMotion;

    vec2 mouseOffset = (uMouse - 0.5) * 0.016 * uMotion;
    float field = liquidWave(vUv, uTime * uMotion);
    vec2 disp = vec2(
      cos(vUv.y * 5.0 + uTime * 0.8 * uMotion),
      sin(vUv.x * 4.5 - uTime * 0.7 * uMotion)
    ) * (0.045 * crest * uMotion + velBoost);

    disp += field * 0.022 * crest * uMotion;

    // Subtle rainbow prism dispersion exclusively along the liquid wave crest
    float prism = (0.009 * crest + velBoost * 0.35) * uMotion;

    vec2 uvA = coverUV(vUv + disp * m + mouseOffset, uRes, uImgResA, uZoomA, uFocalA);
    vec2 uvB = coverUV(vUv - disp * (1.0 - m) + mouseOffset * 1.15, uRes, uImgResB, uZoomB, uFocalB);

    vec3 colA = vec3(
      texture2D(uTexA, clamp(uvA + vec2(prism, 0.0), 0.001, 0.999)).r,
      texture2D(uTexA, clamp(uvA, 0.001, 0.999)).g,
      texture2D(uTexA, clamp(uvA - vec2(prism, 0.0), 0.001, 0.999)).b
    );

    vec3 colB = vec3(
      texture2D(uTexB, clamp(uvB + vec2(prism, 0.0), 0.001, 0.999)).r,
      texture2D(uTexB, clamp(uvB, 0.001, 0.999)).g,
      texture2D(uTexB, clamp(uvB - vec2(prism, 0.0), 0.001, 0.999)).b
    );

    // Organic radial-wave wipe blended smoothly with cross-dissolve
    float wipe = smoothstep(m - 0.28, m + 0.28, (1.0 - vUv.y) * 0.72 + vUv.x * 0.28 + field * 0.14);
    float blend = mix(m, 1.0 - wipe, 0.55 * crest);

    vec3 finalCol = mix(colA, colB, clamp(blend, 0.0, 1.0));
    gl_FragColor = vec4(finalCol, 1.0);
  }
`;

export function createWebGLStage({ canvas, fallbackImgs, shots, initialPaused = false }) {
  const state = {
    progress: 0,
    velocity: 0,
    mouseX: 0.5,
    mouseY: 0.5,
    targetMouseX: 0.5,
    targetMouseY: 0.5,
    paused: initialPaused,
    webglReady: false,
    destroyed: false
  };

  let gl = null;
  let program = null;
  let rafId = null;
  let uniforms = {};
  const textures = new Map();
  const imgMeta = new Map();

  function updateFallbackDOM() {
    if (!fallbackImgs || fallbackImgs.length === 0) return;
    const maxIdx = shots.length - 1;
    const p = Math.max(0, Math.min(maxIdx, state.progress));
    const idxA = Math.min(maxIdx, Math.floor(p));
    const idxB = Math.min(maxIdx, idxA + 1);
    const frac = p - idxA;

    fallbackImgs.forEach((img, idx) => {
      let opacity = 0;
      if (idx === idxA && idx === idxB) opacity = 1;
      else if (idx === idxA) opacity = 1 - frac;
      else if (idx === idxB) opacity = frac;

      img.style.opacity = opacity.toFixed(3);
      const shot = shots[idx];
      if (shot) {
        const localProgress = idx === idxA ? frac : 0;
        const zoom = shot.zoomStart + (shot.zoomEnd - shot.zoomStart) * (state.paused ? 0 : localProgress);
        img.style.transform = `scale(${zoom.toFixed(4)})`;
      }
    });
  }

  function compileShader(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  function initWebGL() {
    if (!canvas) return false;
    gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' });
    if (!gl) return false;

    const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return false;

    program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false;

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(program, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const names = [
      'uTexA', 'uTexB', 'uRes', 'uImgResA', 'uImgResB',
      'uFocalA', 'uFocalB', 'uZoomA', 'uZoomB', 'uMix',
      'uTime', 'uMouse', 'uVelocity', 'uMotion'
    ];
    names.forEach((n) => {
      uniforms[n] = gl.getUniformLocation(program, n);
    });

    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    resize();

    const uniqueUrls = [...new Set(shots.map((s) => s.src))];
    let loadedCount = 0;

    uniqueUrls.forEach((url) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        if (state.destroyed || !gl) return;
        const tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        textures.set(url, tex);
        imgMeta.set(url, [img.naturalWidth || 1600, img.naturalHeight || 1066]);

        loadedCount += 1;
        if (textures.has(shots[0].src) && loadedCount >= 2) {
          state.webglReady = true;
          canvas.style.opacity = '1';
          render(performance.now());
        }
      };
      img.src = url;
    });

    return true;
  }

  function resize() {
    if (!canvas || !gl) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
    canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
    gl.viewport(0, 0, canvas.width, canvas.height);
  }

  function render(now) {
    if (state.destroyed) return;

    state.mouseX += (state.targetMouseX - state.mouseX) * 0.08;
    state.mouseY += (state.targetMouseY - state.mouseY) * 0.08;
    state.velocity *= 0.9;

    if (!state.webglReady || !gl || !program) {
      updateFallbackDOM();
      if (!state.paused) rafId = requestAnimationFrame(render);
      return;
    }

    const maxIdx = shots.length - 1;
    const p = Math.max(0, Math.min(maxIdx, state.progress));
    const idxA = Math.min(maxIdx, Math.floor(p));
    const idxB = Math.min(maxIdx, idxA + 1);
    const frac = p - idxA;

    const shotA = shots[idxA];
    const shotB = shots[idxB];
    const texA = textures.get(shotA.src) || textures.values().next().value;
    const texB = textures.get(shotB.src) || texA;

    if (!texA || !texB) {
      updateFallbackDOM();
      if (!state.paused) rafId = requestAnimationFrame(render);
      return;
    }

    const resA = imgMeta.get(shotA.src) || [1600, 1066];
    const resB = imgMeta.get(shotB.src) || resA;

    const zoomA = shotA.zoomStart + (shotA.zoomEnd - shotA.zoomStart) * (state.paused ? 0 : frac);
    const zoomB = shotB.zoomStart + (shotB.zoomEnd - shotB.zoomStart) * (state.paused ? 0 : (1 - frac) * 0.2);

    gl.useProgram(program);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texA);
    gl.uniform1i(uniforms.uTexA, 0);

    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, texB);
    gl.uniform1i(uniforms.uTexB, 1);

    gl.uniform2f(uniforms.uRes, canvas.width, canvas.height);
    gl.uniform2f(uniforms.uImgResA, resA[0], resA[1]);
    gl.uniform2f(uniforms.uImgResB, resB[0], resB[1]);
    gl.uniform2f(uniforms.uFocalA, shotA.focal[0], shotA.focal[1]);
    gl.uniform2f(uniforms.uFocalB, shotB.focal[0], shotB.focal[1]);
    gl.uniform1f(uniforms.uZoomA, zoomA);
    gl.uniform1f(uniforms.uZoomB, zoomB);
    gl.uniform1f(uniforms.uMix, frac);
    gl.uniform1f(uniforms.uTime, now * 0.001);
    gl.uniform2f(uniforms.uMouse, state.mouseX, 1.0 - state.mouseY);
    gl.uniform1f(uniforms.uVelocity, state.velocity);
    gl.uniform1f(uniforms.uMotion, state.paused ? 0.0 : 1.0);

    gl.drawArrays(gl.TRIANGLES, 0, 6);

    if (!state.paused) {
      rafId = requestAnimationFrame(render);
    }
  }

  const onResize = () => {
    resize();
    if (state.paused) render(performance.now());
  };

  const onPointerMove = (e) => {
    state.targetMouseX = e.clientX / Math.max(window.innerWidth, 1);
    state.targetMouseY = e.clientY / Math.max(window.innerHeight, 1);
  };

  window.addEventListener('resize', onResize, { passive: true });
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  initWebGL();
  updateFallbackDOM();
  if (!state.paused) {
    rafId = requestAnimationFrame(render);
  }

  return {
    setProgress(val) {
      state.progress = val;
      if (state.paused) {
        updateFallbackDOM();
        render(performance.now());
      }
    },
    setVelocity(v) {
      state.velocity = v;
    },
    setPaused(paused) {
      state.paused = paused;
      cancelAnimationFrame(rafId);
      if (paused) {
        updateFallbackDOM();
        render(performance.now());
      } else {
        rafId = requestAnimationFrame(render);
      }
    },
    destroy() {
      state.destroyed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
    }
  };
}
