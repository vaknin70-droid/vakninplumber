/* Client-only effects for the homepage: WebGL water over the looping pipe
   footage, floating service cards, bubbles, hero parallax and scroll reveals.
   Returns a cleanup that releases every listener, frame, observer and the GL context. */

const VIDEO_SM = "/media/home/pipe-loop-960.mp4";
const VIDEO_LG = "/media/home/pipe-loop-1600.mp4";
const POSTER = "/media/pipe-poster.webp";

export function startHomeEffects(root: HTMLElement): () => void {
  const cleanups: (() => void)[] = [];
  const on = (t: EventTarget, ev: string, fn: any, opts?: any) => {
    t.addEventListener(ev, fn, opts);
    cleanups.push(() => t.removeEventListener(ev, fn, opts));
  };
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("js");

  cleanups.push(waterScene(root, reduce, on));
  bubbles(root, reduce);
  heroParallax(root, reduce, on);
  cleanups.push(reveal(root, reduce));

  return () => cleanups.forEach((c) => c());
}

function waterScene(root: HTMLElement, reduce: boolean, on: (t: EventTarget, ev: string, fn: any, o?: any) => void) {
  const scene = root.querySelector<HTMLElement>(".scene");
  if (!scene) return () => {};
  const canvas = scene.querySelector("canvas")!;
  const video = scene.querySelector("video")!;
  const cards = [...scene.querySelectorAll<HTMLElement>(".card")];
  const small = innerWidth < 768;
  const gl = canvas.getContext("webgl", { premultipliedAlpha: false, antialias: false });

  if (!gl) {
    if (!reduce) {
      video.src = small ? VIDEO_SM : VIDEO_LG;
      video.autoplay = true;
      video.play().catch(() => {});
    }
    return () => video.pause();
  }

  // footage facts: horizon line and where the stream hits the water
  const HOR = 0.545, SPLASH = [0.477, 0.61];
  let videoReady = false, newFrame = false, alive = true;

  const vs = `attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
  const fs = `precision mediump float;
  uniform sampler2D img,hf;uniform vec4 map;uniform float horS,t,depth;uniform vec2 tx;varying vec2 v;
  void main(){
    vec2 s=vec2(v.x,1.-v.y);
    vec2 iu=s*map.xy+map.zw;
    vec4 c;
    if(s.y>horS){
      vec2 h=vec2(s.x,(s.y-horS)/(1.-horS));
      float hx=texture2D(hf,h+vec2(tx.x,0.)).r-texture2D(hf,h-vec2(tx.x,0.)).r;
      float hy=texture2D(hf,h+vec2(0.,tx.y)).r-texture2D(hf,h-vec2(0.,tx.y)).r;
      float d=clamp(h.y,0.,1.);
      float k=mix(.18,1.,d);
      vec2 n=vec2(hx,hy*mix(.45,1.,d));
      vec2 amb=vec2(sin(s.y*260.+t*1.3+sin(s.x*9.+t*.7)*2.)*.0009,cos(s.x*70.+t*.9)*.0007)*k;
      c=texture2D(img,iu+(n*.09*k+amb)*map.xy);
      float l=clamp(-(hx*.7+hy),0.,1.);
      c.rgb+=l*l*1.6*k+vec3(0.,.02,.03)*abs(hx+hy)*6.*k;
      c.rgb-=clamp(hx*.7+hy,0.,1.)*.35*k;
    } else c=texture2D(img,iu);
    c.rgb=mix(c.rgb,vec3(.788,.863,.89),smoothstep(.84,1.,iu.y));
    c.rgb=mix(c.rgb,vec3(1.),1.-smoothstep(0.,.16,iu.y));
    float w=smoothstep(horS-.05,1.,s.y);
    c.rgb=mix(c.rgb,vec3(.043,.122,.227),depth*(.12+.7*w));
    gl_FragColor=vec4(c.rgb,1.);
  }`;
  const sh = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const pr = gl.createProgram()!;
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return () => {};
  gl.useProgram(pr);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = (n: string) => gl.getUniformLocation(pr, n);
  const mkTex = (unit: number) => {
    const t = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, t);
    [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach((p) => gl.texParameteri(gl.TEXTURE_2D, p, gl.CLAMP_TO_EDGE));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    return t;
  };
  mkTex(0);
  mkTex(1);
  gl.uniform1i(U("img"), 0);
  gl.uniform1i(U("hf"), 1);

  let SW = 0, SH = 0;
  let cur = new Float32Array(0), prev = new Float32Array(0), bytes = new Uint8Array(0);
  let W = 0, H = 0, iw = 2048, ih = 1365, mapS = 1, ox = 0, oy = 0, horS = 0.5;

  function layout() {
    const r = scene!.getBoundingClientRect();
    const mobile = innerWidth < 768;
    W = r.width;
    H = mobile ? 460 : r.height;
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    gl!.viewport(0, 0, canvas.width, canvas.height);
    mapS = mobile ? Math.max(W / iw, H / ih) : (1.1 * W) / iw;
    const dw = iw * mapS, dh = ih * mapS;
    if (mobile) {
      ox = (W - dw) * 0.82;
      oy = Math.min(0, Math.max(H - dh, H * 0.62 - HOR * dh));
    } else {
      ox = Math.min(0, Math.max(W - dw, W / 2 - SPLASH[0] * dw));
      oy = 610 - HOR * dh;
    }
    horS = (HOR * dh + oy) / H;
    gl!.uniform4f(U("map"), W / dw, H / dh, -ox / dw, -oy / dh);
    gl!.uniform1f(U("horS"), horS);
    if (!mobile) scene!.style.setProperty("--cards-top", Math.round(SPLASH[1] * dh + oy - 4) + "px");
    else scene!.style.removeProperty("--cards-top");
    SW = 220;
    SH = Math.max(40, Math.round((SW * ((1 - horS) * H)) / W));
    cur = new Float32Array(SW * SH);
    prev = new Float32Array(SW * SH);
    bytes = new Uint8Array(SW * SH);
    gl!.uniform2f(U("tx"), 1 / SW, 1 / SH);
    upload();
  }
  const toSim = (x: number, y: number) => [(x / W) * SW, ((y / H - horS) / (1 - horS)) * SH];
  function drop(x: number, y: number, r: number, a: number) {
    const [cx, cy] = toSim(x, y);
    if (cy < 0 || cy >= SH) return;
    const rx = r, ry = r * 0.55;
    for (let j = Math.max(1, Math.floor(cy - ry)); j < Math.min(SH - 1, Math.ceil(cy + ry)); j++)
      for (let i = Math.max(1, Math.floor(cx - rx)); i < Math.min(SW - 1, Math.ceil(cx + rx)); i++) {
        const d = ((i - cx) / rx) ** 2 + ((j - cy) / ry) ** 2;
        if (d < 1) cur[j * SW + i] -= a * (Math.cos(d * Math.PI) * 0.5 + 0.5);
      }
  }
  function step() {
    for (let j = 1; j < SH - 1; j++)
      for (let i = 1; i < SW - 1; i++) {
        const k = j * SW + i;
        prev[k] = ((cur[k - 1] + cur[k + 1] + cur[k - SW] + cur[k + SW]) * 0.5 - prev[k]) * 0.982;
      }
    const t = cur;
    cur = prev;
    prev = t;
  }
  function upload() {
    for (let k = 0; k < cur.length; k++) {
      const v = 128 + cur[k] * 90;
      bytes[k] = v < 0 ? 0 : v > 255 ? 255 : v;
    }
    gl!.activeTexture(gl!.TEXTURE1);
    gl!.pixelStorei(gl!.UNPACK_ALIGNMENT, 1);
    gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.LUMINANCE, SW, SH, 0, gl!.LUMINANCE, gl!.UNSIGNED_BYTE, bytes);
  }
  const heightAt = (x: number, y: number) => {
    const [cx, cy] = toSim(x, y);
    const i = Math.round(cx), j = Math.round(cy);
    if (i < 1 || j < 1 || i >= SW - 1 || j >= SH - 1) return [0, 0];
    return [cur[j * SW + i], cur[j * SW + i + 1] - cur[j * SW + i - 1]];
  };

  // poster first (instant), then the looping footage takes over as the texture
  const hasRVFC = "requestVideoFrameCallback" in video;
  if (!reduce) {
    video.preload = "auto";
    video.src = small ? VIDEO_SM : VIDEO_LG;
    const onFrame = () => {
      newFrame = true;
      if (alive) (video as any).requestVideoFrameCallback(onFrame);
    };
    if (hasRVFC) (video as any).requestVideoFrameCallback(onFrame);
    on(video, "playing", () => {
      videoReady = true;
      newFrame = true;
    });
  }

  let running = false, visible = true, nextDrop = 0, raf = 0, resizeT = 0;
  const smooth = cards.map(() => [0, 0]);

  function render(now: number) {
    gl!.uniform1f(U("t"), now / 1000);
    const r = scene!.getBoundingClientRect();
    const dp = Math.min(1, Math.max(0, (innerHeight - r.bottom + 260) / (innerHeight * 0.75)));
    gl!.uniform1f(U("depth"), reduce ? 0 : dp * 0.8);
    gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
  }
  function frame(now: number) {
    if (!running) return;
    if (now > nextDrop) {
      const sx = SPLASH[0] * iw * mapS + ox, sy = SPLASH[1] * ih * mapS + oy;
      drop(sx + (Math.random() - 0.5) * 18, sy + (Math.random() - 0.5) * 4, 2.2 + Math.random() * 1.6, 0.25 + Math.random() * 0.25);
      nextDrop = now + 70 + Math.random() * 90;
    }
    if (videoReady && (newFrame || !hasRVFC)) {
      gl!.activeTexture(gl!.TEXTURE0);
      gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGB, gl!.RGB, gl!.UNSIGNED_BYTE, video);
      newFrame = false;
    }
    step();
    step();
    upload();
    render(now);
    if (innerWidth >= 768) {
      const cr = canvas.getBoundingClientRect();
      cards.forEach((c, i) => {
        const b = c.getBoundingClientRect();
        const [h, g] = heightAt(b.left - cr.left + b.width / 2, b.top - cr.top + 40);
        const bob = Math.sin(now / 1400 + i * 1.7) * 3;
        smooth[i][0] += (h * 26 + bob - smooth[i][0]) * 0.08;
        smooth[i][1] += (g * 3 - smooth[i][1]) * 0.08;
        c.style.transform = `translateY(${smooth[i][0].toFixed(2)}px) rotate(${smooth[i][1].toFixed(2)}deg)`;
      });
    }
    raf = requestAnimationFrame(frame);
  }
  function start() {
    if (!alive || running || !visible || document.hidden) return;
    running = true;
    video.play().catch(() => {});
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    running = false;
    cancelAnimationFrame(raf);
    video.pause();
  }

  const img = new Image();
  img.src = POSTER;
  img.decode().then(() => {
    if (!alive) return;
    iw = img.naturalWidth;
    ih = img.naturalHeight;
    gl.activeTexture(gl.TEXTURE0);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
    layout();
    scene.classList.add("gl");
    on(window, "resize", () => {
      clearTimeout(resizeT);
      resizeT = window.setTimeout(layout, 120);
    });
    if (reduce) render(0);
    else start();
  }).catch(() => {});

  // pointer ripples
  let lx: number | null = null, ly = 0;
  on(scene, "pointermove", (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    if (lx !== null) {
      const sp = Math.hypot(x - lx, y - ly);
      if (sp > 2) drop(x, y, 3.2, Math.min(0.5, sp * 0.02));
    }
    lx = x;
    ly = y;
  }, { passive: true });
  on(scene, "pointerleave", () => (lx = null));
  on(scene, "pointerdown", (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    drop(e.clientX - r.left, e.clientY - r.top, 6, 1.6);
  });

  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    visible ? start() : stop();
  });
  io.observe(scene);
  on(document, "visibilitychange", () => (document.hidden ? stop() : start()));

  return () => {
    alive = false;
    stop();
    io.disconnect();
    clearTimeout(resizeT);
    cards.forEach((c) => (c.style.transform = ""));
    video.removeAttribute("src");
    video.load();
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  };
}

function bubbles(root: HTMLElement, reduce: boolean) {
  const b = root.querySelector(".bubbles");
  if (reduce || !b || b.childElementCount) return;
  for (let i = 0; i < 18; i++) {
    const s = document.createElement("span");
    const z = 4 + Math.random() * 9;
    s.style.cssText = `left:${Math.random() * 100}%;width:${z}px;height:${z}px;animation-duration:${9 + Math.random() * 10}s;animation-delay:${-Math.random() * 18}s;--dx:${(Math.random() - 0.5) * 60}px`;
    b.appendChild(s);
  }
}

function heroParallax(root: HTMLElement, reduce: boolean, on: (t: EventTarget, ev: string, fn: any, o?: any) => void) {
  if (reduce || innerWidth < 768) return;
  const w = root.querySelector<HTMLElement>(".hero .wrap"), k = root.querySelector<HTMLElement>(".kobi");
  if (!w || !k) return;
  let q = false;
  on(window, "scroll", () => {
    if (q) return;
    q = true;
    requestAnimationFrame(() => {
      q = false;
      const y = Math.min(scrollY, 900);
      w.style.transform = `translateY(${y * 0.28}px)`;
      w.style.opacity = String(Math.max(0, 1 - y / 1300));
      k.style.transform = `translateY(${y * 0.12}px)`;
    });
  }, { passive: true });
}

function reveal(root: HTMLElement, reduce: boolean) {
  const els = root.querySelectorAll<HTMLElement>(".rv");
  if (!("IntersectionObserver" in window) || reduce) {
    els.forEach((e) => e.classList.add("in"));
    return () => {};
  }
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        const t = e.target as HTMLElement;
        const sib = [...t.parentElement!.children].indexOf(t);
        t.style.transitionDelay = (sib % 5) * 70 + "ms";
        t.classList.add("in");
        io.unobserve(t);
      }),
    { rootMargin: "0px 0px -8% 0px" }
  );
  els.forEach((e) => io.observe(e));
  return () => io.disconnect();
}
