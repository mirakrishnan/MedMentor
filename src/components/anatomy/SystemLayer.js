/* ============================================
   SystemLayer — SVG geometry for each body system

   All shapes are authored against a 400 × 900
   viewBox showing an anterior view. Anatomical
   left/right are the subject's, so they appear
   mirrored on screen (the subject's right lung
   sits on the viewer's left).

   Each shape carries `data-structure`, which must
   match an id in data/anatomy.js so the viewer can
   wire hover, selection and the detail panel.
   ============================================ */

/**
 * The body silhouette everything else is drawn on top of.
 * Written as one symmetric path: down the subject's left side
 * (viewer's right), around the legs, and back up.
 */
export const BODY_SILHOUETTE = `
  M 200 18
  C 226 18 246 40 246 68
  C 246 88 240 106 230 118
  C 228 126 228 134 230 142
  C 258 150 286 162 300 180
  C 312 196 316 218 318 244
  C 320 280 324 330 328 372
  C 330 400 332 424 332 440
  C 332 452 320 456 314 448
  C 308 440 306 424 304 408
  C 300 366 294 316 290 280
  C 288 258 284 240 276 226
  C 272 268 270 310 268 348
  C 266 386 262 420 256 448
  C 262 480 266 516 266 552
  C 266 600 262 660 256 716
  C 252 760 248 806 246 848
  C 245 866 232 872 220 868
  C 210 864 206 854 206 842
  C 206 800 208 756 210 712
  C 212 664 212 616 208 570
  C 206 546 202 530 200 520
  C 198 530 194 546 192 570
  C 188 616 188 664 190 712
  C 192 756 194 800 194 842
  C 194 854 190 864 180 868
  C 168 872 155 866 154 848
  C 152 806 148 760 144 716
  C 138 660 134 600 134 552
  C 134 516 138 480 144 448
  C 138 420 134 386 132 348
  C 130 310 128 268 124 226
  C 116 240 112 258 110 280
  C 106 316 100 366 96 408
  C 94 424 92 440 86 448
  C 80 456 68 452 68 440
  C 68 424 70 400 72 372
  C 76 330 80 280 82 244
  C 84 218 88 196 100 180
  C 114 162 142 150 170 142
  C 172 134 172 126 170 118
  C 160 106 154 88 154 68
  C 154 40 174 18 200 18
  Z
`;

/** Female silhouette: narrower shoulders, wider hips, defined waist. */
export const BODY_SILHOUETTE_FEMALE = `
  M 200 20
  C 224 20 243 41 243 68
  C 243 87 237 105 228 117
  C 226 125 226 133 228 141
  C 252 149 278 160 291 178
  C 302 194 306 216 308 242
  C 310 278 314 328 318 370
  C 320 398 322 422 322 438
  C 322 450 310 454 304 446
  C 298 438 296 422 294 406
  C 290 364 284 314 280 278
  C 278 256 274 238 267 224
  C 263 264 261 304 259 340
  C 257 372 253 400 248 424
  C 258 458 266 500 268 546
  C 270 596 264 658 258 714
  C 254 758 250 806 248 848
  C 247 866 234 872 222 868
  C 212 864 208 854 208 842
  C 208 800 210 756 212 712
  C 214 664 214 616 210 570
  C 208 546 202 530 200 520
  C 198 530 192 546 190 570
  C 186 616 186 664 188 712
  C 190 756 192 800 192 842
  C 192 854 188 864 178 868
  C 166 872 153 866 152 848
  C 150 806 146 758 142 714
  C 136 658 130 596 132 546
  C 134 500 142 458 152 424
  C 147 400 143 372 141 340
  C 139 304 137 264 133 224
  C 126 238 122 256 120 278
  C 116 314 110 364 106 406
  C 104 422 102 438 96 446
  C 90 454 78 450 78 438
  C 78 422 80 398 82 370
  C 86 328 90 278 92 242
  C 94 216 98 194 109 178
  C 122 160 148 149 172 141
  C 174 133 174 125 172 117
  C 163 105 157 87 157 68
  C 157 41 176 20 200 20
  Z
`;

/**
 * Per-system shapes. `svg` is the inner markup for a
 * `<g data-structure="…">` group.
 */
export const SYSTEM_SHAPES = {
  skeletal: [
    {
      id: 'skull',
      svg: `
        <path d="M200 22 C227 22 246 44 246 72 C246 92 238 110 226 120 L216 120 C218 112 218 104 214 100 L186 100 C182 104 182 112 184 120 L174 120 C162 110 154 92 154 72 C154 44 173 22 200 22 Z" />
        <ellipse cx="181" cy="66" rx="9" ry="11" class="anatomy-shape__hollow" />
        <ellipse cx="219" cy="66" rx="9" ry="11" class="anatomy-shape__hollow" />
        <path d="M195 78 L200 90 L205 78 Z" class="anatomy-shape__hollow" />
      `,
    },
    {
      id: 'spine',
      svg: `
        ${Array.from({ length: 17 }, (_, i) => {
          const y = 142 + i * 19;
          const w = 9 + i * 0.35;
          return `<rect x="${(200 - w).toFixed(1)}" y="${y}" width="${(w * 2).toFixed(
            1
          )}" height="13" rx="4" />`;
        }).join('')}
      `,
    },
    {
      id: 'ribcage',
      svg: `
        ${Array.from({ length: 7 }, (_, i) => {
          const y = 188 + i * 20;
          const spread = 60 + i * 5 - (i > 4 ? (i - 4) * 12 : 0);
          const drop = 16 + i * 2;
          return `
            <path d="M193 ${y} C${200 - spread} ${y - 2} ${200 - spread - 6} ${y + drop} ${
              200 - spread * 0.55
            } ${y + drop + 8}" class="anatomy-shape__stroke" />
            <path d="M207 ${y} C${200 + spread} ${y - 2} ${200 + spread + 6} ${y + drop} ${
              200 + spread * 0.55
            } ${y + drop + 8}" class="anatomy-shape__stroke" />`;
        }).join('')}
        <path d="M150 176 C170 168 190 166 197 168" class="anatomy-shape__stroke" />
        <path d="M250 176 C230 168 210 166 203 168" class="anatomy-shape__stroke" />
        <path d="M196 190 L196 300 L204 300 L204 190 Z" />
      `,
    },
    {
      id: 'pelvis',
      svg: `
        <path d="M158 440 C150 470 156 500 172 512 C182 518 190 512 192 500 L196 470 L204 470 L208 500 C210 512 218 518 228 512 C244 500 250 470 242 440 C226 448 210 452 200 452 C190 452 174 448 158 440 Z" />
      `,
    },
    {
      id: 'humerus',
      svg: `
        <rect x="98" y="196" width="15" height="150" rx="7" transform="rotate(6 105 271)" />
        <rect x="287" y="196" width="15" height="150" rx="7" transform="rotate(-6 295 271)" />
      `,
    },
    {
      id: 'femur',
      svg: `
        <rect x="163" y="508" width="19" height="200" rx="9" transform="rotate(2 172 608)" />
        <rect x="218" y="508" width="19" height="200" rx="9" transform="rotate(-2 228 608)" />
      `,
    },
  ],

  muscular: [
    {
      id: 'biceps',
      svg: `
        <ellipse cx="104" cy="252" rx="17" ry="46" transform="rotate(6 104 252)" />
        <ellipse cx="296" cy="252" rx="17" ry="46" transform="rotate(-6 296 252)" />
      `,
    },
    {
      id: 'quadriceps',
      svg: `
        <ellipse cx="172" cy="596" rx="26" ry="82" />
        <ellipse cx="228" cy="596" rx="26" ry="82" />
      `,
    },
    {
      id: 'pectorals',
      svg: `
        <path d="M196 196 C176 190 152 196 146 214 C142 232 152 248 172 250 C188 252 196 240 196 226 Z" />
        <path d="M204 196 C224 190 248 196 254 214 C258 232 248 248 228 250 C212 252 204 240 204 226 Z" />
      `,
    },
    {
      id: 'abdominals',
      svg: `
        ${Array.from({ length: 4 }, (_, i) => {
          const y = 320 + i * 30;
          return `<rect x="172" y="${y}" width="24" height="24" rx="7" />
                  <rect x="204" y="${y}" width="24" height="24" rx="7" />`;
        }).join('')}
      `,
    },
  ],

  circulatory: [
    {
      id: 'heart',
      svg: `
        <path d="M186 226 C172 214 152 220 150 240 C148 264 168 286 190 302 C196 306 202 304 206 298 C222 276 232 250 226 232 C220 216 200 212 190 224 Z" />
        <path d="M196 224 C198 206 206 190 218 182" class="anatomy-shape__stroke" />
        <path d="M186 226 C178 208 168 196 158 190" class="anatomy-shape__stroke" />
      `,
    },
    {
      id: 'aorta',
      svg: `
        <path d="M204 224 C210 200 224 186 232 178 C240 170 240 158 232 154" class="anatomy-shape__stroke anatomy-shape__stroke--thick" />
        <path d="M206 250 C210 300 208 380 204 440" class="anatomy-shape__stroke anatomy-shape__stroke--thick" />
        <path d="M204 440 C198 470 186 500 178 540" class="anatomy-shape__stroke" />
        <path d="M204 440 C210 470 220 500 226 540" class="anatomy-shape__stroke" />
      `,
    },
    {
      id: 'carotid',
      svg: `
        <path d="M188 150 C186 136 184 126 184 118" class="anatomy-shape__stroke" />
        <path d="M212 150 C214 136 216 126 216 118" class="anatomy-shape__stroke" />
      `,
    },
  ],

  respiratory: [
    {
      id: 'trachea',
      svg: `
        <path d="M193 130 L193 206 C193 214 199 218 200 218 C201 218 207 214 207 206 L207 130 Z" />
        ${Array.from({ length: 7 }, (_, i) =>
          `<line x1="193" y1="${140 + i * 10}" x2="207" y2="${140 + i * 10}" class="anatomy-shape__stroke" />`
        ).join('')}
        <path d="M200 218 C186 226 176 236 170 248" class="anatomy-shape__stroke anatomy-shape__stroke--thick" />
        <path d="M200 218 C214 226 224 236 230 248" class="anatomy-shape__stroke anatomy-shape__stroke--thick" />
      `,
    },
    {
      id: 'lungs',
      svg: `
        <path d="M188 196 C168 190 150 200 144 222 C138 250 140 288 148 316 C152 330 164 336 176 330 C186 324 190 310 190 296 Z" />
        <path d="M212 196 C232 190 250 200 256 222 C262 250 260 288 252 316 C248 330 236 336 224 330 C214 324 210 310 210 296 Z" />
        <path d="M148 240 C160 244 174 246 186 246" class="anatomy-shape__stroke" />
        <path d="M150 284 C162 286 176 288 188 288" class="anatomy-shape__stroke" />
        <path d="M252 250 C240 254 226 256 214 256" class="anatomy-shape__stroke" />
      `,
    },
    {
      id: 'diaphragm',
      svg: `
        <path d="M146 330 C166 314 186 308 200 308 C214 308 234 314 254 330 C254 340 244 344 232 342 C216 340 200 336 200 336 C200 336 184 340 168 342 C156 344 146 340 146 330 Z" />
      `,
    },
  ],

  digestive: [
    {
      id: 'esophagus',
      svg: `
        <path d="M207 132 C209 180 209 260 206 320" class="anatomy-shape__stroke anatomy-shape__stroke--thick" />
      `,
    },
    {
      id: 'liver',
      svg: `
        <path d="M142 336 C160 328 186 330 202 340 C206 352 204 368 196 378 C182 392 158 392 146 380 C138 370 136 350 142 336 Z" />
        <path d="M172 336 L172 386" class="anatomy-shape__stroke" />
      `,
    },
    {
      id: 'stomach',
      svg: `
        <path d="M206 322 C222 320 240 330 244 348 C248 368 238 386 220 390 C206 392 196 384 196 372 C196 358 202 344 206 334 Z" />
      `,
    },
    {
      id: 'spleen',
      svg: `
        <ellipse cx="250" cy="344" rx="13" ry="20" transform="rotate(-18 250 344)" />
      `,
    },
    {
      id: 'pancreas',
      svg: `
        <path d="M186 388 C202 382 224 384 240 392 C244 396 242 402 236 402 C218 398 200 398 188 400 C182 400 180 392 186 388 Z" />
      `,
    },
    {
      id: 'small-intestine',
      svg: `
        <path d="M176 414 C196 406 220 410 228 424 C234 438 220 446 204 442 C188 438 176 444 178 456 C180 468 200 472 216 468 C232 464 240 470 236 480"
              class="anatomy-shape__stroke anatomy-shape__stroke--thick" />
        <path d="M186 424 C204 420 218 426 220 436 C222 448 206 452 194 450 C182 448 174 456 180 464"
              class="anatomy-shape__stroke anatomy-shape__stroke--thick" />
      `,
    },
    {
      id: 'large-intestine',
      svg: `
        <path d="M158 404 L158 468 C158 482 168 490 182 490 L218 490 C232 490 242 482 242 468 L242 404"
              class="anatomy-shape__stroke anatomy-shape__stroke--thick" />
        <path d="M158 404 C158 396 166 392 176 392" class="anatomy-shape__stroke anatomy-shape__stroke--thick" />
        <path d="M242 404 C242 396 234 392 224 392" class="anatomy-shape__stroke anatomy-shape__stroke--thick" />
      `,
    },
  ],

  urinary: [
    {
      id: 'kidneys',
      svg: `
        <path d="M168 366 C158 366 152 376 152 388 C152 400 158 410 168 410 C176 410 178 400 176 388 C178 376 176 366 168 366 Z" />
        <path d="M232 366 C242 366 248 376 248 388 C248 400 242 410 232 410 C224 410 222 400 224 388 C222 376 224 366 232 366 Z" />
      `,
    },
    {
      id: 'ureters',
      svg: `
        <path d="M176 400 C182 428 186 450 190 466" class="anatomy-shape__stroke" />
        <path d="M224 400 C218 428 214 450 210 466" class="anatomy-shape__stroke" />
      `,
    },
    {
      id: 'bladder',
      svg: `
        <path d="M200 466 C214 466 224 476 224 488 C224 500 214 508 200 508 C186 508 176 500 176 488 C176 476 186 466 200 466 Z" />
      `,
    },
  ],

  nervous: [
    {
      id: 'brain',
      svg: `
        <path d="M200 30 C222 30 240 48 240 70 C240 86 232 100 220 108 L180 108 C168 100 160 86 160 70 C160 48 178 30 200 30 Z" />
        <path d="M200 32 L200 108" class="anatomy-shape__stroke" />
        <path d="M172 48 C182 56 182 68 174 76 C168 82 170 94 178 100" class="anatomy-shape__stroke" />
        <path d="M228 48 C218 56 218 68 226 76 C232 82 230 94 222 100" class="anatomy-shape__stroke" />
        <path d="M186 112 C192 120 208 120 214 112" class="anatomy-shape__stroke" />
      `,
    },
    {
      id: 'spinal-cord',
      svg: `
        <path d="M200 108 C200 200 200 330 200 452" class="anatomy-shape__stroke anatomy-shape__stroke--thick" />
        ${Array.from({ length: 12 }, (_, i) => {
          const y = 170 + i * 24;
          return `<path d="M200 ${y} L${176 - i} ${y + 10}" class="anatomy-shape__stroke anatomy-shape__stroke--thin" />
                  <path d="M200 ${y} L${224 + i} ${y + 10}" class="anatomy-shape__stroke anatomy-shape__stroke--thin" />`;
        }).join('')}
      `,
    },
    {
      id: 'sciatic-nerve',
      svg: `
        <path d="M186 470 C180 540 176 620 172 700" class="anatomy-shape__stroke" />
        <path d="M214 470 C220 540 224 620 228 700" class="anatomy-shape__stroke" />
      `,
    },
  ],
};

/** Draw order — deepest systems first so organs sit above bone. */
export const LAYER_ORDER = [
  'skeletal',
  'muscular',
  'respiratory',
  'digestive',
  'urinary',
  'circulatory',
  'nervous',
];

/**
 * Build the `<g>` markup for one system.
 *
 * @param {object} system            Record from data/anatomy.js `anatomySystems`.
 * @param {object} options
 * @param {boolean} [options.visible=true]
 * @param {Set<string>|null} [options.knownStructures] Only emit shapes whose id
 *        appears here, so the viewer never renders a structure the panel can't describe.
 * @returns {string} SVG markup
 */
export function SystemLayer(system, { visible = true, knownStructures = null } = {}) {
  const shapes = SYSTEM_SHAPES[system.id] || [];
  if (!shapes.length) return '';

  const groups = shapes
    .map((shape) => {
      const known = !knownStructures || knownStructures.has(shape.id);
      return `
        <g class="anatomy-shape${known ? '' : ' anatomy-shape--inert'}"
           data-structure="${shape.id}"
           data-system="${system.id}"
           ${known ? `tabindex="0" role="button" aria-label="${shape.id.replace(/-/g, ' ')}"` : 'aria-hidden="true"'}>
          ${shape.svg}
        </g>`;
    })
    .join('');

  // Visibility rides on a class, not the `hidden` attribute: `hidden` is an
  // HTMLElement IDL property, so `svgGroup.hidden = x` would silently set a JS
  // expando instead of toggling anything.
  return `
    <g class="anatomy-layer${visible ? '' : ' anatomy-layer--off'}"
       data-layer="${system.id}"
       style="--sys-color:${system.color}">
      ${groups}
    </g>
  `;
}

export default SystemLayer;
