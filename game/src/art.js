'use strict';
/* STARFORGE ASCENT — inline SVG art: the ornate hero, enemy mechs, card icons. */
window.SF = window.SF || {};
SF._uid = 0;
function uid() { return 'g' + (++SF._uid); }

/* THE FORGED — pearl-white / navy ceremonial armor, gold trim, crown helm,
   fin-wings, energy cape, multi-ring chest core, radiant greatsword, halo. */
SF.heroSVG = function () {
  const u = uid();
  return `<svg viewBox="0 0 300 340" class="mech-svg hero-svg" aria-label="THE FORGED">
  <defs>
    <linearGradient id="${u}a" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fdfaff"/><stop offset=".45" stop-color="#d9e2f5"/><stop offset="1" stop-color="#8fa3cc"/>
    </linearGradient>
    <linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2b3f7d"/><stop offset="1" stop-color="#101a3d"/>
    </linearGradient>
    <linearGradient id="${u}g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffe9a8"/><stop offset=".5" stop-color="#f5b93f"/><stop offset="1" stop-color="#b97a14"/>
    </linearGradient>
    <linearGradient id="${u}c" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ff5fd2" stop-opacity=".95"/><stop offset="1" stop-color="#2740a8" stop-opacity=".15"/>
    </linearGradient>
    <linearGradient id="${u}s" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#aef4ff"/><stop offset=".5" stop-color="#ffffff"/><stop offset="1" stop-color="#ff8fe3"/>
    </linearGradient>
    <radialGradient id="${u}core"><stop offset="0" stop-color="#ffffff"/><stop offset=".35" stop-color="#7df3ff"/><stop offset=".75" stop-color="#ff5fd2"/><stop offset="1" stop-color="#ff5fd2" stop-opacity="0"/></radialGradient>
  </defs>
  <ellipse cx="150" cy="322" rx="86" ry="13" fill="#22d3ee" opacity=".22"/>
  <ellipse cx="150" cy="320" rx="58" ry="9" fill="#ff5fd2" opacity=".25"/>
  <g class="halo"><ellipse cx="150" cy="52" rx="66" ry="15" fill="none" stroke="url(#${u}g)" stroke-width="3" stroke-dasharray="10 7" opacity=".9"/></g>
  <g class="cape">
    <path d="M108 108 Q58 190 66 306 Q96 282 118 300 Q112 200 122 122 Z" fill="url(#${u}c)" opacity=".85"/>
    <path d="M192 108 Q242 190 234 306 Q204 282 182 300 Q188 200 178 122 Z" fill="url(#${u}c)" opacity=".85"/>
  </g>
  <g class="wings">
    <path d="M104 96 L34 44 L52 96 L26 74 L58 128 L96 128 Z" fill="url(#${u}b)" stroke="url(#${u}g)" stroke-width="2.5"/>
    <path d="M196 96 L266 44 L248 96 L274 74 L242 128 L204 128 Z" fill="url(#${u}b)" stroke="url(#${u}g)" stroke-width="2.5"/>
    <path d="M100 108 L52 78 L66 116 Z" fill="#ff5fd2" opacity=".8"/>
    <path d="M200 108 L248 78 L234 116 Z" fill="#ff5fd2" opacity=".8"/>
  </g>
  <g class="shards" fill="url(#${u}g)">
    <path d="M52 150 l7 16 l-7 16 l-7 -16 Z"/><path d="M248 150 l7 16 l-7 16 l-7 -16 Z"/>
    <path d="M70 210 l5 12 l-5 12 l-5 -12 Z" opacity=".8"/><path d="M230 210 l5 12 l-5 12 l-5 -12 Z" opacity=".8"/>
  </g>
  <!-- legs -->
  <path d="M122 218 L112 300 L136 300 L142 232 Z" fill="url(#${u}a)" stroke="#5b6f9e" stroke-width="2"/>
  <path d="M178 218 L188 300 L164 300 L158 232 Z" fill="url(#${u}a)" stroke="#5b6f9e" stroke-width="2"/>
  <path d="M108 300 L140 300 L146 314 L102 314 Z" fill="url(#${u}b)" stroke="url(#${u}g)" stroke-width="2"/>
  <path d="M160 300 L192 300 L198 314 L154 314 Z" fill="url(#${u}b)" stroke="url(#${u}g)" stroke-width="2"/>
  <circle cx="128" cy="262" r="7" fill="url(#${u}g)"/><circle cx="172" cy="262" r="7" fill="url(#${u}g)"/>
  <!-- skirt armor -->
  <path d="M112 196 L188 196 L198 236 L164 224 L150 240 L136 224 L102 236 Z" fill="url(#${u}b)" stroke="url(#${u}g)" stroke-width="2.5"/>
  <!-- torso -->
  <path d="M104 104 L196 104 L186 200 L114 200 Z" fill="url(#${u}a)" stroke="#5b6f9e" stroke-width="2"/>
  <path d="M104 104 L150 128 L196 104 L192 140 L150 158 L108 140 Z" fill="url(#${u}b)" opacity=".92"/>
  <path d="M112 108 L150 126 L188 108" fill="none" stroke="url(#${u}g)" stroke-width="3"/>
  <!-- chest core: multi-ring -->
  <circle cx="150" cy="162" r="30" fill="url(#${u}core)" class="core-glow"/>
  <circle cx="150" cy="162" r="21" fill="none" stroke="url(#${u}g)" stroke-width="4"/>
  <g class="core-ring"><circle cx="150" cy="162" r="15" fill="none" stroke="#ff5fd2" stroke-width="3" stroke-dasharray="8 6"/></g>
  <path d="M150 148 L161 162 L150 176 L139 162 Z" fill="#eafcff" stroke="#22d3ee" stroke-width="2"/>
  <g fill="#ff5fd2"><circle cx="150" cy="134" r="3.5"/><circle cx="150" cy="190" r="3.5"/><circle cx="122" cy="162" r="3.5"/><circle cx="178" cy="162" r="3.5"/></g>
  <!-- pauldrons with gems -->
  <path d="M66 92 Q104 70 118 104 L106 140 Q72 138 62 118 Z" fill="url(#${u}a)" stroke="url(#${u}g)" stroke-width="3"/>
  <path d="M234 92 Q196 70 182 104 L194 140 Q228 138 238 118 Z" fill="url(#${u}a)" stroke="url(#${u}g)" stroke-width="3"/>
  <path d="M88 92 l10 14 l-10 14 l-10 -14 Z" fill="#22d3ee" stroke="#fff" stroke-width="1.5"/>
  <path d="M212 92 l10 14 l-10 14 l-10 -14 Z" fill="#ff5fd2" stroke="#fff" stroke-width="1.5"/>
  <!-- arms -->
  <path d="M84 138 L70 208 L94 214 L102 150 Z" fill="url(#${u}b)" stroke="#5b6f9e" stroke-width="2"/>
  <path d="M216 138 L238 196 L216 208 L198 150 Z" fill="url(#${u}b)" stroke="#5b6f9e" stroke-width="2"/>
  <circle cx="80" cy="220" r="11" fill="url(#${u}a)" stroke="url(#${u}g)" stroke-width="2.5"/>
  <!-- greatsword in right hand, raised -->
  <g class="sword">
    <path d="M232 206 L286 66 L296 60 L252 196 Z" fill="url(#${u}s)" stroke="#bffcff" stroke-width="1.5"/>
    <path d="M214 190 Q238 178 252 196 Q234 204 220 204 Z" fill="url(#${u}g)"/>
    <rect x="222" y="196" width="10" height="26" rx="4" transform="rotate(24 227 209)" fill="#3a2a10"/>
    <circle cx="216" cy="224" r="6" fill="#ff5fd2" stroke="url(#${u}g)" stroke-width="2"/>
  </g>
  <!-- crown helm -->
  <path d="M122 96 L124 56 L138 74 L150 44 L162 74 L176 56 L178 96 Q150 108 122 96 Z" fill="url(#${u}a)" stroke="url(#${u}g)" stroke-width="3"/>
  <path d="M150 44 L158 66 L150 80 L142 66 Z" fill="#ff5fd2"/>
  <path d="M128 88 Q150 78 172 88 L168 100 Q150 94 132 100 Z" fill="#0b2a3a"/>
  <path d="M132 90 Q150 83 168 90" fill="none" stroke="#5ff2ff" stroke-width="4" stroke-linecap="round" class="visor"/>
  <circle cx="150" cy="60" r="4" fill="url(#${u}g)"/>
  <g fill="#fff" class="sparkles"><path d="M58 60 l2.5 7 l7 2.5 l-7 2.5 l-2.5 7 l-2.5 -7 l-7 -2.5 l7 -2.5 Z"/><path d="M244 96 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 l6 -2 Z"/><path d="M96 30 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 Z"/></g>
</svg>`;
};

/* Enemy mechs: darker, rougher, parameterized by kind + hue. */
SF.enemySVG = function (def) {
  const u = uid(), h = def.hue;
  const dark = `hsl(${h},32%,16%)`, mid = `hsl(${h},38%,30%)`, lite = `hsl(${h},55%,52%)`, glow = `hsl(${h},95%,65%)`;
  const eye = `<circle cx="138" cy="96" r="6" fill="${glow}" class="eye"/><circle cx="164" cy="96" r="6" fill="${glow}" class="eye"/>`;
  const core = `<circle cx="151" cy="168" r="17" fill="${glow}" opacity=".35" class="core-glow"/><circle cx="151" cy="168" r="9" fill="${glow}"/>`;
  let extra = '', head = '', arms = '', legs = '';
  const torso = `<path d="M104 118 L198 118 L188 216 L114 216 Z" fill="url(#${u}m)" stroke="${dark}" stroke-width="3"/>
    <path d="M104 118 L151 140 L198 118 L194 152 L151 168 L108 152 Z" fill="${dark}" opacity=".85"/>
    <path d="M118 196 L184 196" stroke="${lite}" stroke-width="2" opacity=".6"/>
    <path d="M124 206 L178 206" stroke="${lite}" stroke-width="2" opacity=".4"/>`;
  legs = `<path d="M124 216 L116 292 L140 292 L144 228 Z" fill="${mid}" stroke="${dark}" stroke-width="2.5"/>
          <path d="M178 216 L186 292 L162 292 L158 228 Z" fill="${mid}" stroke="${dark}" stroke-width="2.5"/>
          <path d="M112 292 L144 292 L150 306 L106 306 Z" fill="${dark}"/><path d="M158 292 L190 292 L196 306 L152 306 Z" fill="${dark}"/>`;
  arms = `<path d="M104 126 L74 196 L96 206 L112 146 Z" fill="${mid}" stroke="${dark}" stroke-width="2.5"/>
          <path d="M198 126 L228 196 L206 206 L190 146 Z" fill="${mid}" stroke="${dark}" stroke-width="2.5"/>
          <path d="M70 196 l-8 26 l14 -6 l4 14 l10 -28 Z" fill="${lite}"/><path d="M232 196 l8 26 l-14 -6 l-4 14 l-10 -28 Z" fill="${lite}"/>`;
  head = `<path d="M120 118 L124 72 L178 72 L182 118 Q151 130 120 118 Z" fill="url(#${u}m)" stroke="${dark}" stroke-width="3"/>
          <path d="M124 84 L178 84" stroke="${lite}" stroke-width="3"/>${eye}
          <path d="M134 112 L168 112" stroke="${dark}" stroke-width="4"/>`;
  switch (def.kind) {
    case 'drone':
      extra = `<circle cx="151" cy="52" r="20" fill="none" stroke="${lite}" stroke-width="4" stroke-dasharray="8 6" class="core-ring"/>
               <path d="M104 130 L48 104 L60 150 L100 156 Z" fill="${mid}" stroke="${dark}" stroke-width="2.5"/>
               <path d="M198 130 L254 104 L242 150 L202 156 Z" fill="${mid}" stroke="${dark}" stroke-width="2.5"/>`;
      break;
    case 'hound':
      head = `<path d="M112 116 L122 66 L140 88 L151 58 L162 88 L180 66 L190 116 Q151 132 112 116 Z" fill="url(#${u}m)" stroke="${dark}" stroke-width="3"/>${eye}
              <path d="M128 116 l6 12 l6 -12 l6 12 l6 -12 l6 12 l6 -12" fill="none" stroke="#e8f4ff" stroke-width="3"/>`;
      extra = `<path d="M196 150 Q252 130 262 84" fill="none" stroke="${lite}" stroke-width="7" stroke-linecap="round"/>`;
      break;
    case 'turret':
      head = `<rect x="118" y="66" width="66" height="52" rx="8" fill="url(#${u}m)" stroke="${dark}" stroke-width="3"/>
              <rect x="140" y="84" width="70" height="14" rx="6" fill="${dark}"/><circle cx="212" cy="91" r="8" fill="${glow}"/>
              <circle cx="136" cy="92" r="7" fill="${glow}" class="eye"/>`;
      legs = `<path d="M118 216 L96 300 L124 300 L140 228 Z" fill="${mid}" stroke="${dark}" stroke-width="2.5"/>
              <path d="M184 216 L206 300 L178 300 L162 228 Z" fill="${mid}" stroke="${dark}" stroke-width="2.5"/>
              <path d="M151 216 L151 300 L136 300 L142 228 Z" fill="${dark}"/>`;
      break;
    case 'mite':
      head = `<circle cx="151" cy="94" r="34" fill="url(#${u}m)" stroke="${dark}" stroke-width="3"/>
              <circle cx="138" cy="90" r="8" fill="${glow}" class="eye"/><circle cx="164" cy="90" r="8" fill="${glow}" class="eye"/>
              <path d="M126 66 L104 34 M176 66 L198 34" stroke="${lite}" stroke-width="4" stroke-linecap="round"/>
              <circle cx="102" cy="32" r="6" fill="${glow}"/><circle cx="200" cy="32" r="6" fill="${glow}"/>`;
      extra = `<path d="M108 160 L56 190 M108 190 L60 232 M194 160 L246 190 M194 190 L242 232" stroke="${mid}" stroke-width="8" stroke-linecap="round"/>`;
      break;
    case 'imp':
      head = `<path d="M120 118 L126 76 L104 44 L136 64 L151 40 L166 64 L198 44 L176 76 L182 118 Q151 130 120 118 Z" fill="url(#${u}m)" stroke="${dark}" stroke-width="3"/>${eye}
              <path d="M132 110 Q151 122 170 110" fill="none" stroke="#ffb199" stroke-width="4"/>`;
      extra = `<path d="M232 196 q22 -30 6 -58 q26 22 12 58 q-8 14 -18 0Z" fill="#ff7a2f" class="flame"/>
               <path d="M70 196 q-22 -30 -6 -58 q-26 22 -12 58 q8 14 18 0Z" fill="#ff7a2f" class="flame"/>`;
      break;
    case 'wraith':
      head = `<path d="M118 122 Q112 52 151 44 Q190 52 184 122 Q168 106 151 122 Q134 106 118 122 Z" fill="${dark}" stroke="${lite}" stroke-width="2.5"/>
              <ellipse cx="137" cy="92" rx="6" ry="10" fill="${glow}" class="eye"/><ellipse cx="165" cy="92" rx="6" ry="10" fill="${glow}" class="eye"/>
              <ellipse cx="151" cy="114" rx="7" ry="11" fill="#0a0618"/>`;
      legs = `<path d="M114 216 Q126 286 140 252 Q151 300 162 252 Q176 286 188 216 Z" fill="${dark}" opacity=".9"/>`;
      extra = `<path d="M96 140 Q60 190 74 248 M206 140 Q242 190 228 248" fill="none" stroke="${lite}" stroke-width="5" opacity=".55"/>`;
      break;
    case 'serpent':
      head = `<path d="M118 116 Q120 62 151 58 Q182 62 184 116 Q151 128 118 116 Z" fill="url(#${u}m)" stroke="${dark}" stroke-width="3"/>
              <path d="M151 58 L138 30 L151 44 L164 30 Z" fill="${lite}"/>${eye}
              <path d="M140 114 l5 14 M162 114 l-5 14" stroke="#e8f4ff" stroke-width="3.5"/>`;
      legs = `<path d="M104 216 Q90 262 130 272 Q196 286 210 252 Q220 226 188 216 Q196 244 160 250 Q116 256 118 230 Z" fill="${mid}" stroke="${dark}" stroke-width="2.5"/>
              <path d="M120 236 Q151 248 184 236" fill="none" stroke="${lite}" stroke-width="3" opacity=".7"/>`;
      break;
    case 'bearer':
      extra = `<path d="M196 110 L258 128 L252 252 Q224 276 200 252 Z" fill="url(#${u}m)" stroke="${lite}" stroke-width="3.5"/>
               <path d="M226 140 l12 20 l-12 20 l-12 -20 Z" fill="${glow}"/>`;
      head = `<path d="M120 118 L124 70 L178 70 L182 118 Q151 130 120 118 Z" fill="url(#${u}m)" stroke="${dark}" stroke-width="3"/>
              <rect x="128" y="88" width="46" height="9" rx="4" fill="${glow}" class="eye"/>`;
      break;
    case 'witch':
      head = `<path d="M104 96 L151 26 L198 96 Q151 78 104 96 Z" fill="${dark}" stroke="${lite}" stroke-width="2.5"/>
              <path d="M124 118 L128 84 L174 84 L178 118 Q151 128 124 118 Z" fill="url(#${u}m)" stroke="${dark}" stroke-width="3"/>${eye}`;
      extra = `<path d="M236 210 L262 96" stroke="${lite}" stroke-width="5" stroke-linecap="round"/>
               <circle cx="264" cy="88" r="12" fill="${glow}" opacity=".85" class="core-glow"/>
               <path d="M66 210 L48 130 M66 210 L84 140" stroke="${lite}" stroke-width="4"/>`;
      legs = `<path d="M112 216 L96 304 L206 304 L190 216 Q151 232 112 216 Z" fill="${dark}" stroke="${lite}" stroke-width="2"/>`;
      break;
    case 'golem':
      head = `<path d="M124 116 L128 78 L174 78 L178 116 Q151 126 124 116 Z" fill="${dark}" stroke="${lite}" stroke-width="2.5"/>
              <rect x="132" y="92" width="38" height="8" rx="4" fill="${glow}" class="eye"/>`;
      extra = `<path d="M64 108 Q104 84 118 118 L104 152 Q66 148 56 128 Z" fill="${mid}" stroke="${dark}" stroke-width="3"/>
               <path d="M238 108 Q198 84 184 118 L198 152 Q236 148 246 128 Z" fill="${mid}" stroke="${dark}" stroke-width="3"/>
               <path d="M130 150 l14 22 l-10 18 M172 146 l-12 20 l12 16" stroke="${glow}" stroke-width="3" fill="none" opacity=".8"/>`;
      break;
    case 'elite1':
      extra = `<path d="M56 96 L104 118 L96 156 L48 140 Z" fill="${mid}" stroke="${lite}" stroke-width="3"/>
               <path d="M246 96 L198 118 L206 156 L254 140 Z" fill="${mid}" stroke="${lite}" stroke-width="3"/>
               <rect x="40" y="70" width="16" height="54" rx="6" fill="${dark}" stroke="${lite}" stroke-width="2"/>
               <rect x="246" y="70" width="16" height="54" rx="6" fill="${dark}" stroke="${lite}" stroke-width="2"/>
               <circle cx="48" cy="66" r="7" fill="${glow}"/><circle cx="254" cy="66" r="7" fill="${glow}"/>`;
      head = `<path d="M118 118 L122 66 L138 84 L151 54 L164 84 L180 66 L184 118 Q151 130 118 118 Z" fill="url(#${u}m)" stroke="${lite}" stroke-width="2.5"/>${eye}`;
      break;
    case 'elite2':
      extra = `<ellipse cx="151" cy="46" rx="52" ry="12" fill="none" stroke="${glow}" stroke-width="3.5" stroke-dasharray="9 6" class="halo"/>
               <path d="M100 120 L40 70 L58 132 L34 112 L66 168 L100 156 Z" fill="${dark}" stroke="${lite}" stroke-width="2.5"/>
               <path d="M202 120 L262 70 L244 132 L268 112 L236 168 L202 156 Z" fill="${dark}" stroke="${lite}" stroke-width="2.5"/>`;
      head = `<path d="M122 118 Q120 62 151 58 Q182 62 180 118 Q151 130 122 118 Z" fill="#e9e4f5" stroke="${dark}" stroke-width="3"/>
              <ellipse cx="138" cy="94" rx="5" ry="9" fill="#17102b"/><ellipse cx="164" cy="94" rx="5" ry="9" fill="#17102b"/>
              <path d="M140 114 Q151 108 162 114" fill="none" stroke="#17102b" stroke-width="3"/>`;
      legs = `<path d="M112 216 L100 306 L202 306 L190 216 Q151 234 112 216 Z" fill="${dark}" stroke="${lite}" stroke-width="2"/>`;
      break;
    case 'boss':
      extra = `<ellipse cx="151" cy="40" rx="74" ry="16" fill="none" stroke="#f5b93f" stroke-width="4" stroke-dasharray="12 8" class="halo"/>
               <circle cx="151" cy="168" r="52" fill="none" stroke="${glow}" stroke-width="3" stroke-dasharray="10 9" class="core-ring" opacity=".8"/>
               <path d="M98 112 L22 44 L44 112 L16 88 L56 152 L98 146 Z" fill="${dark}" stroke="#f5b93f" stroke-width="3"/>
               <path d="M204 112 L280 44 L258 112 L286 88 L246 152 L204 146 Z" fill="${dark}" stroke="#f5b93f" stroke-width="3"/>
               <g fill="#f5b93f" class="shards"><path d="M44 186 l7 16 l-7 16 l-7 -16 Z"/><path d="M258 186 l7 16 l-7 16 l-7 -16 Z"/></g>`;
      head = `<path d="M116 120 L120 62 L136 84 L151 40 L166 84 L182 62 L186 120 Q151 134 116 120 Z" fill="url(#${u}m)" stroke="#f5b93f" stroke-width="3"/>
              <path d="M128 94 Q151 84 174 94" fill="none" stroke="#ff4d4d" stroke-width="6" stroke-linecap="round" class="eye"/>
              <circle cx="151" cy="62" r="6" fill="#ff4d4d"/>`;
      break;
  }
  return `<svg viewBox="0 0 302 330" class="mech-svg enemy-svg" aria-label="${def.name}">
  <defs><linearGradient id="${u}m" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${lite}"/><stop offset=".5" stop-color="${mid}"/><stop offset="1" stop-color="${dark}"/>
  </linearGradient></defs>
  <ellipse cx="151" cy="314" rx="82" ry="12" fill="${glow}" opacity=".18"/>
  ${extra}${legs}${arms}${torso}${core}${head}
  <g stroke="${dark}" stroke-width="2" opacity=".55"><path d="M116 160 l18 8 M186 160 l-18 8 M128 128 l10 14 M174 128 l-10 14"/></g>
</svg>`;
};

/* Card icons: bold glyphs drawn as SVG paths, tinted by card type in CSS. */
SF.ICONS = {
  sword:'M14 4 L44 34 M40 8 L48 16 L22 42 L14 34 Z M10 38 L18 46 M6 42 L14 50',
  blade:'M30 4 L38 26 L30 48 L22 26 Z M14 40 L46 40',
  arc:'M8 44 Q30 6 52 44 M16 44 Q30 20 44 44',
  bolt:'M34 4 L16 32 L28 32 L22 52 L44 24 L32 24 Z',
  venom:'M30 6 Q46 28 46 38 A16 14 0 1 1 14 38 Q14 28 30 6 Z M24 38 a6 6 0 0 0 6 6',
  bash:'M30 6 L48 14 V30 Q48 46 30 54 Q12 46 12 30 V14 Z M22 30 L38 30 M30 22 L30 38',
  lance:'M12 48 L40 12 M24 48 L50 16 M40 12 l-10 2 M50 16 l-10 0',
  shield:'M30 5 L49 13 V29 Q49 46 30 55 Q11 46 11 29 V13 Z M30 14 L41 19 V29 Q41 40 30 46 Q19 40 19 29 V19 Z',
  wall:'M8 22 H52 M8 36 H52 M20 22 V36 M40 22 V36 M30 36 V50 M8 50 H52',
  banner:'M16 6 V54 M16 8 H46 L38 18 L46 28 H16',
  parry:'M12 48 L44 12 M48 48 L20 16 M12 40 a10 10 0 0 1 14 -8',
  mend:'M30 12 V48 M12 30 H48',
  clock:'M30 8 a22 22 0 1 0 0.1 0 M30 18 V30 L40 36',
  fist:'M18 26 V14 a5 5 0 0 1 10 0 V12 a5 5 0 0 1 10 0 v14 a16 16 0 0 1 -32 0 Z M18 26 H44',
  brace:'M14 50 L30 14 L46 50 M20 36 H40',
  plasma:'M8 18 Q20 8 30 18 T52 18 M8 32 Q20 22 30 32 T52 32 M8 46 Q20 36 30 46 T52 46',
  target:'M30 8 a22 22 0 1 0 0.1 0 M30 18 a12 12 0 1 0 0.1 0 M30 27 a3 3 0 1 0 0.1 0',
  mist:'M10 20 q10 -8 20 0 t20 0 M10 34 q10 -8 20 0 t20 0 M14 48 q8 -6 16 0 t16 0',
  fort:'M12 54 V22 L22 22 V14 H38 V22 L48 22 V54 M24 54 V40 a6 6 0 0 1 12 0 V54',
  siphon:'M30 6 Q46 28 46 38 A16 14 0 1 1 14 38 Q14 28 30 6 Z M30 30 V44 M23 37 L30 44 L37 37',
  missile:'M38 6 Q50 20 46 38 L34 50 L26 42 Q22 22 38 6 Z M26 42 L14 46 L20 34 M40 20 a4 4 0 1 0 0.1 0',
  axe:'M36 6 Q54 16 50 36 Q40 26 30 28 L14 50 M30 28 L44 14',
  rage:'M30 6 Q44 22 40 36 Q52 30 50 46 A20 16 0 1 1 10 46 Q8 30 20 36 Q16 22 30 6 Z',
  cap:'M22 10 H38 V26 H22 Z M22 34 H38 V50 H22 Z M30 26 V34',
  plate:'M14 12 L46 12 L42 48 L18 48 Z M14 26 H44 M20 12 L24 48 M40 12 L36 48',
  thorn:'M30 54 V16 M30 34 L16 22 M30 26 L44 14 M30 44 L18 36 M30 40 L42 32',
  eye:'M6 30 Q30 8 54 30 Q30 52 6 30 Z M30 21 a9 9 0 1 0 0.1 0',
  heavy:'M24 4 L36 4 L34 34 L26 34 Z M12 40 H48 M30 40 V52',
  aegis:'M30 5 L49 13 V29 Q49 46 30 55 Q11 46 11 29 V13 Z M30 16 l3 8 l8 1 l-6 6 l2 8 l-7 -4 l-7 4 l2 -8 l-6 -6 l8 -1 Z',
  star:'M30 5 l6 16 l17 2 l-13 11 l4 17 l-14 -9 l-14 9 l4 -17 L7 23 l17 -2 Z',
  nova:'M30 4 L36 24 L56 30 L36 36 L30 56 L24 36 L4 30 L24 24 Z',
  prime:'M30 4 L52 14 V30 Q52 48 30 56 Q8 48 8 30 V14 Z M30 14 l4 10 l10 1 l-8 7 l3 10 l-9 -6 l-9 6 l3 -10 l-8 -7 l10 -1 Z',
  heart:'M30 52 Q8 36 10 20 Q12 8 24 10 Q30 12 30 18 Q30 12 36 10 Q48 8 50 20 Q52 36 30 52 Z',
  warp:'M14 30 a16 16 0 1 1 16 16 M30 14 V30 L42 38 M8 12 l6 8 l-10 2',
  void:'M30 12 a18 18 0 1 0 0.1 0 M30 22 a8 8 0 1 0 0.1 0 M12 12 l8 8 M48 12 l-8 8',
  excal:'M30 4 L37 30 L30 44 L23 30 Z M14 38 H46 M30 44 V54 M24 54 H36',
  phoenix:'M30 52 Q14 40 16 24 Q24 32 26 20 Q28 8 38 6 Q34 16 42 20 Q52 26 46 40 Q40 50 30 52 Z',
  salvo:'M12 50 L34 14 M24 52 L46 18 M34 14 l-10 1 M46 18 l-10 -1 M8 36 l6 6 M44 44 l6 6',
};
SF.iconSVG = function (icon) {
  const d = SF.ICONS[icon] || SF.ICONS.star;
  return `<svg viewBox="0 0 60 60" class="card-icon-svg"><path d="${d}" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
};
