/* HomeBridge Canvas 2D fallback renderer.
   Draws the same THREE.js scenes when WebGL / OpenGL is not available on a device.
   It is a small CPU rasterizer: it projects triangles, sorts transparent faces,
   applies simple scene lighting, samples textures and writes pixels to a 2D canvas.
   It is built for compatibility, not speed. */
(function () {
  "use strict";

  let glProbe = null;
  let forcedOff = false;

  function canUseWebGL() {
    if (forcedOff) return false;
    if (glProbe !== null) return glProbe;
    try {
      if (typeof WebGLRenderingContext === "undefined" && typeof WebGL2RenderingContext === "undefined") {
        glProbe = false;
        return false;
      }
      const probe = document.createElement("canvas");
      const gl = probe.getContext("webgl2") || probe.getContext("webgl") || probe.getContext("experimental-webgl");
      if (!gl) { glProbe = false; return false; }
      const lose = gl.getExtension("WEBGL_lose_context");
      if (lose) { try { lose.loseContext(); } catch (e) { /* ignore */ } }
      glProbe = true;
      return true;
    } catch (e) {
      glProbe = false;
      return false;
    }
  }

  function mul4(out, a, b, bOff) {
    const o = bOff || 0;
    const b0 = b[o], b1 = b[o + 1], b2 = b[o + 2], b3 = b[o + 3];
    const b4 = b[o + 4], b5 = b[o + 5], b6 = b[o + 6], b7 = b[o + 7];
    const b8 = b[o + 8], b9 = b[o + 9], b10 = b[o + 10], b11 = b[o + 11];
    const b12 = b[o + 12], b13 = b[o + 13], b14 = b[o + 14], b15 = b[o + 15];
    out[0] = a[0] * b0 + a[4] * b1 + a[8] * b2 + a[12] * b3;
    out[1] = a[1] * b0 + a[5] * b1 + a[9] * b2 + a[13] * b3;
    out[2] = a[2] * b0 + a[6] * b1 + a[10] * b2 + a[14] * b3;
    out[3] = a[3] * b0 + a[7] * b1 + a[11] * b2 + a[15] * b3;
    out[4] = a[0] * b4 + a[4] * b5 + a[8] * b6 + a[12] * b7;
    out[5] = a[1] * b4 + a[5] * b5 + a[9] * b6 + a[13] * b7;
    out[6] = a[2] * b4 + a[6] * b5 + a[10] * b6 + a[14] * b7;
    out[7] = a[3] * b4 + a[7] * b5 + a[11] * b6 + a[15] * b7;
    out[8] = a[0] * b8 + a[4] * b9 + a[8] * b10 + a[12] * b11;
    out[9] = a[1] * b8 + a[5] * b9 + a[9] * b10 + a[13] * b11;
    out[10] = a[2] * b8 + a[6] * b9 + a[10] * b10 + a[14] * b11;
    out[11] = a[3] * b8 + a[7] * b9 + a[11] * b10 + a[15] * b11;
    out[12] = a[0] * b12 + a[4] * b13 + a[8] * b14 + a[12] * b15;
    out[13] = a[1] * b12 + a[5] * b13 + a[9] * b14 + a[13] * b15;
    out[14] = a[2] * b12 + a[6] * b13 + a[10] * b14 + a[14] * b15;
    out[15] = a[3] * b12 + a[7] * b13 + a[11] * b14 + a[15] * b15;
    return out;
  }

  function create(T, canvas, opts) {
    opts = opts || {};
    const alphaMode = opts.alpha === true;
    let ctx = null;
    try { ctx = canvas.getContext("2d", { alpha: alphaMode, willReadFrequently: true }); } catch (e) { ctx = null; }
    if (!ctx) throw new Error("Canvas 2D is not available");

    const REPEAT = T.RepeatWrapping;
    const MIRROR = T.MirroredRepeatWrapping;
    const FRONT = T.FrontSide;
    const BACK = T.BackSide;
    const ADDITIVE = T.AdditiveBlending;

    /* colour helpers: decode sRGB texture pixels to linear, shade, then apply
       an ACES-style filmic curve and sRGB encode through a small lookup table. */
    const S2L = new Float32Array(256);
    const RAW_LIN = new Float32Array(256);
    for (let i = 0; i < 256; i++) {
      const c = i / 255;
      S2L[i] = c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
      RAW_LIN[i] = c;
    }
    const TM_N = 4096, TM_MAX = 8, TM_SCALE = (TM_N - 1) / TM_MAX;
    const TM = new Uint8Array(TM_N);
    let tmExposure = -1;
    function ensureToneMap(exp) {
      if (Math.abs(exp - tmExposure) < 1e-4) return;
      tmExposure = exp;
      for (let i = 0; i < TM_N; i++) {
        const x = (i / (TM_N - 1)) * TM_MAX * exp;
        let y = (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14);
        if (!(y > 0)) y = 0; else if (y > 1) y = 1;
        const s = y <= 0.0031308 ? y * 12.92 : 1.055 * Math.pow(y, 1 / 2.4) - 0.055;
        TM[i] = Math.round(Math.max(0, Math.min(1, s)) * 255);
      }
    }
    function tone(v) {
      let i = (v * TM_SCALE + 0.5) | 0;
      return TM[i < 0 ? 0 : (i >= TM_N ? TM_N - 1 : i)];
    }

    let pixelRatio = 1;
    let W = 2, H = 2;
    let zbuf = new Float32Array(4);
    let pixels = null;
    let imageData = null;
    let clearR = 0, clearG = 0, clearB = 0;
    const lightGain = opts.lightGain == null ? 1.0 : opts.lightGain;
    const envFill = opts.envFill == null ? 0.25 : opts.envFill;

    let fogInfo = null;
    let frameVP = new Float64Array(16);
    let frameView = null;
    let camPosX = 0, camPosY = 0, camPosZ = 0;
    let camRightX = 1, camRightY = 0, camRightZ = 0;
    let camUpX = 0, camUpY = 1, camUpZ = 0;
    let exposure = 1;
    let transparentList = [];
    let pointList = [];
    let matCache = new Map();
    let frustum = null;
    let tmpSphere = null;
    let renderedTris = 0;
    let renderedPixels = 0;

    let ambR = 0, ambG = 0, ambB = 0;
    let hemiList = [];
    let dirList = [];
    let pointLights = [];

    let LR = 1, LG = 1, LB = 1;
    const triBuf = new Float64Array(21);
    const instMat = new Float64Array(16);
    const projScreen = new T.Matrix4();
    const tmpVec = new T.Vector3();

    /* ---------- texture pixels ---------- */
    const imageCache = new WeakMap();
    function extractImage(img) {
      if (!img) return null;
      const cached = imageCache.get(img);
      if (cached !== undefined) return cached;
      const iw = img.naturalWidth || img.videoWidth || img.width || 0;
      const ih = img.naturalHeight || img.videoHeight || img.height || 0;
      if (!iw || !ih) {
        if (img.complete === true) { imageCache.set(img, null); return null; }
        return null;
      }
      let res = null;
      try {
        const maxSide = opts.texMax || 256;
        const s = Math.min(1, maxSide / Math.max(iw, ih));
        const tw = Math.max(1, Math.round(iw * s));
        const th = Math.max(1, Math.round(ih * s));
        const c = document.createElement("canvas");
        c.width = tw; c.height = th;
        const g = c.getContext("2d", { willReadFrequently: true });
        g.drawImage(img, 0, 0, tw, th);
        const d = g.getImageData(0, 0, tw, th).data;
        const data = new Uint32Array(tw * th);
        let hasAlpha = false;
        for (let i = 0, p = 0; p < data.length; p++, i += 4) {
          const a = d[i + 3];
          if (a < 250) hasAlpha = true;
          data[p] = ((a << 24) | (d[i + 2] << 16) | (d[i + 1] << 8) | d[i]) >>> 0;
        }
        res = { data, w: tw, h: th, hasAlpha };
      } catch (e) {
        res = null;
      }
      imageCache.set(img, res);
      return res;
    }

    function prepareMap(map) {
      if (!map || !map.isTexture) return null;
      const px = extractImage(map.image);
      if (!px) return null;
      try { map.updateMatrix(); } catch (e) { /* ignore */ }
      const me = map.matrix.elements;
      return {
        data: px.data, w: px.w, h: px.h, hasAlpha: px.hasAlpha,
        lut: map.encoding === T.sRGBEncoding ? S2L : RAW_LIN,
        flipY: map.flipY !== false,
        wrapS: map.wrapS == null ? 1001 : map.wrapS,
        wrapT: map.wrapT == null ? 1001 : map.wrapT,
        m0: me[0], m1: me[1], m3: me[3], m4: me[4], m6: me[6], m7: me[7]
      };
    }

    /* ---------- materials ---------- */
    function prepareMaterial(mat) {
      if (matCache.has(mat)) return matCache.get(mat);
      let info = null;
      if (mat && mat.visible !== false && mat.colorWrite !== false && !mat.isShadowMaterial) {
        const col = mat.color || { r: 1, g: 1, b: 1 };
        const opacity = mat.opacity == null ? 1 : Math.max(0, Math.min(1, +mat.opacity));
        if (opacity > 0.002) {
          const unlit = !!(mat.isMeshBasicMaterial || mat.isSpriteMaterial || mat.isPointsMaterial);
          const em = mat.emissive;
          const emI = mat.emissiveIntensity == null ? 1 : mat.emissiveIntensity;
          info = {
            cr: col.r == null ? 1 : col.r,
            cg: col.g == null ? 1 : col.g,
            cb: col.b == null ? 1 : col.b,
            er: unlit || !em ? 0 : em.r * emI,
            eg: unlit || !em ? 0 : em.g * emI,
            eb: unlit || !em ? 0 : em.b * emI,
            unlit,
            opacity,
            transparent: !!mat.transparent || opacity < 0.999,
            alphaTest: Math.max(0, Math.min(255, Math.round((mat.alphaTest || 0) * 255))),
            additive: mat.blending === ADDITIVE,
            side: mat.side == null ? FRONT : mat.side,
            depthWrite: mat.depthWrite !== false,
            depthTest: mat.depthTest !== false,
            fogOn: mat.fog !== false && !mat.isSpriteMaterial && !!fogInfo,
            tex: mat.map ? prepareMap(mat.map) : null,
            isSprite: !!mat.isSpriteMaterial
          };
        }
      }
      matCache.set(mat, info);
      return info;
    }

    /* ---------- lighting ---------- */
    function lightTriangle(ax, ay, az, bx, by, bz, cx, cy, cz, mi) {
      if (mi.unlit) { LR = 1; LG = 1; LB = 1; return; }
      const e1x = bx - ax, e1y = by - ay, e1z = bz - az;
      const e2x = cx - ax, e2y = cy - ay, e2z = cz - az;
      let nx = e1y * e2z - e1z * e2y;
      let ny = e1z * e2x - e1x * e2z;
      let nz = e1x * e2y - e1y * e2x;
      const nl = Math.sqrt(nx * nx + ny * ny + nz * nz);
      if (nl < 1e-12) { LR = LG = LB = 0; return; }
      nx /= nl; ny /= nl; nz /= nl;
      const px = (ax + bx + cx) / 3, py = (ay + by + cy) / 3, pz = (az + bz + cz) / 3;
      if (mi.side !== FRONT) {
        const vx = camPosX - px, vy = camPosY - py, vz = camPosZ - pz;
        if (nx * vx + ny * vy + nz * vz < 0) { nx = -nx; ny = -ny; nz = -nz; }
      }
      let r = ambR + envFill, g = ambG + envFill, b = ambB + envFill;
      for (let i = 0; i < hemiList.length; i++) {
        const h = hemiList[i];
        const t = 0.5 + 0.5 * ny;
        r += h.gR + (h.sR - h.gR) * t;
        g += h.gG + (h.sG - h.gG) * t;
        b += h.gB + (h.sB - h.gB) * t;
      }
      for (let i = 0; i < dirList.length; i++) {
        const d = dirList[i];
        const ndl = nx * d.x + ny * d.y + nz * d.z;
        if (ndl > 0) { r += d.r * ndl; g += d.g * ndl; b += d.b * ndl; }
      }
      for (let i = 0; i < pointLights.length; i++) {
        const p = pointLights[i];
        const lx = p.x - px, ly = p.y - py, lz = p.z - pz;
        const dist2 = lx * lx + ly * ly + lz * lz;
        const dist = Math.sqrt(dist2) || 1e-5;
        if (p.dist > 0 && dist >= p.dist) continue;
        const att = p.dist > 0 ? Math.pow(1 - dist / p.dist, p.decay) : 1 / (1 + p.decay * dist2);
        const ndl = (nx * lx + ny * ly + nz * lz) / dist;
        if (ndl > 0) { r += p.r * ndl * att; g += p.g * ndl * att; b += p.b * ndl * att; }
      }
      LR = r * lightGain; LG = g * lightGain; LB = b * lightGain;
    }

    function fogFactor(d) {
      if (!fogInfo) return 0;
      if (fogInfo.exp) {
        const x = fogInfo.density * d;
        return 1 - Math.exp(-x * x);
      }
      let t = (d - fogInfo.near) / fogInfo.range;
      if (t <= 0) return 0;
      if (t >= 1) return 1;
      return t * t * (3 - 2 * t);
    }

    /* ---------- rasterizer ---------- */
    function rasterize(t, mi, lr, lg, lb, transparentPass) {
      const x0 = t[0], y0 = t[1], z0 = t[2], iw0 = t[3], uw0 = t[4], vw0 = t[5], fd0 = t[6];
      const x1 = t[7], y1 = t[8], z1 = t[9], iw1 = t[10], uw1 = t[11], vw1 = t[12], fd1 = t[13];
      const x2 = t[14], y2 = t[15], z2 = t[16], iw2 = t[17], uw2 = t[18], vw2 = t[19], fd2 = t[20];
      const den = (y1 - y2) * (x0 - x2) + (x2 - x1) * (y0 - y2);
      if (den === 0 || !isFinite(den)) return;
      let minX = Math.floor(Math.min(x0, x1, x2)); if (minX < 0) minX = 0;
      let maxX = Math.ceil(Math.max(x0, x1, x2)); if (maxX >= W) maxX = W - 1;
      let minY = Math.floor(Math.min(y0, y1, y2)); if (minY < 0) minY = 0;
      let maxY = Math.ceil(Math.max(y0, y1, y2)); if (maxY >= H) maxY = H - 1;
      if (minX > maxX || minY > maxY) return;

      const invDen = 1 / den;
      const stepX0 = (y1 - y2) * invDen;
      const stepY0 = (x2 - x1) * invDen;
      const stepX1 = (y2 - y0) * invDen;
      const stepY1 = (x0 - x2) * invDen;
      const px0 = minX + 0.5, py0 = minY + 0.5;
      let row0 = ((y1 - y2) * (px0 - x2) + (x2 - x1) * (py0 - y2)) * invDen;
      let row1 = ((y2 - y0) * (px0 - x2) + (x0 - x2) * (py0 - y2)) * invDen;

      const dst = pixels, zb = zbuf, width = W;
      const tex = mi.tex;
      const cr = mi.cr, cg = mi.cg, cb = mi.cb;
      const mr = cr * lr, mg = cg * lg, mb = cb * lb;
      const ar = mi.er, ag = mi.eg, ab = mi.eb;
      const opacity = mi.opacity;
      const alphaTest = mi.alphaTest;
      const additive = mi.additive;
      const useFog = mi.fogOn && fogInfo;
      const fogR = useFog ? fogInfo.r : 0, fogG = useFog ? fogInfo.g : 0, fogB = useFog ? fogInfo.b : 0;
      const depthWrite = mi.depthWrite;
      const EPS = 1e-4;

      if (!tex) {
        const fr = cr * lr + ar;
        const fg = cg * lg + ag;
        const fb = cb * lb + ab;
        if (!transparentPass && !useFog) {
          const packed = (0xFF000000 | (tone(fb) << 16) | (tone(fg) << 8) | tone(fr)) >>> 0;
          for (let y = minY; y <= maxY; y++) {
            let w0 = row0, w1 = row1;
            let idx = y * width + minX;
            for (let x = minX; x <= maxX; x++, idx++) {
              if (w0 >= -EPS && w1 >= -EPS && w0 + w1 <= 1 + EPS) {
                const w2 = 1 - w0 - w1;
                const z = w0 * z0 + w1 * z1 + w2 * z2;
                if (z <= zb[idx]) { zb[idx] = z; dst[idx] = packed; }
              }
              w0 += stepX0; w1 += stepX1;
            }
            row0 += stepY0; row1 += stepY1;
          }
          return;
        }
        for (let y = minY; y <= maxY; y++) {
          let w0 = row0, w1 = row1;
          let idx = y * width + minX;
          for (let x = minX; x <= maxX; x++, idx++) {
            if (w0 >= -EPS && w1 >= -EPS && w0 + w1 <= 1 + EPS) {
              const w2 = 1 - w0 - w1;
              const z = w0 * z0 + w1 * z1 + w2 * z2;
              if (z <= zb[idx]) {
                let r = fr, g = fg, b = fb;
                if (useFog) {
                  const fd = w0 * fd0 + w1 * fd1 + w2 * fd2;
                  const ft = fogFactor(fd);
                  r += (fogR - r) * ft; g += (fogG - g) * ft; b += (fogB - b) * ft;
                }
                paintPixel(idx, z, tone(r), tone(g), tone(b), opacity, additive, transparentPass, depthWrite, dst, zb);
              }
            }
            w0 += stepX0; w1 += stepX1;
          }
          row0 += stepY0; row1 += stepY1;
        }
        return;
      }

      const td = tex.data, tw = tex.w, th = tex.h, lut = tex.lut;
      const flipY = tex.flipY, wrapS = tex.wrapS, wrapT = tex.wrapT;
      const m0 = tex.m0, m1 = tex.m1, m3 = tex.m3, m4 = tex.m4, m6 = tex.m6, m7 = tex.m7;
      for (let y = minY; y <= maxY; y++) {
        let w0 = row0, w1 = row1;
        let idx = y * width + minX;
        for (let x = minX; x <= maxX; x++, idx++) {
          if (w0 >= -EPS && w1 >= -EPS && w0 + w1 <= 1 + EPS) {
            const w2 = 1 - w0 - w1;
            const z = w0 * z0 + w1 * z1 + w2 * z2;
            if (z <= zb[idx]) {
              const iw = w0 * iw0 + w1 * iw1 + w2 * iw2;
              const inv = 1 / iw;
              const u = (w0 * uw0 + w1 * uw1 + w2 * uw2) * inv;
              const v = (w0 * vw0 + w1 * vw1 + w2 * vw2) * inv;
              const tu = m0 * u + m3 * v + m6;
              let tv = m1 * u + m4 * v + m7;
              let fu;
              if (wrapS === REPEAT) { fu = tu - Math.floor(tu); }
              else if (wrapS === MIRROR) { const k = Math.floor(tu); fu = tu - k; if (k & 1) fu = 1 - fu; }
              else { fu = tu < 0 ? 0 : (tu > 1 ? 1 : tu); }
              let fv;
              if (wrapT === REPEAT) { fv = tv - Math.floor(tv); }
              else if (wrapT === MIRROR) { const k = Math.floor(tv); fv = tv - k; if (k & 1) fv = 1 - fv; }
              else { fv = tv < 0 ? 0 : (tv > 1 ? 1 : tv); }
              if (flipY) fv = 1 - fv;
              let tx = (fu * tw) | 0; if (tx >= tw) tx = tw - 1;
              let ty = (fv * th) | 0; if (ty >= th) ty = th - 1;
              const texel = td[ty * tw + tx];
              const ta = texel >>> 24;
              if (!alphaTest || ta >= alphaTest) {
                let r = lut[texel & 255] * mr + ar;
                let g = lut[(texel >>> 8) & 255] * mg + ag;
                let b = lut[(texel >>> 16) & 255] * mb + ab;
                if (useFog) {
                  const fd = (w0 * fd0 * iw0 + w1 * fd1 * iw1 + w2 * fd2 * iw2) * inv;
                  const ft = fogFactor(fd);
                  r += (fogR - r) * ft; g += (fogG - g) * ft; b += (fogB - b) * ft;
                }
                const a = transparentPass ? opacity * (ta / 255) : 1;
                paintPixel(idx, z, tone(r), tone(g), tone(b), a, additive, transparentPass, depthWrite, dst, zb);
              }
            }
          }
          w0 += stepX0; w1 += stepX1;
        }
        row0 += stepY0; row1 += stepY1;
      }
    }

    function paintPixel(idx, z, r, g, b, a, additive, transparentPass, depthWrite, dst, zb) {
      if (!transparentPass) {
        let ir = r | 0; if (ir < 0) ir = 0; else if (ir > 255) ir = 255;
        let ig = g | 0; if (ig < 0) ig = 0; else if (ig > 255) ig = 255;
        let ib = b | 0; if (ib < 0) ib = 0; else if (ib > 255) ib = 255;
        zb[idx] = z;
        dst[idx] = (0xFF000000 | (ib << 16) | (ig << 8) | ir) >>> 0;
        return;
      }
      if (a <= 0.002) return;
      const dp = dst[idx];
      let dr = dp & 255, dg = (dp >>> 8) & 255, db = (dp >>> 16) & 255;
      let da = (dp >>> 24) / 255;
      let outR, outG, outB, outA;
      if (additive) {
        outR = dr + r * a; outG = dg + g * a; outB = db + b * a;
        outA = Math.min(1, da + a);
      } else if (alphaMode) {
        outA = a + da * (1 - a);
        if (outA > 0.0001) {
          const dw = da * (1 - a) / outA;
          const sw = a / outA;
          outR = r * sw + dr * dw; outG = g * sw + dg * dw; outB = b * sw + db * dw;
        } else { outR = outG = outB = 0; }
      } else {
        const ia = 1 - a;
        outR = r * a + dr * ia; outG = g * a + dg * ia; outB = b * a + db * ia;
        outA = 1;
      }
      let ir = outR | 0; if (ir < 0) ir = 0; else if (ir > 255) ir = 255;
      let ig = outG | 0; if (ig < 0) ig = 0; else if (ig > 255) ig = 255;
      let ib = outB | 0; if (ib < 0) ib = 0; else if (ib > 255) ib = 255;
      let ia2 = (outA * 255 + 0.5) | 0; if (ia2 < 0) ia2 = 0; else if (ia2 > 255) ia2 = 255;
      if (depthWrite) zb[idx] = z;
      dst[idx] = ((ia2 << 24) | (ib << 16) | (ig << 8) | ir) >>> 0;
    }

    /* ---------- triangle projection and clipping ---------- */
    const tmpPts = [];
    const tmpPoly = [];
    function clipPoint(s, e, t) {
      return {
        x: s.x + (e.x - s.x) * t,
        y: s.y + (e.y - s.y) * t,
        z: s.z + (e.z - s.z) * t,
        w: s.w + (e.w - s.w) * t,
        u: s.u + (e.u - s.u) * t,
        v: s.v + (e.v - s.v) * t,
        fd: s.fd + (e.fd - s.fd) * t
      };
    }

    function emitTriangle(ax, ay, az, bx, by, bz, cx, cy, cz, u0, v0, u1, v1, u2, v2, mi) {
      renderedTris++;
      const vp = frameVP, v = frameView;
      const cax = vp[0] * ax + vp[4] * ay + vp[8] * az + vp[12];
      const cay = vp[1] * ax + vp[5] * ay + vp[9] * az + vp[13];
      const caz = vp[2] * ax + vp[6] * ay + vp[10] * az + vp[14];
      const caw = vp[3] * ax + vp[7] * ay + vp[11] * az + vp[15];
      const cbx = vp[0] * bx + vp[4] * by + vp[8] * bz + vp[12];
      const cby = vp[1] * bx + vp[5] * by + vp[9] * bz + vp[13];
      const cbz = vp[2] * bx + vp[6] * by + vp[10] * bz + vp[14];
      const cbw = vp[3] * bx + vp[7] * by + vp[11] * bz + vp[15];
      const ccx = vp[0] * cx + vp[4] * cy + vp[8] * cz + vp[12];
      const ccy = vp[1] * cx + vp[5] * cy + vp[9] * cz + vp[13];
      const ccz = vp[2] * cx + vp[6] * cy + vp[10] * cz + vp[14];
      const ccw = vp[3] * cx + vp[7] * cy + vp[11] * cz + vp[15];
      const da = caz + caw, db = cbz + cbw, dc = ccz + ccw;
      const side = mi.side;

      if (da >= 0 && db >= 0 && dc >= 0 && caw > 1e-6 && cbw > 1e-6 && ccw > 1e-6) {
        const iwA = 1 / caw, iwB = 1 / cbw, iwC = 1 / ccw;
        const xa = (cax * iwA * 0.5 + 0.5) * W, ya = (0.5 - cay * iwA * 0.5) * H;
        const xb = (cbx * iwB * 0.5 + 0.5) * W, yb = (0.5 - cby * iwB * 0.5) * H;
        const xc = (ccx * iwC * 0.5 + 0.5) * W, yc = (0.5 - ccy * iwC * 0.5) * H;
        const area = (xb - xa) * (yc - ya) - (yb - ya) * (xc - xa);
        if (side === FRONT) { if (area >= 0) return; }
        else if (side === BACK) { if (area <= 0) return; }
        else if (area > -1e-9 && area < 1e-9) return;
        lightTriangle(ax, ay, az, bx, by, bz, cx, cy, cz, mi);
        const fda = -(v[2] * ax + v[6] * ay + v[10] * az + v[14]);
        const fdb = -(v[2] * bx + v[6] * by + v[10] * bz + v[14]);
        const fdc = -(v[2] * cx + v[6] * cy + v[10] * cz + v[14]);
        triBuf[0] = xa; triBuf[1] = ya; triBuf[2] = caz * iwA; triBuf[3] = iwA; triBuf[4] = u0 * iwA; triBuf[5] = v0 * iwA; triBuf[6] = fda;
        triBuf[7] = xb; triBuf[8] = yb; triBuf[9] = cbz * iwB; triBuf[10] = iwB; triBuf[11] = u1 * iwB; triBuf[12] = v1 * iwB; triBuf[13] = fdb;
        triBuf[14] = xc; triBuf[15] = yc; triBuf[16] = ccz * iwC; triBuf[17] = iwC; triBuf[18] = u2 * iwC; triBuf[19] = v2 * iwC; triBuf[20] = fdc;
        if (mi.transparent) {
          transparentList.push({ t: Array.prototype.slice.call(triBuf), mi, lr: LR, lg: LG, lb: LB, d: (fda + fdb + fdc) / 3 });
        } else {
          rasterize(triBuf, mi, LR, LG, LB, false);
        }
        return;
      }

      /* clip the triangle against the camera near plane in homogeneous clip space */
      tmpPts.length = 0;
      tmpPts.push(
        { x: cax, y: cay, z: caz, w: caw, u: u0, v: v0, fd: -(v[2] * ax + v[6] * ay + v[10] * az + v[14]) },
        { x: cbx, y: cby, z: cbz, w: cbw, u: u1, v: v1, fd: -(v[2] * bx + v[6] * by + v[10] * bz + v[14]) },
        { x: ccx, y: ccy, z: ccz, w: ccw, u: u2, v: v2, fd: -(v[2] * cx + v[6] * cy + v[10] * cz + v[14]) }
      );
      tmpPoly.length = 0;
      for (let i = 0; i < 3; i++) {
        const s = tmpPts[i], e = tmpPts[(i + 1) % 3];
        const ds = s.z + s.w, de = e.z + e.w;
        const sin = ds >= 0, ein = de >= 0;
        if (sin && ein) {
          tmpPoly.push(e);
        } else if (sin && !ein) {
          const t = ds / (ds - de);
          if (t >= 0 && t <= 1) tmpPoly.push(clipPoint(s, e, t));
        } else if (!sin && ein) {
          const t = ds / (ds - de);
          if (t >= 0 && t <= 1) tmpPoly.push(clipPoint(s, e, t));
          tmpPoly.push(e);
        }
      }
      if (tmpPoly.length < 3) return;
      const n = tmpPoly.length;
      const sxs = [], sys = [], szs = [], iws = [], uws = [], vws = [], fds = [];
      for (let i = 0; i < n; i++) {
        const p = tmpPoly[i];
        if (p.w <= 1e-6) return;
        const iw = 1 / p.w;
        if (!isFinite(iw)) return;
        sxs.push((p.x * iw * 0.5 + 0.5) * W);
        sys.push((0.5 - p.y * iw * 0.5) * H);
        szs.push(p.z * iw);
        iws.push(iw);
        uws.push(p.u * iw);
        vws.push(p.v * iw);
        fds.push(p.fd);
      }
      lightTriangle(ax, ay, az, bx, by, bz, cx, cy, cz, mi);
      for (let j = 1; j < n - 1; j++) {
        const i0 = 0, i1 = j, i2 = j + 1;
        const xa = sxs[i0], ya = sys[i0], xb = sxs[i1], yb = sys[i1], xc = sxs[i2], yc = sys[i2];
        const area = (xb - xa) * (yc - ya) - (yb - ya) * (xc - xa);
        if (side === FRONT) { if (area >= 0) continue; }
        else if (side === BACK) { if (area <= 0) continue; }
        else if (area > -1e-9 && area < 1e-9) continue;
        triBuf[0] = xa; triBuf[1] = ya; triBuf[2] = szs[i0]; triBuf[3] = iws[i0]; triBuf[4] = uws[i0]; triBuf[5] = vws[i0]; triBuf[6] = fds[i0];
        triBuf[7] = xb; triBuf[8] = yb; triBuf[9] = szs[i1]; triBuf[10] = iws[i1]; triBuf[11] = uws[i1]; triBuf[12] = vws[i1]; triBuf[13] = fds[i1];
        triBuf[14] = xc; triBuf[15] = yc; triBuf[16] = szs[i2]; triBuf[17] = iws[i2]; triBuf[18] = uws[i2]; triBuf[19] = vws[i2]; triBuf[20] = fds[i2];
        if (mi.transparent) {
          transparentList.push({ t: Array.prototype.slice.call(triBuf), mi, lr: LR, lg: LG, lb: LB, d: (fds[i0] + fds[i1] + fds[i2]) / 3 });
        } else {
          rasterize(triBuf, mi, LR, LG, LB, false);
        }
      }
    }

    /* ---------- geometry traversal ---------- */
    function drawGeometry(M, pos, uvs, indices, total, groups, matInfos, isArr) {
      const m0 = M[0], m1 = M[1], m2 = M[2];
      const m4 = M[4], m5 = M[5], m6 = M[6];
      const m8 = M[8], m9 = M[9], m10 = M[10];
      const m12 = M[12], m13 = M[13], m14 = M[14];
      let gi = 0;
      const hasGroups = groups && groups.length > 0;
      for (let i = 0; i + 2 < total; i += 3) {
        let mi;
        if (isArr) {
          if (hasGroups) {
            while (gi < groups.length - 1 && i >= groups[gi].start + groups[gi].count) gi++;
            const g = groups[gi];
            mi = (g && i >= g.start && i < g.start + g.count) ? (matInfos[g.materialIndex] || matInfos[0]) : matInfos[0];
          } else mi = matInfos[0];
        } else mi = matInfos[0];
        if (!mi) continue;
        const ia = indices ? indices[i] : i;
        const ib = indices ? indices[i + 1] : i + 1;
        const ic = indices ? indices[i + 2] : i + 2;
        const a3 = ia * 3, b3 = ib * 3, c3 = ic * 3;
        const lax = pos[a3], lay = pos[a3 + 1], laz = pos[a3 + 2];
        const lbx = pos[b3], lby = pos[b3 + 1], lbz = pos[b3 + 2];
        const lcx = pos[c3], lcy = pos[c3 + 1], lcz = pos[c3 + 2];
        const ax = m0 * lax + m4 * lay + m8 * laz + m12;
        const ay = m1 * lax + m5 * lay + m9 * laz + m13;
        const az = m2 * lax + m6 * lay + m10 * laz + m14;
        const bx = m0 * lbx + m4 * lby + m8 * lbz + m12;
        const by = m1 * lbx + m5 * lby + m9 * lbz + m13;
        const bz = m2 * lbx + m6 * lby + m10 * lbz + m14;
        const cx = m0 * lcx + m4 * lcy + m8 * lcz + m12;
        const cy = m1 * lcx + m5 * lcy + m9 * lcz + m13;
        const cz = m2 * lcx + m6 * lcy + m10 * lcz + m14;
        let u0 = 0, v0 = 0, u1 = 0, v1 = 0, u2 = 0, v2 = 0;
        if (uvs) {
          const a2 = ia * 2, b2 = ib * 2, c2 = ic * 2;
          u0 = uvs[a2]; v0 = uvs[a2 + 1];
          u1 = uvs[b2]; v1 = uvs[b2 + 1];
          u2 = uvs[c2]; v2 = uvs[c2 + 1];
        }
        emitTriangle(ax, ay, az, bx, by, bz, cx, cy, cz, u0, v0, u1, v1, u2, v2, mi);
      }
    }

    function drawMesh(obj) {
      const geo = obj.geometry;
      if (!geo) return;
      const posAttr = geo.attributes && geo.attributes.position;
      if (!posAttr) return;
      const material = obj.material;
      if (!material) return;
      const instanced = !!obj.isInstancedMesh;
      if (!instanced && frustum && obj.frustumCulled !== false) {
        let bs = geo.boundingSphere;
        if (!bs) { try { geo.computeBoundingSphere(); } catch (e) { bs = null; } bs = geo.boundingSphere; }
        if (bs) {
          const me = obj.matrixWorld.elements;
          const sx = Math.sqrt(me[0] * me[0] + me[1] * me[1] + me[2] * me[2]);
          const sy = Math.sqrt(me[4] * me[4] + me[5] * me[5] + me[6] * me[6]);
          const sz = Math.sqrt(me[8] * me[8] + me[9] * me[9] + me[10] * me[10]);
          tmpSphere.center.set(bs.center.x, bs.center.y, bs.center.z).applyMatrix4(obj.matrixWorld);
          tmpSphere.radius = bs.radius * Math.max(sx, sy, sz) * 1.02;
          if (!frustum.intersectsSphere(tmpSphere)) return;
        }
      }
      const isArr = Array.isArray(material);
      let matInfos;
      if (isArr) {
        matInfos = new Array(material.length);
        let any = false;
        for (let k = 0; k < material.length; k++) {
          matInfos[k] = prepareMaterial(material[k]);
          if (matInfos[k]) any = true;
        }
        if (!any) return;
      } else {
        const mi = prepareMaterial(material);
        if (!mi) return;
        matInfos = [mi];
      }
      const pos = posAttr.array;
      const uvAttr = geo.attributes.uv;
      const uvs = uvAttr ? uvAttr.array : null;
      const idxAttr = geo.index;
      const indices = idxAttr ? idxAttr.array : null;
      const total = indices ? indices.length : posAttr.count * 3;
      if (total < 3) return;
      const groups = geo.groups || [];
      const base = obj.matrixWorld.elements;
      if (instanced) {
        const im = obj.instanceMatrix;
        if (!im || !im.array) return;
        const n = Math.min(obj.count == null ? im.count : obj.count, im.count);
        for (let k = 0; k < n; k++) {
          mul4(instMat, base, im.array, k * 16);
          drawGeometry(instMat, pos, uvs, indices, total, groups, matInfos, isArr);
        }
      } else {
        drawGeometry(base, pos, uvs, indices, total, groups, matInfos, isArr);
      }
    }

    function drawSprite(obj) {
      const mat = obj.material;
      if (!mat) return;
      const mi = prepareMaterial(mat);
      if (!mi) return;
      mi.transparent = true; mi.side = T.DoubleSide; mi.fogOn = false; mi.unlit = true; mi.depthWrite = false;
      const e = obj.matrixWorld.elements;
      const cx = e[12], cy = e[13], cz = e[14];
      const hx = Math.sqrt(e[0] * e[0] + e[1] * e[1] + e[2] * e[2]) * 0.5;
      const hy = Math.sqrt(e[4] * e[4] + e[5] * e[5] + e[6] * e[6]) * 0.5;
      if (!(hx > 1e-5) || !(hy > 1e-5)) return;
      const rx = camRightX * hx, ry = camRightY * hx, rz = camRightZ * hx;
      const ux = camUpX * hy, uy = camUpY * hy, uz = camUpZ * hy;
      const x0 = cx - rx - ux, y0 = cy - ry - uy, z0 = cz - rz - uz;
      const x1 = cx + rx - ux, y1 = cy + ry - uy, z1 = cz + rz - uz;
      const x2 = cx + rx + ux, y2 = cy + ry + uy, z2 = cz + rz + uz;
      const x3 = cx - rx + ux, y3 = cy - ry + uy, z3 = cz - rz + uz;
      emitTriangle(x0, y0, z0, x1, y1, z1, x2, y2, z2, 0, 0, 1, 0, 1, 1, mi);
      emitTriangle(x0, y0, z0, x2, y2, z2, x3, y3, z3, 0, 0, 1, 1, 0, 1, mi);
    }

    function drawPoints(obj) {
      const mat = obj.material;
      if (!mat || mat.visible === false) return;
      const posAttr = obj.geometry && obj.geometry.attributes && obj.geometry.attributes.position;
      if (!posAttr) return;
      const opacity = mat.opacity == null ? 1 : mat.opacity;
      if (opacity <= 0.003) return;
      const col = mat.color || { r: 1, g: 1, b: 1 };
      const size = mat.size || 0.05;
      const attenuate = mat.sizeAttenuation !== false;
      const additive = mat.blending === ADDITIVE;
      const arr = posAttr.array, count = posAttr.count;
      const e = obj.matrixWorld.elements, vp = frameVP;
      for (let i = 0; i < count; i++) {
        const lx = arr[i * 3], ly = arr[i * 3 + 1], lz = arr[i * 3 + 2];
        const wx = e[0] * lx + e[4] * ly + e[8] * lz + e[12];
        const wy = e[1] * lx + e[5] * ly + e[9] * lz + e[13];
        const wz = e[2] * lx + e[6] * ly + e[10] * lz + e[14];
        const cx = vp[0] * wx + vp[4] * wy + vp[8] * wz + vp[12];
        const cy = vp[1] * wx + vp[5] * wy + vp[9] * wz + vp[13];
        const cz = vp[2] * wx + vp[6] * wy + vp[10] * wz + vp[14];
        const cw = vp[3] * wx + vp[7] * wy + vp[11] * wz + vp[15];
        if (cw <= 0.02) continue;
        const iw = 1 / cw;
        const nx = cx * iw, ny = cy * iw, nz = cz * iw;
        if (nx < -1.05 || nx > 1.05 || ny < -1.05 || ny > 1.05) continue;
        const sx = (nx * 0.5 + 0.5) * W, sy = (0.5 - ny * 0.5) * H;
        let px = attenuate ? size * (H * 0.5) * iw : size;
        if (px < 1) px = 1; else if (px > 10) px = 10;
        pointList.push({ x: sx, y: sy, z: nz, r: Math.round(col.r * 255), g: Math.round(col.g * 255), b: Math.round(col.b * 255), a: opacity * 0.7, size: px, additive });
      }
    }

    function collectLight(obj) {
      const c = obj.color || { r: 1, g: 1, b: 1 };
      const e = obj.matrixWorld.elements;
      const inten = obj.intensity == null ? 1 : obj.intensity;
      if (obj.isAmbientLight) {
        ambR += c.r * inten; ambG += c.g * inten; ambB += c.b * inten;
      } else if (obj.isHemisphereLight) {
        const g = obj.groundColor || c;
        hemiList.push({
          sR: c.r * inten, sG: c.g * inten, sB: c.b * inten,
          gR: g.r * inten, gG: g.g * inten, gB: g.b * inten
        });
      } else if (obj.isDirectionalLight) {
        let tx = 0, ty = 0, tz = 0;
        if (obj.target) {
          if (!obj.target.parent) { try { obj.target.updateMatrixWorld(true); } catch (err) { /* ignore */ } }
          const te = obj.target.matrixWorld.elements;
          tx = te[12]; ty = te[13]; tz = te[14];
        }
        let dx = e[12] - tx, dy = e[13] - ty, dz = e[14] - tz;
        const dl = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
        dirList.push({ x: dx / dl, y: dy / dl, z: dz / dl, r: c.r * inten, g: c.g * inten, b: c.b * inten });
      } else if (obj.isPointLight) {
        pointLights.push({ x: e[12], y: e[13], z: e[14], r: c.r * inten, g: c.g * inten, b: c.b * inten, dist: obj.distance || 0, decay: obj.decay == null ? 1 : obj.decay });
      }
    }

    function collectLightsIn(obj) {
      if (!obj || obj.visible === false) return;
      if (obj.isLight) collectLight(obj);
      const ch = obj.children;
      if (ch) for (let i = 0; i < ch.length; i++) collectLightsIn(ch[i]);
    }

    function visit(obj) {
      if (!obj || obj.visible === false) return;
      if (obj.isMesh) drawMesh(obj);
      else if (obj.isSprite) drawSprite(obj);
      else if (obj.isPoints) drawPoints(obj);
      const ch = obj.children;
      if (ch) for (let i = 0; i < ch.length; i++) visit(ch[i]);
    }

    /* ---------- background ---------- */
    function paintBackground(scene) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      const bg = scene.background;
      if (bg && bg.isColor) {
        ctx.fillStyle = `rgb(${Math.round(bg.r * 255)},${Math.round(bg.g * 255)},${Math.round(bg.b * 255)})`;
        ctx.fillRect(0, 0, W, H);
        return;
      }
      if (bg && bg.isTexture && bg.image) {
        const img = bg.image;
        const iw = img.naturalWidth || img.videoWidth || img.width || 0;
        const ih = img.naturalHeight || img.videoHeight || img.height || 0;
        if (iw && ih) {
          const s = Math.max(W / iw, H / ih);
          const dw = iw * s, dh = ih * s;
          try { ctx.drawImage(img, (W - dw) * 0.5, (H - dh) * 0.5, dw, dh); } catch (e) { ctx.clearRect(0, 0, W, H); }
          return;
        }
      }
      if (alphaMode) ctx.clearRect(0, 0, W, H);
      else {
        ctx.fillStyle = `rgb(${clearR},${clearG},${clearB})`;
        ctx.fillRect(0, 0, W, H);
      }
    }

    /* ---------- public renderer ---------- */
    const renderer = {
      isSoftRenderer: true,
      domElement: canvas,
      shadowMap: { enabled: false, autoUpdate: false, needsUpdate: false, type: 0 },
      capabilities: { getMaxAnisotropy: function () { return 1; }, isWebGL2: false },
      outputEncoding: T.sRGBEncoding,
      toneMapping: T.ACESFilmicToneMapping,
      toneMappingExposure: 1,
      info: { render: { calls: 0, triangles: 0 } },
      softStats: { frames: 0, ms: 0, tris: 0, w: 0, h: 0 },

      setPixelRatio: function (v) { pixelRatio = Math.max(0.1, +v || 1); },
      setClearColor: function (color, a) {
        try {
          const c = color && color.isColor ? color : new T.Color(color == null ? 0x000000 : color);
          clearR = Math.round(c.r * 255); clearG = Math.round(c.g * 255); clearB = Math.round(c.b * 255);
        } catch (e) { clearR = clearG = clearB = 0; }
      },
      setSize: function (w, h, updateStyle) {
        const cw = Math.max(1, +w || 1), ch = Math.max(1, +h || 1);
        let tw = Math.max(2, Math.round(cw * pixelRatio));
        let th = Math.max(2, Math.round(ch * pixelRatio));
        const dimCap = opts.maxDim || 720;
        const pixCap = opts.maxPixels || 300000;
        const scale = Math.min(1, dimCap / Math.max(tw, th), Math.sqrt(pixCap / Math.max(1, tw * th)));
        let nw = Math.max(2, Math.round(tw * scale));
        let nh = Math.max(2, Math.round(th * scale));
        if (nw === W && nh === H && canvas.width === nw && canvas.height === nh) {
          if (updateStyle !== false) { canvas.style.width = cw + "px"; canvas.style.height = ch + "px"; }
          return;
        }
        W = nw; H = nh;
        canvas.width = W; canvas.height = H;
        if (updateStyle !== false) { canvas.style.width = cw + "px"; canvas.style.height = ch + "px"; }
        zbuf = new Float32Array(W * H);
        imageData = null;
      },
      dispose: function () {},
      forceContextLoss: function () {},
      compile: function () {},

      render: function (scene, camera) {
        if (!scene || !camera) return;
        const t0 = performance.now();
        if (!pixels || zbuf.length !== W * H) zbuf = new Float32Array(W * H);

        scene.updateMatrixWorld(true);
        camera.updateMatrixWorld(true);
        camera.matrixWorldInverse.copy(camera.matrixWorld).invert();
        camera.updateProjectionMatrix();

        const view = camera.matrixWorldInverse.elements;
        const proj = camera.projectionMatrix.elements;
        frameView = view;
        mul4(frameVP, proj, view);
        const ce = camera.matrixWorld.elements;
        camPosX = ce[12]; camPosY = ce[13]; camPosZ = ce[14];
        camRightX = ce[0]; camRightY = ce[1]; camRightZ = ce[2];
        const rl = Math.sqrt(camRightX * camRightX + camRightY * camRightY + camRightZ * camRightZ) || 1;
        camRightX /= rl; camRightY /= rl; camRightZ /= rl;
        camUpX = ce[4]; camUpY = ce[5]; camUpZ = ce[6];
        const ul = Math.sqrt(camUpX * camUpX + camUpY * camUpY + camUpZ * camUpZ) || 1;
        camUpX /= ul; camUpY /= ul; camUpZ /= ul;

        exposure = renderer.toneMappingExposure == null ? 1 : renderer.toneMappingExposure;
        ensureToneMap(exposure);
        fogInfo = null;
        if (scene.fog) {
          const fc = scene.fog.color || { r: 0, g: 0, b: 0 };
          if (scene.fog.isFogExp2) {
            fogInfo = { exp: true, density: scene.fog.density == null ? 0.01 : scene.fog.density, r: fc.r, g: fc.g, b: fc.b };
          } else {
            const near = scene.fog.near == null ? 1 : scene.fog.near;
            const far = scene.fog.far == null ? 1000 : scene.fog.far;
            fogInfo = { exp: false, near, range: Math.max(1e-4, far - near), r: fc.r, g: fc.g, b: fc.b };
          }
        }
        ambR = ambG = ambB = 0;
        hemiList.length = 0; dirList.length = 0; pointLights.length = 0;
        transparentList.length = 0; pointList.length = 0;
        matCache = new Map();
        renderedTris = 0;
        /* lights must all be known before any triangle is shaded; scenes add
           many lights after their geometry. */
        collectLightsIn(scene);

        paintBackground(scene);
        imageData = ctx.getImageData(0, 0, W, H);
        pixels = new Uint32Array(imageData.data.buffer);
        zbuf.fill(Infinity);

        /* object-level frustum culling */
        frustum = null;
        try {
          if (T.Frustum && T.Sphere && T.Matrix4) {
            projScreen.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
            if (!frustum) frustum = new T.Frustum();
            if (!tmpSphere) tmpSphere = new T.Sphere();
            frustum.setFromProjectionMatrix(projScreen);
          }
        } catch (e) { frustum = null; }

        try {
          visit(scene);
          if (transparentList.length > 1) transparentList.sort(function (a, b) { return b.d - a.d; });
          for (let i = 0; i < transparentList.length; i++) {
            const it = transparentList[i];
            rasterize(it.t, it.mi, it.lr, it.lg, it.lb, true);
          }
          ctx.putImageData(imageData, 0, 0);
          /* additive dust motes / pollen drawn as soft 2D dots with a depth check */
          if (pointList.length) {
            ctx.save();
            for (let i = 0; i < pointList.length; i++) {
              const p = pointList[i];
              const px = Math.round(p.x), py = Math.round(p.y);
              if (px < 0 || py < 0 || px >= W || py >= H) continue;
              const zi = py * W + px;
              if (p.z > zbuf[zi] + 0.01) continue;
              const rad = Math.max(0.8, p.size * 0.5);
              const rg = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rad);
              rg.addColorStop(0, `rgba(${p.r},${p.g},${p.b},${p.a})`);
              rg.addColorStop(1, `rgba(${p.r},${p.g},${p.b},0)`);
              ctx.globalCompositeOperation = p.additive ? "lighter" : "source-over";
              ctx.fillStyle = rg;
              ctx.beginPath();
              ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.restore();
          }
        } catch (err) {
          if (!renderer._warned) {
            renderer._warned = true;
            console.error("Fallback renderer error", err);
          }
          try { ctx.putImageData(imageData, 0, 0); } catch (e2) { /* ignore */ }
        }

        const ms = performance.now() - t0;
        renderer.info.render.calls++;
        renderer.info.render.triangles = renderedTris;
        renderer.softStats.frames++;
        renderer.softStats.ms = ms;
        renderer.softStats.tris = renderedTris;
        renderer.softStats.w = W;
        renderer.softStats.h = H;
      }
    };

    return renderer;
  }

  window.HBSoftRenderer = {
    canUseWebGL,
    create,
    forceOff: function (v) { forcedOff = v !== false; glProbe = null; }
  };
})();
