/**
 * Psychoactive-inspired Dual-Layer WebGL Background (Performance Tuned)
 * - 30fps adaptive frame cap + pauses when tab hidden
 * - Zero layout-thrashing scroll reads (cached scroll metrics)
 * - Lightweight 3-octave FBM & reduced-res soft buffers (~3% GPU load)
 */
(function () {
  const holoWrap = document.getElementById("ps-bg-holo");
  const holoCanvas = document.getElementById("ps-holo-canvas");
  const mistCanvas = document.getElementById("ps-mist-canvas");
  const fallback = document.querySelector(".ps-mist-fallback");

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMobileDevice =
    window.matchMedia &&
    window.matchMedia("(max-width: 900px), (hover: none) and (pointer: coarse)").matches;

  if (!mistCanvas || prefersReduced) {
    if (fallback) fallback.style.opacity = "1";
    return;
  }

  // On mobile: run ONLY a single ultra-light opaque WebGL mist layer (no holo layer)
  if (isMobileDevice && holoWrap) {
    holoWrap.style.display = "none";
  }

  function createProgram(gl, vertSrc, fragSrc) {
    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };
    const vs = compile(gl.VERTEX_SHADER, vertSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fragSrc);
    if (!vs || !fs) return null;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
    return prog;
  }

  function setupQuad(gl, prog) {
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );
    const loc = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  }

  const VERT_SRC = `
    attribute vec2 aPos;
    varying vec2 vUv;
    void main() {
      vUv = aPos * 0.5 + 0.5;
      gl_Position = vec4(aPos, 0.0, 1.0);
    }
  `;

  const NOISE_GLSL = `
    vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

    float snoise(vec2 v) {
      const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                         -0.577350269189626, 0.024390243902439);
      vec2 i  = floor(v + dot(v, C.yy));
      vec2 x0 = v - i + dot(i, C.xx);
      vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
      vec4 x12 = x0.xyxy + C.xxzz;
      x12.xy -= i1;
      i = mod289(i);
      vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
      vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
      m = m * m;
      m = m * m;
      vec3 x = 2.0 * fract(p * C.www) - 1.0;
      vec3 h = abs(x) - 0.5;
      vec3 ox = floor(x + 0.5);
      vec3 a0 = x - ox;
      m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
      vec3 g;
      g.x = a0.x * x0.x + h.x * x0.y;
      g.yz = a0.yz * x12.xz + h.yz * x12.yw;
      return 130.0 * dot(m, g);
    }

    float fbm(vec2 p) {
      float f = 0.0;
      float amp = 0.52;
      mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
      for (int i = 0; i < 3; i++) {
        f += amp * snoise(p);
        p = rot * p * 2.03;
        amp *= 0.5;
      }
      return f;
    }

    vec3 psychoPalette(float t) {
      vec3 c0 = vec3(0.800, 0.310, 0.549);
      vec3 c1 = vec3(0.894, 0.224, 0.235);
      vec3 c2 = vec3(0.137, 0.812, 0.282);
      vec3 c3 = vec3(0.090, 1.000, 1.000);
      vec3 c4 = vec3(0.024, 0.275, 1.000);
      float x = fract(t) * 5.0;
      if (x < 1.0) return mix(c0, c1, x);
      if (x < 2.0) return mix(c1, c2, x - 1.0);
      if (x < 3.0) return mix(c2, c3, x - 2.0);
      if (x < 4.0) return mix(c3, c4, x - 3.0);
      return mix(c4, c0, x - 4.0);
    }
  `;

  // Lightweight Holographic CRT Orb (single field evaluation + cheap color split)
  const HOLO_FRAG = `
    precision mediump float;
    varying vec2 vUv;
    uniform float uTime;
    uniform vec2 uRes;
    uniform vec2 uMouse;
    uniform vec2 uMouseVel;
    ${NOISE_GLSL}

    void main() {
      vec2 aspect = vec2(uRes.x / max(uRes.y, 1.0), 1.0);
      vec2 p = (vUv - 0.5) * aspect * 2.15;

      vec2 mShift = (uMouse - 0.5) * 0.16;
      p -= mShift * (1.0 - min(length(p), 1.0) * 0.35);

      vec2 mPos = (uMouse - 0.5) * aspect * 2.15;
      float wake = exp(-length(p - mPos) * 3.0);
      p += uMouseVel * wake * 0.22;

      float r = length(p);
      if (r > 1.1) {
        gl_FragColor = vec4(0.0);
        return;
      }

      vec2 w = p;
      w.x += 0.15 * sin(p.y * 3.0 + uTime * 0.5);
      w.y += 0.15 * cos(p.x * 2.7 - uTime * 0.42);
      float n1 = fbm(w * 2.1 + vec2(uTime * 0.11, -uTime * 0.08));
      float n2 = fbm(w * 3.6 - vec2(uTime * 0.16, uTime * 0.13) + n1);

      float ribbon = exp(-abs(n2) * 4.2);
      float fold = exp(-abs(n1 - 0.15) * 3.6) * 0.72;
      float rim = smoothstep(0.60, 0.94, r) * smoothstep(1.06, 0.90, r);
      float sphereMask = smoothstep(1.06, 0.26, r);
      float coreGlow = exp(-r * 1.9) * 0.38;

      float f = (ribbon * 1.1 + fold + rim * 1.2 + coreGlow) * sphereMask;
      float fShift = f * (0.85 + 0.3 * sin(r * 12.0 + n1 * 4.0));

      vec3 pal = psychoPalette(n1 * 0.65 + uTime * 0.03 + 0.42);
      vec3 pal2 = psychoPalette(n1 * 0.65 + uTime * 0.03 + 0.68);

      vec3 col = vec3(
        fShift * mix(pal.r, pal2.r, 0.4),
        f * mix(pal.g, pal2.g, 0.5),
        f * mix(pal.b, pal2.b, 0.6)
      );

      col += vec3(0.08, 0.46, 0.38) * f * 0.58;
      col += vec3(0.88, 0.22, 0.14) * pow(fShift, 1.65) * 0.36;
      col += vec3(0.08, 0.26, 0.92) * pow(f, 1.8) * 0.34;

      float alpha = clamp(max(max(col.r, col.g), col.b) * 1.3, 0.0, 0.92);
      gl_FragColor = vec4(col, alpha);
    }
  `;

  // Lightweight Volumetric Mist (3-octave FBM at soft low-res buffer)
  const MIST_FRAG = `
    precision mediump float;
    varying vec2 vUv;
    uniform float uTime;
    uniform vec2 uRes;
    uniform vec2 uMouse;
    uniform vec2 uMouseVel;
    uniform float uScroll;
    ${NOISE_GLSL}

    void main() {
      vec2 aspect = vec2(uRes.x / max(uRes.y, 1.0), 1.0);
      vec2 uv = (vUv - 0.5) * aspect;

      vec2 m = (uMouse - 0.5) * aspect;
      vec2 dm = uv - m;
      float wake = exp(-length(dm) * 4.2);
      vec2 curl = vec2(-dm.y, dm.x) * wake * length(uMouseVel) * 2.0;

      float t = uTime * 0.075;
      vec2 q = uv * 1.65 + curl + vec2(0.0, uScroll * 0.32);

      float nBase = fbm(q + vec2(t, -t * 0.7));
      float nDetail = fbm(q * 2.05 - vec2(t * 1.15, t * 0.75) + nBase * 0.6);
      float cloud = smoothstep(-0.28, 0.72, nBase * 0.6 + nDetail * 0.4);

      float shade = smoothstep(-0.35, 0.6, snoise(uv * 1.05 + vec2(-t * 0.4, t * 0.35)));

      vec3 baseDark = vec3(0.0627, 0.0627, 0.0706);
      vec3 tealMist = vec3(0.184, 0.608, 0.710);
      vec3 deepBlue = vec3(0.075, 0.427, 0.957);
      vec3 cyanGlow = vec3(0.090, 1.000, 1.000);

      float patchMix = smoothstep(-0.2, 0.55, snoise(uv * 1.15 - vec2(t * 0.35, 0.0)));
      vec3 mistTint = mix(deepBlue * 0.55, tealMist * 0.65, patchMix);
      mistTint = mix(mistTint, cyanGlow * 0.36, pow(cloud, 2.2) * 0.42);

      float heroFactor = 1.0 - smoothstep(0.0, 0.65, uScroll);
      float centerGlow = exp(-length(uv) * 1.9) * heroFactor;
      mistTint += vec3(0.30, 0.09, 0.16) * centerGlow * 0.35;

      vec3 col = baseDark + mistTint * cloud * (0.28 + 0.52 * shade);
      float vig = 1.0 - smoothstep(0.35, 1.18, length(vUv - 0.5) * 1.35) * 0.55;
      col *= vig;
      col = 1.0 - exp(-col * 1.2);

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  const glHolo =
    !isMobileDevice && holoCanvas
      ? holoCanvas.getContext("webgl", { alpha: true, antialias: false, depth: false, stencil: false, powerPreference: "low-power" })
      : null;
  const glMist = mistCanvas.getContext("webgl", { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: "low-power" });

  if (!glMist) {
    if (fallback) fallback.style.opacity = "1";
    return;
  }

  const progHolo = glHolo ? createProgram(glHolo, VERT_SRC, HOLO_FRAG) : null;
  const progMist = createProgram(glMist, VERT_SRC, MIST_FRAG);
  if (!progMist) {
    if (fallback) fallback.style.opacity = "1";
    return;
  }

  if (glHolo && progHolo) {
    glHolo.useProgram(progHolo);
    setupQuad(glHolo, progHolo);
  }
  glMist.useProgram(progMist);
  setupQuad(glMist, progMist);

  const uHolo =
    glHolo && progHolo
      ? {
          time: glHolo.getUniformLocation(progHolo, "uTime"),
          res: glHolo.getUniformLocation(progHolo, "uRes"),
          mouse: glHolo.getUniformLocation(progHolo, "uMouse"),
          vel: glHolo.getUniformLocation(progHolo, "uMouseVel")
        }
      : null;

  const uMist = {
    time: glMist.getUniformLocation(progMist, "uTime"),
    res: glMist.getUniformLocation(progMist, "uRes"),
    mouse: glMist.getUniformLocation(progMist, "uMouse"),
    vel: glMist.getUniformLocation(progMist, "uMouseVel"),
    scroll: glMist.getUniformLocation(progMist, "uScroll")
  };

  let targetX = 0.5;
  let targetY = 0.5;
  let mouseX = 0.5;
  let mouseY = 0.5;
  let velX = 0;
  let velY = 0;
  let cachedScrollY = window.scrollY || 0;
  let cachedWinH = window.innerHeight || 800;
  let cachedMaxScroll = 1;

  function updateScrollMetrics() {
    cachedWinH = window.innerHeight || 800;
    cachedMaxScroll = Math.max(document.documentElement.scrollHeight - cachedWinH, 1);
  }

  window.addEventListener("mousemove", (e) => {
    targetX = e.clientX / Math.max(window.innerWidth, 1);
    targetY = 1.0 - e.clientY / Math.max(cachedWinH, 1);
  }, { passive: true });

  let isScrolling = false;
  let scrollIdleTimer = null;

  window.addEventListener("scroll", () => {
    cachedScrollY = window.scrollY || 0;
    if (isMobileDevice) {
      isScrolling = true;
      if (scrollIdleTimer) clearTimeout(scrollIdleTimer);
      scrollIdleTimer = setTimeout(() => { isScrolling = false; }, 140);
    }
  }, { passive: true });

  function resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;

    if (glHolo && holoCanvas) {
      holoCanvas.width = Math.max(160, Math.floor(w * 0.34));
      holoCanvas.height = Math.max(120, Math.floor(h * 0.34));
      glHolo.viewport(0, 0, holoCanvas.width, holoCanvas.height);
    }

    // Mobile uses ultra-light ~18k-pixel soft buffer (95% less GPU work, bilinearly smooth smoke)
    const pixelBudget = isMobileDevice ? 18000 : 75000;
    const mistScale = Math.min(isMobileDevice ? 0.24 : 0.28, Math.sqrt(pixelBudget / Math.max(w * h, 1)));
    mistCanvas.width = Math.max(88, Math.floor(w * mistScale));
    mistCanvas.height = Math.max(88, Math.floor(h * mistScale));
    glMist.viewport(0, 0, mistCanvas.width, mistCanvas.height);

    updateScrollMetrics();
  }

  window.addEventListener("resize", resize);
  window.addEventListener("load", updateScrollMetrics);
  resize();

  const start = performance.now();
  let lastDraw = 0;
  let renderedInitial = false;
  const frameInterval = isMobileDevice ? 50 : 33; // 20fps mobile / 30fps desktop

  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden || now - lastDraw < frameInterval) return;
    if (renderedInitial && (document.body.classList.contains("intro-active") || isScrolling)) return;
    renderedInitial = true;
    lastDraw = now;

    const t = (now - start) * 0.001;
    const prevX = mouseX;
    const prevY = mouseY;
    mouseX += (targetX - mouseX) * 0.1;
    mouseY += (targetY - mouseY) * 0.1;
    velX = velX * 0.84 + (mouseX - prevX) * 4.0;
    velY = velY * 0.84 + (mouseY - prevY) * 4.0;

    const scrollNorm = Math.min(Math.max(cachedScrollY / cachedMaxScroll, 0), 1);
    const heroFade = Math.max(0, 1.0 - cachedScrollY / (cachedWinH * 0.95));

    if (holoWrap && glHolo) {
      holoWrap.style.opacity = heroFade.toFixed(2);
      holoWrap.style.visibility = heroFade <= 0.01 ? "hidden" : "visible";
    }

    glMist.useProgram(progMist);
    glMist.uniform1f(uMist.time, t);
    glMist.uniform2f(uMist.res, mistCanvas.width, mistCanvas.height);
    glMist.uniform2f(uMist.mouse, mouseX, mouseY);
    glMist.uniform2f(uMist.vel, velX, velY);
    glMist.uniform1f(uMist.scroll, scrollNorm);
    glMist.drawArrays(glMist.TRIANGLES, 0, 6);

    if (glHolo && progHolo && uHolo && heroFade > 0.01) {
      glHolo.useProgram(progHolo);
      glHolo.clearColor(0, 0, 0, 0);
      glHolo.clear(glHolo.COLOR_BUFFER_BIT);
      glHolo.uniform1f(uHolo.time, t);
      glHolo.uniform2f(uHolo.res, holoCanvas.width, holoCanvas.height);
      glHolo.uniform2f(uHolo.mouse, mouseX, mouseY);
      glHolo.uniform2f(uHolo.vel, velX, velY);
      glHolo.drawArrays(glHolo.TRIANGLES, 0, 6);
    }
  }

  requestAnimationFrame(frame);
})();
