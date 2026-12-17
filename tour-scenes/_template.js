/* REFERENCE TEMPLATE — do not load this file in the site.
   A house scene file lives at repo/tour-scenes/<id>.js and registers one builder:

     window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
     window.HB_TOUR_SCENES["<id>"] = function (ctx) {
       ...
       return { fov: 60, shots: [ ... ] };
     };

   Units are metres. Keep +Y up. A common convention: the floor top is y = 0,
   so a box sitting on the floor has y = height / 2. Walls are best made from
   thin boxes (0.10–0.16 m) so they look solid from both sides. Use planes only
   for floors, rugs, paper screens, sky cards and water, with `{rx:-Math.PI/2}`
   for a floor and `{ry:Math.PI}` for a wall facing the opposite way.

   Helpers on ctx:
     ctx.T (THREE), ctx.scene, ctx.V(x,y,z), ctx.textures.*, ctx.tex(w,h,draw,opts)
     ctx.mat(color, {map, roughness, metalness, emissive, emissiveIntensity, transparent, opacity, flat, side:"double"})
     ctx.basic(color, {map, transparent, opacity})
     ctx.box(w,h,d, mat, x,y,z, {rx,ry,rz, cast, receive})
     ctx.rbox(w,h,d, radius, mat, x,y,z, opts)
     ctx.cyl(rTop,rBottom,h,seg, mat, x,y,z, opts)
     ctx.sphere(r, mat, x,y,z, {sx,sy,sz,seg})
     ctx.plane(w,h, mat, x,y,z, {rx,ry,rz})
     ctx.sky(top, mid, bottom, {fog, fogNear, fogFar})
     ctx.light.hemi(skyColor, groundColor, intensity)
     ctx.light.dir(color, intensity, x,y,z, {tx,ty,tz, size, map, shadow})
     ctx.light.point(color, intensity, x,y,z, {distance, decay})
     ctx.onFrame((now, time, dt) => { ... })   // animate flames, water offset, steam
     ctx.textures.wood/tatami/plaster/thatch/tile/stone/grass/gravel/water/shoji (options)
   Costs: 80–260 meshes is plenty. Use at most 2 shadow-casting directional lights
   and 2–4 point lights. Keep canvas textures 64–256 px. Everything is procedural,
   so the tour loads quickly and needs no extra downloads. Animate by changing
   material colour/intensity, scale or texture.offset; do not add geometry per frame.

   Stops: give 6 stops. `key` is the pill label (one short word, e.g. "Doma").
   `eye` is the camera position, `look` the target, `title` a short heading and
   `text` an 18–26 word caption. `hold` ~3.0–3.4, `travel` ~3.6–5.2.
   Optional `via: [V(...)]` adds a smooth camera route and `lookVia` guides the view.
   Keep camera eye height around 1.5–2.1 m and never place the camera inside a wall.
   All houses are invented demo listings: captions can describe the sample home’s
   finishes and typical regional details, and should stay honest ("sample tour"). */

window.HB_TOUR_SCENES = window.HB_TOUR_SCENES || {};
window.HB_TOUR_SCENES["sample"] = function (ctx) {
  const { V, textures, mat, basic, box, plane, cyl, sky, light } = ctx;

  /* Simple 6 x 4 m room with a window looking out to the garden */
  sky("#9fc2d6", "#d7e2df", "#ece4cf", { fog: "#dce4e2", fogNear: 22, fogFar: 90 });
  light.hemi("#d7e8f4", "#6f5c45", 0.72);
  light.dir("#ffe8c4", 1.7, 7, 9, 6, { tx: 0, ty: 0.5, tz: 0, size: 9 });

  const floor = mat("#9a7956", { map: textures.wood({ base: "#9a7956", dark: "#6d5138", rx: 3, ry: 2 }) });
  plane(8, 7, floor, 0, 0, 0, { rx: -Math.PI / 2 });
  box(8, 1.1, 0.14, mat("#e7dfd0", { map: textures.plaster({ rx: 2, ry: 1 }) }), 0, 1.55, -3.2, { receive: true }); // back wall
  box(0.14, 1.1, 2.8, mat("#e7dfd0", { map: textures.plaster() }), 3.2, 1.55, 0.15);                          // right wall
  box(0.14, 1.1, 2.8, mat("#e7dfd0", { map: textures.plaster() }), -3.2, 1.55, 0.15);                         // left wall
  box(8, 0.16, 0.14, mat("#60452f"), 0, 2.18, -3.2); // beam
  cyl(0.1, 0.1, 2.1, 12, mat("#60452f"), -2.2, 1.05, -2.9); // post

  const shoji = basic("#ffffff", { map: textures.shoji({ cols: 4, rows: 5 }) });
  plane(2.4, 1.8, shoji, 0.5, 1.15, -3.12, { ry: 0 }); // window panel (front side)
  plane(4.2, 1.9, shoji, 3.26, 1.15, -0.2, { ry: -Math.PI / 2 }); // side screen

  /* One prop: low table with a kettle */
  const wood = mat("#6a4a30", { roughness: .8 });
  box(1.5, 0.08, 0.8, wood, 0.4, 0.46, -0.2);
  [[-0.6, -0.3], [0.6, -0.3], [-0.6, 0.3], [0.6, 0.3]].forEach(([x, z]) => box(0.08, 0.42, 0.08, wood, 0.4 + x, 0.21, -0.2 + z));
  cyl(0.11, 0.14, 0.18, 14, mat("#2d2f31", { roughness: .42, metalness: .55 }), 0.55, 0.59, -0.2);

  /* Warm interior fill near the table */
  const lamp = light.point("#ffd8a4", 0.65, -0.4, 1.9, 0.4, { distance: 7, decay: 1.2 });

  ctx.onFrame((now, time) => {
    lamp.intensity = 0.62 + Math.sin(now * 0.002) * 0.04;
  });

  return {
    fov: 60,
    shots: [
      { key: "View", title: "Sample stop in the garden-facing room", text: "This is a sample caption that explains one concrete detail the viewer can see in this view.", eye: V(-1.4, 1.75, 3.6), look: V(0.4, 1.2, -1.2), hold: 3.2 },
      { key: "Window", title: "Shoji and the garden light", text: "Paper screens soften daylight from outside while the timber frame keeps the room quiet and warm.", eye: V(-1.8, 1.65, 1.4), look: V(0.6, 1.25, -3), hold: 3.1, travel: 4.2, via: [V(-2.1, 1.7, 2.6)] },
      { key: "Table", title: "A low table at the centre", text: "A low wooden table and an iron kettle mark the everyday living space in this sample room.", eye: V(1.9, 1.55, 1.9), look: V(0.45, 0.55, -0.2), hold: 3.0, travel: 4.0 },
      { key: "Screens", title: "Sliding screens divide the rooms", text: "Sliding screens and a step between floors let the home open up or close off small rooms as needed.", eye: V(1.7, 1.65, -0.4), look: V(3.2, 1.2, -0.4), hold: 3.0, travel: 3.8, via: [V(2.4, 1.6, 1.2)] },
      { key: "Beams", title: "Timber posts and a warm ceiling", text: "Exposed posts and a dark beam frame the pale plaster walls in this restored sample interior.", eye: V(-0.6, 1.5, -1.2), look: V(0.2, 2.15, -3.1), hold: 3.0, travel: 4.0 },
      { key: "Garden", title: "Back toward the garden", text: "The tour ends with the view out to the garden, the starting point for this sample walkthrough.", eye: V(1.5, 1.75, -1.9), look: V(-0.8, 1.2, 3.4), hold: 3.2, travel: 4.6 }
    ]
  };
};
