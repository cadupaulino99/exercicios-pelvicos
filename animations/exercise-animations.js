/*
 * Animações dos exercícios pélvicos — SVG nativo + SMIL.
 * Sem CDN, sem Lottie, sem arquivo externo: funciona offline e em file://.
 * Cada cena devolve uma string <svg> no viewBox 300x220, com movimento
 * sincronizado ao ciclo real do exercício (duração / repetições).
 */
(function (global) {
  'use strict';

  var C = {
    /* Tons de pele quentes e variados, cabelo escuro natural e roupa
       separada por peças (camisola / calças / ténis), em vez do
       "fato macaco" azul único das figuras anteriores. */
    skin: '#a87448',
    skinLight: '#bf8a5c',
    skinDark: '#7d5433',
    hair: '#21140d',
    suit: '#6c63ce',
    suitDark: '#4c5cc4',
    shirt: '#0e9594',
    shirtDark: '#0b7474',
    coral: '#e86a4e',
    pants: '#2e3a52',
    pantsDark: '#222b3f',
    shoe: '#f8fafc',
    shoeAccent: '#e85d75',
    wood: '#b08968',
    muscle: '#ff6b6b',
    muscleHot: '#e0384a',
    bone: '#e2e8ff',
    boneLine: '#a5b4fc',
    mat: '#a5b4fc',
    soft: '#b9c5f5',
    line: '#5b6bb5',
    gold: '#fbbf24',
    goldSoft: '#fef3c7'
  };

  var FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif";

  /* ---------------------------------------------------------------- helpers */

  function count(list) { return list.split(';').length; }

  function splines(total, ease) {
    var out = [], i;
    for (i = 1; i < total; i++) out.push(ease || '0.42 0 0.58 1');
    return out.join(';');
  }

  /* animateTransform — o pivô é a origem local do grupo (wrapper translate) */
  function aT(dur, type, values, keyTimes, opts) {
    opts = opts || {};
    var s = '<animateTransform attributeName="transform" type="' + type +
      '" values="' + values + '" dur="' + dur + '"';
    if (keyTimes) s += ' keyTimes="' + keyTimes + '"';
    s += (opts.mode === 'linear')
      ? ' calcMode="linear"'
      : ' calcMode="spline" keySplines="' + splines(count(values), opts.ease) + '"';
    return s + ' repeatCount="indefinite"/>';
  }

  /* <animate> genérico: opacity, r, stroke-dashoffset ... */
  function aA(dur, attr, values, keyTimes, opts) {
    opts = opts || {};
    var s = '<animate attributeName="' + attr + '" values="' + values + '" dur="' + dur + '"';
    if (keyTimes) s += ' keyTimes="' + keyTimes + '"';
    s += (opts.mode === 'linear')
      ? ' calcMode="linear"'
      : ' calcMode="spline" keySplines="' + splines(count(values), opts.ease) + '"';
    return s + ' repeatCount="indefinite"/>';
  }

  function tag(name, attrs, inner) {
    var k, s = '<' + name;
    for (k in attrs) {
      if (attrs[k] !== null && attrs[k] !== undefined) s += ' ' + k + '="' + attrs[k] + '"';
    }
    return inner === undefined ? s + '/>' : s + '>' + inner + '</' + name + '>';
  }

  function scene(id, title, body) {
    /* Sala interior: parede clara, rodapé, chão de madeira com tábuas e
       uma faixa de luz de janela. Dá contexto e escala às figuras sem
       competir com o movimento (fica sempre por trás do corpo). */
    var room =
      '<rect x="0" y="0" width="300" height="178" fill="url(#' + id + '-wall)"/>' +
      '<rect x="0" y="178" width="300" height="42" fill="url(#' + id + '-floor)"/>' +
      '<path d="M0,178 H300" stroke="#000000" stroke-opacity="0.10" stroke-width="2"/>' +
      '<path d="M0,192 H300 M0,206 H300" stroke="#7c5a36" stroke-opacity="0.20" stroke-width="1.2"/>' +
      '<path d="M52,178 V192 M118,192 V206 M186,178 V192 M246,192 V206 M84,206 V220 M206,206 V220" ' +
      'stroke="#7c5a36" stroke-opacity="0.16" stroke-width="1.2"/>' +
      '<polygon points="208,0 300,0 272,178 182,178" fill="#ffffff" opacity="0.10"/>' +
      '<rect x="214" y="16" width="62" height="56" rx="3" fill="#ffffff" opacity="0.28"/>' +
      '<path d="M245,16 V72 M214,44 H276" stroke="#ffffff" stroke-opacity="0.5" stroke-width="3"/>';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 220" preserveAspectRatio="xMidYMid meet" role="img" ' +
      'aria-label="' + title + '" style="display:block;width:100%;height:100%;max-width:360px;margin:0 auto">' +
      '<title>' + title + '</title>' +
      '<defs><radialGradient id="' + id + '-spot" cx="50%" cy="42%" r="62%">' +
      '<stop offset="0" stop-color="#ffffff" stop-opacity="0.55"/>' +
      '<stop offset="1" stop-color="#ffffff" stop-opacity="0"/>' +
      '</radialGradient>' +
      '<linearGradient id="' + id + '-wall" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#f7f3ea"/><stop offset="1" stop-color="#e7dfcf"/></linearGradient>' +
      '<linearGradient id="' + id + '-floor" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#caa77e"/><stop offset="1" stop-color="#a67c52"/></linearGradient>' +
      '<linearGradient id="pelvic-suit" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#7d72e8"/><stop offset="1" stop-color="#5568d3"/></linearGradient>' +
      '<linearGradient id="pelvic-shirt" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#17b3b1"/><stop offset="1" stop-color="#0b7474"/></linearGradient>' +
      '<linearGradient id="pelvic-coral" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#f4836a"/><stop offset="1" stop-color="#d95a41"/></linearGradient>' +
      '<linearGradient id="pelvic-pants" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#3d4b68"/><stop offset="1" stop-color="#232d42"/></linearGradient>' +
      '<linearGradient id="pelvic-mat" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#b7c2fb"/><stop offset="1" stop-color="#8d9bf0"/></linearGradient>' +
      '<filter id="pelvic-soft" x="-40%" y="-60%" width="180%" height="220%"><feGaussianBlur stdDeviation="2.4"/></filter>' +
      '</defs>' +
      room +
      '<ellipse cx="150" cy="108" rx="140" ry="102" fill="url(#' + id + '-spot)"/>' +
      body + '</svg>';
  }

  function floor(y) {
    return '<path d="M26,' + (y || 199) + ' H274" stroke="#ffffff" stroke-opacity="0.35' +
      '" stroke-width="2" stroke-linecap="round"/>';
  }

  function shadow(cx, cy, rx) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx +
      '" ry="7" fill="#3a2a18" opacity="0.28" filter="url(#pelvic-soft)"/>';
  }

  function limb(d, w, color) {
    return '<path d="' + d + '" fill="none" stroke="' + (color || C.suit) +
      '" stroke-width="' + (w || 15) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }

  /* articulação / mão: círculos que escondem as junções dos segmentos
     dos membros e dão volume corporal em vez de linhas soltas */
  function joint(x, y, r, color) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (color || C.pants) + '"/>';
  }

  function hand(x, y, r) {
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (r || 6) + '" ry="' + ((r || 6) * 0.82) +
      '" fill="' + C.skinLight + '"/>';
  }

  /* ténis de perfil virado para dir (-1 = para a esquerda), com sola e
     faixa lateral; a origem é o tornozelo */
  function sneaker(x, y, dir) {
    var d = dir === -1 ? -1 : 1;
    return '<g transform="translate(' + x + ',' + y + ') scale(' + d + ',1)">' +
      '<path d="M-7,-3 L5,-3 Q14,-2 18,3 L18,6 L-8,6 Q-9,-1 -7,-3 Z" fill="' + C.shoe +
      '" stroke="#cbd5e1" stroke-width="1"/>' +
      '<path d="M-8,4 L18,4 L18,6.5 L-8,6.5 Z" fill="' + C.shoeAccent + '"/>' +
      '<path d="M2,-2 L9,2 M6,-2.5 L12,1.5" stroke="#94a3b8" stroke-width="1.4" stroke-linecap="round"/>' +
      '</g>';
  }

  /* coque de cabelo preso, desenhado por cima de head() */
  function bun(x, y, r) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 6.5) + '" fill="' + C.hair +
      '"/><circle cx="' + (x - 1.8) + '" cy="' + (y - 2) + '" r="' + ((r || 6.5) * 0.32) +
      '" fill="#4a3222"/>';
  }

  /* rótulo de fase: só aparece na janela do ciclo informada */
  function cue(text, dur, values, keyTimes, o) {
    o = o || {};
    return tag('text', {
      x: o.x || 150, y: o.y || 214, 'text-anchor': o.anchor || 'middle',
      'font-family': FONT, 'font-size': o.size || 14, 'font-weight': 700,
      'letter-spacing': o.ls === undefined ? 1.4 : o.ls,
      fill: o.fill || C.line, opacity: 0
    }, text + aA(dur, 'opacity', values, keyTimes));
  }

  function micro(text, x, y, o) {
    o = o || {};
    return tag('text', {
      x: x, y: y, 'text-anchor': o.anchor || 'middle', 'font-family': FONT,
      'font-size': o.size || 10, 'font-weight': 600,
      fill: o.fill || C.line, opacity: o.opacity || 0.85
    }, text);
  }

  function head(x, y, r, facing) {
    var s = '<circle cx="' + (x - r) + '" cy="' + y + '" r="' + (r * 0.22) + '" fill="' + C.skin + '"/>' +
      '<circle cx="' + (x + r) + '" cy="' + y + '" r="' + (r * 0.22) + '" fill="' + C.skin + '"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + C.skin + '"/>' +
      '<path d="M' + (x - r) + ',' + (y - r * 0.15) + ' a' + r + ',' + (r * 1.02) + ' 0 0 1 ' + (2 * r) + ',0 z" fill="' + C.hair + '"/>';
    if (facing === 'front') {
      /* olhos fechados serenos + boca suave (respiração / alongamento) */
      return s +
        '<path d="M' + (x - r * 0.55) + ',' + (y + r * 0.08) + ' q' + (r * 0.22) + ',' + (r * 0.16) + ' ' + (r * 0.44) + ',0" fill="none" stroke="' + C.hair + '" stroke-width="1.6" stroke-linecap="round"/>' +
        '<path d="M' + (x + r * 0.12) + ',' + (y + r * 0.08) + ' q' + (r * 0.22) + ',' + (r * 0.16) + ' ' + (r * 0.44) + ',0" fill="none" stroke="' + C.hair + '" stroke-width="1.6" stroke-linecap="round"/>' +
        '<path d="M' + (x - r * 0.28) + ',' + (y + r * 0.52) + ' q' + (r * 0.28) + ',' + (r * 0.2) + ' ' + (r * 0.56) + ',0" fill="none" stroke="' + C.skinDark + '" stroke-width="1.6" stroke-linecap="round"/>';
    }
    var f = facing === 'left' ? -1 : 1;
    return s +
      '<circle cx="' + (x - f * (r - 4)) + '" cy="' + (y - 3) + '" r="7.5" fill="' + C.hair + '"/>' +
      '<circle cx="' + (x - f * 2) + '" cy="' + (y + 1) + '" r="' + (r * 0.24) + '" fill="' + C.skinDark + '"/>' +
      '<circle cx="' + (x + f * (r - 6)) + '" cy="' + (y + 1) + '" r="1.9" fill="' + C.hair + '"/>' +
      '<path d="M' + (x + f * (r - 7)) + ',' + (y - r * 0.28) + ' q' + (f * 3) + ',1 0,4" fill="none" stroke="' + C.hair + '" stroke-width="1.5" stroke-linecap="round"/>';
  }

  /* ------------------------------------------- lente do assoalho pélvico
     Geometria em torno da origem; posicionada pelo wrapper de quem chama.   */
  function pelvisLens(clipId, o) {
    o = o || {};
    var dur = o.dur || '6s';
    var kt = o.keyTimes || '0;0.10;0.40;0.60;0.90;1';
    var scale = o.scale || '1 1;1 1;1 0.32;1 0.32;1 1;1 1';
    var move = o.move || '0 0;0 0;0 -6;0 -6;0 0;0 0';
    var arrowKt = o.cueUp || '0;0.18;0.42;0.52;1';
    var arrowOp = o.cueUpOp || '0;1;1;0;0';

    var fibers =
      '<path d="M-26,0 Q0,25 26,0" fill="none" stroke="' + C.muscle + '" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M-21,0 Q0,19 21,0" fill="none" stroke="' + C.muscleHot + '" stroke-width="4" stroke-linecap="round" opacity="0.55"/>' +
      '<path d="M-26,0 Q0,13 26,0" fill="none" stroke="' + C.muscle + '" stroke-width="3" stroke-linecap="round" opacity="0.4"/>';

    return '<g>' +
      '<clipPath id="' + clipId + '"><circle r="46"/></clipPath>' +
      '<circle r="48" fill="#ffffff" stroke="' + C.suit + '" stroke-width="3"/>' +
      '<g clip-path="url(#' + clipId + ')">' +
      '<ellipse cx="-4" cy="-25" rx="15" ry="11" fill="' + C.goldSoft + '" stroke="' + C.gold + '" stroke-width="2"/>' +
      '<path d="M-4,-14 L-4,-1" fill="none" stroke="' + C.gold + '" stroke-width="4" stroke-linecap="round"/>' +
      '<rect x="-37" y="-15" width="14" height="23" rx="7" fill="' + C.bone + '" stroke="' + C.boneLine + '" stroke-width="2"/>' +
      '<path d="M28,-17 q12,16 -2,31" fill="none" stroke="' + C.boneLine + '" stroke-width="9" stroke-linecap="round"/>' +
      /* suspensão vertical sobre a linha de fixação = elevação da musculatura */
      '<g transform="translate(0,4)"><g>' + aT(dur, 'translate', move, kt) +
      '<g>' + aT(dur, 'scale', scale, kt) + fibers + '</g>' +
      '</g></g>' +
      '<g opacity="0">' + aA(dur, 'opacity', arrowOp, arrowKt) +
      '<path d="M-12,26 L-12,13 M-17,18 L-12,13 L-7,18" fill="none" stroke="' + C.muscleHot + '" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M12,26 L12,13 M7,18 L12,13 L17,18" fill="none" stroke="' + C.muscleHot + '" stroke-width="3" stroke-linecap="round"/>' +
      '</g>' +
      '</g>' +
      '<circle r="48" fill="none" stroke="' + C.muscleHot + '" stroke-width="3" opacity="0">' +
      aA(dur, 'opacity', o.ringOp || '0;0.9;0.9;0;0', o.ringKt || '0;0.16;0.46;0.58;1') + '</circle>' +
      '</g>';
  }

  /* ------------------------------------------------ cena 1/2 — Kegel */

  function sceneKegel(o) {
    o = o || {};
    var dur = o.dur || '3s';
    var fast = !!o.fast;
    var kt = fast ? '0;0.28;0.5;0.78;1' : '0;0.10;0.40;0.60;0.90;1';
    var scale = fast ? '1 1;1 0.3;1 0.3;1 1;1 1' : '1 1;1 1;1 0.32;1 0.32;1 1;1 1';
    var move = fast ? '0 0;0 -5;0 -5;0 0;0 0' : '0 0;0 0;0 -6;0 -6;0 0;0 0';
    var tightKt = fast ? '0;0.2;0.46;0.56;1' : '0;0.16;0.44;0.54;1';
    var looseKt = fast ? '0;0.56;0.72;0.96;1' : '0;0.54;0.7;0.96;1';

    /* Perfil sentado num banco de madeira com encosto: camisola de manga
       curta, antebraço e mão apoiados na coxa, calça, meia e ténis. */
    var person =
      shadow(116, 201, 74) +
      '<rect x="57" y="60" width="11" height="70" rx="5" fill="' + C.wood + '" stroke="#85613f" stroke-width="1"/>' +
      '<rect x="57" y="68" width="34" height="9" rx="4" fill="' + C.wood + '" stroke="#85613f" stroke-width="1"/>' +
      '<rect x="62" y="138" width="9" height="61" rx="3" fill="' + C.wood + '"/>' +
      '<rect x="137" y="138" width="9" height="61" rx="3" fill="' + C.wood + '"/>' +
      '<rect x="64" y="168" width="80" height="6" rx="3" fill="' + C.wood + '"/>' +
      '<rect x="54" y="126" width="100" height="12" rx="6" fill="' + C.wood + '" stroke="#85613f" stroke-width="1"/>' +
      '<rect x="82" y="52" width="13" height="20" rx="5" fill="' + C.skin + '"/>' +
      '<rect x="136" y="120" width="16" height="62" rx="8" fill="' + C.skin + '"/>' +
      '<rect x="136" y="176" width="16" height="10" fill="#f8fafc"/>' +
      sneaker(144, 193, 1) +
      '<rect x="82" y="108" width="64" height="20" rx="9" fill="url(#pelvic-pants)"/>' +
      '<path d="M88,118 H140" stroke="#ffffff" stroke-opacity="0.14" stroke-width="2"/>' +
      joint(146, 118, 9.5, C.pants) +
      '<rect x="73" y="64" width="33" height="56" rx="14" fill="url(#pelvic-shirt)"/>' +
      '<rect x="73" y="64" width="11" height="56" rx="5" fill="#ffffff" opacity="0.13"/>' +
      limb('M88,78 L96,100', 16, C.shirtDark) +
      limb('M96,100 L112,112', 12, C.skin) +
      joint(96, 100, 6, C.skin) +
      hand(114, 114, 6.5) +
      '<path d="M77,42 Q63,60 67,86" fill="none" stroke="' + C.hair + '" stroke-width="7" stroke-linecap="round"/>' +
      head(88, 48, 16, 'right') +
      bun(75, 34, 6.5);

    var leader = '<path d="M104,118 L166,96" fill="none" stroke="' + C.boneLine +
      '" stroke-width="2.5" stroke-dasharray="5 6" stroke-linecap="round">' +
      aA('14s', 'stroke-dashoffset', '0;-44', null, { mode: 'linear' }) + '</path>';

    return scene('keg', o.title || 'Pessoa sentada contraindo o assoalho pélvico',
      floor() + person + leader +
      '<g transform="translate(212,80)">' +
      pelvisLens('keg-clip', { dur: dur, keyTimes: kt, scale: scale, move: move }) + '</g>' +
      micro('assoalho pélvico', 212, 144, { size: 10, opacity: 0.75 }) +
      cue('CONTRAIA', dur, '0;1;1;0;0', tightKt, { x: 92, fill: C.muscleHot }) +
      cue('RELAXE', dur, '0;0;1;1;0', looseKt, { x: 92, fill: C.line })
    );
  }

  /* ------------------------------------------ cena 3/7 — ponte pélvica
     Pose desenhada = quadril apoiado. Subir: torso rotate(-19), coxa rotate(+32). */

  function bridgeBody(dur, kt, torsoVals, thighVals, gluteR, ringOp) {
    return (
      /* coxa+pélvis: pivô no joelho, tíbia e pé ficam fixos no colchonete */
      '<g transform="translate(212,150)"><g>' + aT(dur, 'rotate', thighVals, kt) +
      limb('M0,0 L-44,18', 20, C.pants) +
      joint(0, 0, 10, C.pants) +
      joint(-44, 18, 10.5, C.pantsDark) +
      '</g></g>' +
      limb('M212,150 L219,174', 16, C.pants) +
      limb('M216,163 L219,174', 13, C.skin) +
      sneaker(219, 176, 1) +
      /* tronco: pivô no ombro, que continua apoiado */
      '<g transform="translate(88,168)"><g>' + aT(dur, 'rotate', torsoVals, kt) +
      '<rect x="-4" y="-10" width="84" height="20" rx="10" fill="url(#pelvic-shirt)"/>' +
      '<rect x="-4" y="-10" width="84" height="7" rx="3" fill="#ffffff" opacity="0.16"/>' +
      '<circle cx="72" cy="4" r="12.5" fill="' + C.pants + '"/>' +
      '<circle cx="70" cy="3" r="10" fill="' + C.muscle + '" opacity="0.45">' +
      aA(dur, 'r', gluteR, kt) + '</circle>' +
      '<circle cx="72" cy="4" r="18" fill="none" stroke="' + C.muscle + '" stroke-width="3" opacity="0">' +
      aA(dur, 'opacity', ringOp, kt) + '</circle>' +
      '</g></g>' +
      '<circle cx="88" cy="168" r="11" fill="' + C.shirtDark + '"/>' +
      '<rect x="68" y="159" width="18" height="13" rx="6" fill="' + C.skin + '"/>' +
      '<ellipse cx="57" cy="171" rx="17" ry="9" fill="' + C.hair + '"/>' +
      '<circle cx="62" cy="166" r="14" fill="' + C.skin + '"/>' +
      '<path d="M48,166 a14,14 0 0 1 28,0 z" fill="' + C.hair + '"/>' +
      '<circle cx="68" cy="163" r="1.8" fill="' + C.hair + '"/>' +
      '<circle cx="57" cy="169" r="3" fill="' + C.skinDark + '"/>' +
      limb('M84,170 L96,178', 13, C.shirtDark) +
      limb('M96,178 L114,182', 11, C.skin) +
      hand(116, 182, 5.5)
    );
  }

  function sceneBridge(o) {
    o = o || {};
    var dur = o.dur || '3.75s';
    var kt = '0;0.24;0.56;0.80;1';
    return scene('brg', 'Pessoa deitada elevando o quadril (ponte pélvica)',
      '<rect x="34" y="180" width="234" height="15" rx="7" fill="url(#pelvic-mat)"/>' +
      '<path d="M38,187 H264" stroke="#ffffff" stroke-opacity="0.45" stroke-width="2"/>' +
      shadow(150, 197, 106) +
      bridgeBody(dur, kt, '0;-19;-19;0;0', '0;32;32;0;0', '10;14;14;10;10', '0;0.85;0.85;0;0') +
      '<g opacity="0">' + aA(dur, 'opacity', '0;1;1;0;0', '0;0.22;0.6;0.72;1') +
      limb('M170,140 L170,112', 4, C.muscleHot) +
      '<path d="M163,120 L170,111 L177,120" fill="none" stroke="' + C.muscleHot + '" stroke-width="4" stroke-linecap="round"/>' +
      '</g>' +
      cue('ELEVE', dur, '0;1;1;0;0', '0;0.2;0.5;0.6;1', { x: 104, fill: C.muscleHot }) +
      cue('SEGURE', dur, '0;0;1;1;0', '0;0.28;0.38;0.56;1', { x: 214, fill: C.line })
    );
  }

  function sceneBridgeKegel(o) {
    o = o || {};
    var dur = o.dur || '5s';
    var kt = '0;0.20;0.62;0.82;1';
    return scene('bkg', 'Ponte pélvica com contração do assoalho pélvico no topo',
      '<rect x="26" y="180" width="206" height="15" rx="7" fill="url(#pelvic-mat)"/>' +
      '<path d="M30,187 H228" stroke="#ffffff" stroke-opacity="0.45" stroke-width="2"/>' +
      shadow(126, 197, 92) +
      bridgeBody(dur, kt, '0;-19;-19;0;0', '0;32;32;0;0', '10;15;15;10;10', '0;0.95;0.95;0;0') +
      '<g transform="translate(236,62) scale(0.6)">' +
      pelvisLens('bkg-clip', {
        dur: dur,
        keyTimes: '0;0.20;0.28;0.62;0.72;1',
        scale: '1 1;1 1;1 0.30;1 0.30;1 1;1 1',
        move: '0 0;0 0;0 -5;0 -5;0 0;0 0',
        cueUp: '0;0.30;0.58;0.70;1', cueUpOp: '0;1;1;0;0',
        ringKt: '0;0.26;0.60;0.72;1', ringOp: '0;0.9;0.9;0;0'
      }) + '</g>' +
      '<path d="M150,152 L212,92" fill="none" stroke="' + C.boneLine + '" stroke-width="2.5" stroke-dasharray="5 6"/>' +
      cue('SUBA', dur, '0;1;0;0', '0;0.14;0.26;1', { x: 84, y: 128, fill: C.muscleHot, size: 13 }) +
      cue('CONTRAIA A PÉLVIS', dur, '0;0;1;1;0;0', '0;0.20;0.28;0.60;0.68;1', { size: 13 })
    );
  }

  /* ------------------------------------- cena 4 — agachamento na parede
     Pose desenhada = fundo máximo. Subir: coxa rotate(+20) no joelho e
     tronco translate(0,-15) escorregando na parede; micro-tremor no apoio. */

  function sceneWallSit(o) {
    o = o || {};
    var dur = o.dur || '5s';
    var kt = '0;0.18;0.26;0.34;0.42;0.50;0.58;0.66;0.74;0.86;1';
    var torsoV = '0 -15;0 0;0 -0.7;0 0;0 -0.6;0 0;0 -0.7;0 0;0 -0.6;0 0;0 -15';
    var thighV = '20;0;0;0;0;0;0;0;0;0;20';
    var tightV = '0.55;0.95;0.95;0.95;0.95;0.95;0.95;0.95;0.95;0.95;0.55';

    var wall =
      '<rect x="34" y="14" width="54" height="184" rx="3" fill="#e9e1cf" stroke="#c9b995" stroke-width="1.5"/>' +
      '<path d="M34,38 H88 M34,62 H88 M34,86 H88 M34,110 H88 M34,134 H88 M34,158 H88 M34,182 H88" stroke="#c9b995" stroke-width="1.4"/>' +
      '<path d="M61,14 V38 M34,50 H88 M61,62 V86 M34,98 H88 M61,110 V134 M34,146 H88 M61,158 V182" stroke="#c9b995" stroke-width="1" opacity="0.65"/>' +
      '<path d="M88,14 V198" stroke="#b3a284" stroke-width="2.5"/>';

    var planted =
      limb('M152,165 L152,190', 16, C.pants) +
      joint(152, 165, 10.5, C.pants) +
      sneaker(152, 193, 1) +
      '<path d="M152,148 A17,17 0 0 1 135,165" fill="none" stroke="' + C.line + '" stroke-width="2">' +
      aA(dur, 'opacity', '0.25;0.85;0.85;0.25', '0;0.2;0.86;1') + '</path>' +
      micro('90°', 130, 152, { size: 11, opacity: 0.8 });

    var moving =
      '<g transform="translate(152,165)"><g>' + aT(dur, 'rotate', thighV, kt) +
      limb('M0,0 L-44,0', 19, C.pants) +
      joint(-44, 0, 11, C.pantsDark) +
      '<circle cx="-44" cy="0" r="9" fill="' + C.muscle + '">' +
      aA(dur, 'opacity', tightV, kt) + '</circle>' +
      '</g></g>' +
      '<g><g>' + aT(dur, 'translate', torsoV, kt) +
      '<rect x="98" y="84" width="12" height="22" rx="5" fill="' + C.skin + '"/>' +
      '<rect x="88" y="100" width="30" height="62" rx="14" fill="url(#pelvic-suit)"/>' +
      '<rect x="88" y="100" width="10" height="62" rx="5" fill="#ffffff" opacity="0.13"/>' +
      head(104, 84, 15, 'right') +
      bun(92, 70, 6) +
      limb('M104,112 L112,128', 15, C.suitDark) +
      limb('M112,128 L122,142', 12, C.skin) +
      joint(112, 128, 6, C.skin) +
      hand(124, 144, 6) +
      '</g></g>';

    return scene('wal', 'Pessoa encostada na parede em agachamento isométrico',
      wall + floor() + shadow(150, 201, 66) + planted + moving +
      cue('DESÇA', dur, '0;1;0;0', '0;0.06;0.18;1', { x: 236, y: 116, size: 13 }) +
      cue('SEGURE', dur, '0;0;1;1;0', '0;0.22;0.32;0.82;1', { x: 236, y: 116, size: 13, fill: C.muscleHot }) +
      micro('isometria nas coxas', 236, 134, { size: 10, opacity: 0.6 })
    );
  }

  /* ------------------------------------------- cena 5 — caminhada no lugar */

  function sceneMarch(o) {
    o = o || {};
    var dur = o.dur || '1.1s';
    var labelDur = (parseFloat(dur) * 4).toFixed(2) + 's';

    function arm(values, far) {
      return '<g transform="translate(150,96)"' + (far ? ' opacity="0.72"' : '') + '><g>' + aT(dur, 'rotate', values) +
        limb('M0,0 L0,15', 14, far ? C.shirtDark : C.shirt) +
        limb('M0,15 L0,34', 11, far ? C.skinDark : C.skin) +
        joint(0, 15, 5.5, far ? C.skinDark : C.skin) +
        hand(0, 36, 6) +
        '</g></g>';
    }

    function leg(thighVals, shinVals, far) {
      return '<g transform="translate(150,132)"' + (far ? ' opacity="0.78"' : '') + '><g>' + aT(dur, 'rotate', thighVals) +
        limb('M0,0 L0,36', 17, far ? C.pantsDark : C.pants) +
        joint(0, 36, 8, far ? C.pantsDark : C.pants) +
        '<g transform="translate(0,36)"><g>' + aT(dur, 'rotate', shinVals) +
        limb('M0,0 L0,32', 13, far ? C.skinDark : C.skin) +
        sneaker(0, 34, 1) +
        '</g></g></g></g>';
    }

    /* joelho alto -> alcance -> apoio -> balanço (a outra perna entra em metade do ciclo);
       o membro do fundo é desenhado primeiro, mais escuro e transparente */
    var legs = leg('-80;-14;12;-46;-80', '100;18;-4;58;100', true) +
      leg('12;-46;-80;-14;12', '-4;58;100;18;-4', false);

    var figure =
      '<g><g>' + aT(dur, 'translate', '0 0;0 -3;0 0;0 -3;0 0') +
      arm('-18;8;18;-8;-18', true) +
      arm('18;-8;-18;8;18', false) +
      '<rect x="144" y="62" width="12" height="18" rx="5" fill="' + C.skin + '"/>' +
      '<rect x="133" y="71" width="34" height="63" rx="15" fill="url(#pelvic-shirt)"/>' +
      '<rect x="133" y="71" width="11" height="63" rx="5" fill="#ffffff" opacity="0.13"/>' +
      '<path d="M136,126 H164" stroke="#ffffff" stroke-opacity="0.22" stroke-width="2"/>' +
      head(150, 56, 15, 'right') +
      '<g transform="translate(150,48)"><g>' + aT(dur, 'rotate', '0;4;0;-4;0') +
      '<g transform="translate(-150,-48)">' + bun(139, 43, 6) + '</g></g></g>' +
      legs +
      '</g></g>';

    var pace =
      '<g opacity="0.8">' +
      '<path d="M212,176 q7,-16 0,-30" fill="none" stroke="' + C.boneLine + '" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M230,180 q8,-18 0,-36" fill="none" stroke="' + C.boneLine + '" stroke-width="4" stroke-linecap="round" opacity="0.6"/>' +
      '<path d="M248,184 q9,-20 0,-40" fill="none" stroke="' + C.boneLine + '" stroke-width="4" stroke-linecap="round" opacity="0.35"/>' +
      '</g>';

    var heart =
      '<g transform="translate(40,60)"><path d="M0,7 C-9,-3 -20,4 -12,15 L0,25 L12,15 C20,4 9,-3 0,7 Z" fill="' + C.muscle + '">' +
      aT('1.1s', 'scale', '1 1;1.2 1.2;1 1;1.1 1.1;1 1') + '</path></g>' +
      micro('cardio', 40, 100, { size: 10, opacity: 0.7 });

    return scene('mar', 'Pessoa marchando no lugar com elevação de joelhos',
      floor() + shadow(150, 201, 62) + pace + figure + heart +
      cue('MARCHE NO RITMO', labelDur, '0.4;1;0.4', '0;0.5;1', { fill: C.line }) +
      micro('joelho alto', 232, 126, { size: 10, opacity: 0.6 })
    );
  }

  /* --------------------------------------- cena 6 — respiração diafragmática
     Ciclo 14s: 4s inspire / 4s segure / 6s expire. */

  function sceneBreath(o) {
    o = o || {};
    var dur = o.dur || '14s';
    var kt = '0;0.286;0.571;1';

    var torso =
      shadow(150, 201, 58) +
      '<rect x="141" y="52" width="18" height="24" rx="7" fill="' + C.skin + '"/>' +
      head(150, 44, 15, 'front') +
      bun(150, 29, 6.5) +
      '<rect x="112" y="66" width="76" height="106" rx="30" fill="#f2f4ff" stroke="' + C.boneLine + '" stroke-width="2.5"/>' +
      '<ellipse cx="150" cy="184" rx="36" ry="13" fill="' + C.pants + '"/>' +
      '<ellipse cx="120" cy="194" rx="11" ry="5.5" fill="' + C.shoe + '" stroke="#cbd5e1" stroke-width="1"/>' +
      '<ellipse cx="180" cy="194" rx="11" ry="5.5" fill="' + C.shoe + '" stroke="#cbd5e1" stroke-width="1"/>' +
      '<path d="M139,67 L150,90 L161,67 Q150,62 139,67 Z" fill="' + C.skin + '"/>' +
      '<path d="M118,84 Q112,120 118,164" fill="none" stroke="#ffffff" stroke-opacity="0.7" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M122,96 Q150,108 178,96 M120,118 Q150,130 180,118" fill="none" stroke="#b6c2f5" stroke-opacity="0.65" stroke-width="2"/>' +
      '<path d="M126,164 H174" stroke="' + C.boneLine + '" stroke-width="2"/>' +
      limb('M118,86 L109,108', 15, C.shirtDark) +
      limb('M109,108 L104,140', 12, C.skin) +
      joint(109, 108, 6, C.skin) +
      hand(104, 143, 6) +
      limb('M182,86 L191,108', 15, C.shirtDark) +
      limb('M191,108 L196,140', 12, C.skin) +
      joint(191, 108, 6, C.skin) +
      hand(196, 143, 6);

    var airway =
      '<path d="M150,74 L150,96" stroke="#7c8cf0" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<path d="M150,96 L136,106 M150,96 L164,106" stroke="#7c8cf0" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<path d="M136,106 L128,119 M136,106 L143,119 M164,106 L157,119 M164,106 L172,119" stroke="#7c8cf0" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
      '<path d="M150,68 L150,104" stroke="' + C.suit + '" stroke-width="4" fill="none" ' +
      'stroke-linecap="round" stroke-dasharray="4 12" opacity="0.9">' +
      aA(dur, 'stroke-dashoffset', '0;-32;0;0', kt, { mode: 'linear' }) + '</path>';

    var lungs =
      '<g transform="translate(150,92)"><g>' + aT(dur, 'scale', '1 1;1.1 1.16;1.1 1.16;1 1', kt) +
      '<path d="M-4,-16 C-26,-14 -34,4 -30,22 C-28,30 -14,32 -8,25 C-3,19 -2,0 -4,-16 Z" fill="#c7d2fe" stroke="#8d9bf0" stroke-width="2"/>' +
      '<path d="M4,-16 C26,-14 34,4 30,22 C28,30 14,32 8,25 C3,19 2,0 4,-16 Z" fill="#c7d2fe" stroke="#8d9bf0" stroke-width="2"/>' +
      '<path d="M-20,-6 Q-24,8 -18,20" fill="none" stroke="#ffffff" stroke-opacity="0.65" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M20,-6 Q24,8 18,20" fill="none" stroke="#ffffff" stroke-opacity="0.65" stroke-width="3" stroke-linecap="round"/>' +
      '</g></g>';

    var diaphragm =
      '<g transform="translate(150,120)"><g>' + aT(dur, 'translate', '0 0;0 9;0 9;0 0', kt) +
      '<g>' + aT(dur, 'scale', '1 1;1 0.45;1 0.45;1 1', kt) +
      '<path d="M-30,4 Q0,-16 30,4" fill="none" stroke="' + C.muscle + '" stroke-width="6" stroke-linecap="round"/>' +
      '</g>' +
      '<g opacity="0">' + aA(dur, 'opacity', '0;1;1;0;0', '0;0.1;0.5;0.62;1') +
      '<path d="M-18,10 L-18,22 M-23,17 L-18,22 L-13,17" fill="none" stroke="' + C.muscleHot + '" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M18,10 L18,22 M13,17 L18,22 L23,17" fill="none" stroke="' + C.muscleHot + '" stroke-width="3" stroke-linecap="round"/>' +
      '</g></g></g>';

    var belly =
      '<g transform="translate(150,140)"><g>' + aT(dur, 'scale', '1 1;1.16 1.2;1.16 1.2;1 1', kt) +
      '<path d="M-30,-2 Q0,26 30,-2" fill="none" stroke="' + C.suit + '" stroke-width="5" stroke-linecap="round" opacity="0.85"/>' +
      '</g></g>';

    var expand =
      '<g opacity="0">' + aA(dur, 'opacity', '0;1;1;0;0', '0;0.12;0.5;0.62;1') +
      '<path d="M96,110 L84,110 M89,105 L84,110 L89,115" fill="none" stroke="' + C.line + '" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M204,110 L216,110 M211,105 L216,110 L211,115" fill="none" stroke="' + C.line + '" stroke-width="3" stroke-linecap="round"/>' +
      '</g>';

    return scene('bre', 'Torso em corte mostrando pulmões, diafragma e abdômen durante a respiração',
      torso + lungs + airway + diaphragm + belly + expand +
      micro('diafragma', 252, 128, { size: 10, opacity: 0.75 }) +
      '<path d="M226,124 L184,122" stroke="' + C.boneLine + '" stroke-width="1.5" stroke-dasharray="3 4"/>' +
      cue('INSPIRE 4s', dur, '0;1;1;0;0', '0;0.06;0.27;0.33;1', { x: 78, fill: C.suit, size: 13 }) +
      cue('SEGURE 4s', dur, '0;0;1;1;0;0', '0;0.29;0.35;0.55;0.60;1', { x: 222, fill: C.gold, size: 13 }) +
      cue('EXPIRE 6s', dur, '0;0;1;1;0', '0;0.58;0.64;0.94;1', { x: 150, fill: C.line, size: 13 })
    );
  }

  /* ------------------------------------ cena 8 — alongamento pélvico */

  function sceneStretch(o) {
    o = o || {};
    var dur = o.dur || '8s';
    var kt = '0;0.16;0.40;0.52;0.86;1';

    function leg(side) {
      var s = side === 'l' ? -1 : 1;
      var flap = side === 'l' ? '0;-8;8;-7;7;0' : '0;8;-8;7;-7;0';
      return '<g transform="translate(150,168)"><g>' + aT(dur, 'rotate', flap, kt) +
        limb('M0,0 L' + (s * 44) + ',10', 19, C.pants) +
        joint(s * 46, 11, 10, C.pants) +
        '</g></g>';
    }

    var legs =
      leg('l') + leg('r') +
      limb('M106,179 L134,192', 14, C.skin) +
      limb('M194,179 L166,192', 14, C.skin) +
      '<ellipse cx="138" cy="195" rx="13" ry="6.5" fill="' + C.shoe + '" stroke="#cbd5e1" stroke-width="1"/>' +
      '<ellipse cx="162" cy="195" rx="13" ry="6.5" fill="' + C.shoe + '" stroke="#cbd5e1" stroke-width="1"/>' +
      '<path d="M127,198 H149 M151,198 H173" stroke="' + C.shoeAccent + '" stroke-width="2.5"/>' +
      '<ellipse cx="150" cy="184" rx="16" ry="10" fill="' + C.pantsDark + '"/>' +
      '<ellipse cx="150" cy="184" rx="9" ry="4" fill="' + C.muscle + '">' +
      aA(dur, 'opacity', '0.15;0.25;0.75;0.9;0.8;0.15', kt) + '</ellipse>';

    var trunk =
      '<g transform="translate(150,168)"><g>' + aT(dur, 'translate', '0 0;0 0;0 14;0 18;0 18;0 0', kt) +
      '<g>' + aT(dur, 'scale', '1 1;1 1;0.9 0.8;0.9 0.74;0.9 0.74;1 1', kt) +
      '<rect x="-6" y="-72" width="12" height="20" rx="5" fill="' + C.skin + '"/>' +
      '<rect x="-17" y="-66" width="34" height="68" rx="16" fill="url(#pelvic-coral)"/>' +
      '<rect x="-17" y="-66" width="10" height="68" rx="5" fill="#ffffff" opacity="0.14"/>' +
      head(0, -80, 15, 'front') +
      bun(0, -96, 6) +
      limb('M-14,-52 L-24,-30', 14, '#c94f38') +
      limb('M-24,-30 L-18,-2', 11, C.skin) +
      joint(-24, -30, 5.5, C.skin) +
      hand(-16, 2, 6) +
      limb('M14,-52 L24,-30', 14, '#c94f38') +
      limb('M24,-30 L18,-2', 11, C.skin) +
      joint(24, -30, 5.5, C.skin) +
      hand(16, 2, 6) +
      '</g></g></g>';

    return scene('str', 'Pessoa sentada em borboleta inclinando o tronco à frente',
      '<ellipse cx="150" cy="196" rx="114" ry="12" fill="url(#pelvic-mat)"/>' +
      shadow(150, 200, 84) + legs + trunk +
      cue('INCLINE À FRENTE', dur, '0;1;1;1;0;0', '0;0.1;0.42;0.84;0.92;1', { fill: C.muscleHot, size: 13 }) +
      cue('SEGURE', dur, '0;0;1;1;0;0', '0;0.2;0.34;0.8;0.9;1', { y: 26, fill: C.line, size: 13 }) +
      micro('coxas e virilha', 244, 146, { size: 10, opacity: 0.65 }) +
      '<path d="M222,152 L200,168" stroke="' + C.boneLine + '" stroke-width="1.5" stroke-dasharray="3 4"/>'
    );
  }

  /* ------------------------------------------------------------ registro */

  var BUILDERS = {
    kegel: function (c) { return sceneKegel({ dur: c, title: 'Kegel básico: contração lenta do assoalho pélvico' }); },
    kegelRapido: function (c) { return sceneKegel({ dur: c, fast: true, title: 'Kegel rápido: contrações curtas e sucessivas' }); },
    ponte: function (c) { return sceneBridge({ dur: c }); },
    parede: function (c) { return sceneWallSit({ dur: c }); },
    marcha: function (c) { return sceneMarch({ dur: c }); },
    respiracao: function (c) { return sceneBreath({ dur: c }); },
    ponteKegel: function (c) { return sceneBridgeKegel({ dur: c }); },
    alongamento: function (c) { return sceneStretch({ dur: c }); }
  };

  /* onde duração/repetições não descrevem o ritmo do passo, o ciclo é fixo */
  var FIXED = { marcha: 1.1, respiracao: 14 };

  /* [fimDaFase (fração do ciclo), rótulo, é fase de esforço]
     As frações espelham os keyTimes de cada cena acima. */
  var PHASES = {
    kegel: [[0.5, 'CONTRAIA', true], [1, 'RELAXE', false]],
    kegelRapido: [[0.5, 'CONTRAIA', true], [1, 'SOLTE', false]],
    ponte: [[0.24, 'SUBA', false], [0.56, 'SEGURE', true], [1, 'DESÇA', false]],
    parede: [[0.18, 'DESÇA', false], [0.86, 'SEGURE', true], [1, 'SUBA', false]],
    marcha: [[1, 'MARCHE NO RITMO', false]],
    respiracao: [[0.286, 'INSPIRE', false], [0.571, 'SEGURE', true], [1, 'EXPIRE', false]],
    ponteKegel: [[0.2, 'SUBA', false], [0.62, 'CONTRAIA NO TOPO', true], [0.82, 'DESÇA', false], [1, 'REPOSE', false]],
    alongamento: [[0.16, 'INCLINE', false], [0.86, 'SEGURE', true], [1, 'VOLTE', false]]
  };

  function phaseAt(ex, elapsed) {
    var table = ex && PHASES[ex.anim];
    if (!table) return null;
    var cycle = cycleSeconds(ex);
    var f = cycle > 0 ? ((elapsed % cycle) + cycle) % cycle / cycle : 0;
    for (var i = 0; i < table.length; i++) {
      if (f < table[i][0]) return { label: table[i][1], hot: !!table[i][2], index: i, total: table.length, fraction: f };
    }
    var last = table[table.length - 1];
    return { label: last[1], hot: !!last[2], index: table.length - 1, total: table.length, fraction: f };
  }

  function cycleSeconds(ex) {
    if (!ex) return 4;
    if (FIXED[ex.anim]) return FIXED[ex.anim];
    if (ex.reps > 1 && ex.duration) {
      return Math.min(15, Math.max(0.8, ex.duration / ex.reps));
    }
    return ex.duration || 4;
  }

  function fallback(ex) {
    var name = (ex && ex.name) || 'Exercício';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 220" preserveAspectRatio="xMidYMid meet" ' +
      'style="display:block;width:100%;height:100%;max-width:360px;margin:0 auto">' +
      '<circle cx="150" cy="92" r="40" fill="' + C.mat + '"/>' +
      '<text x="150" y="104" text-anchor="middle" font-family="' + FONT + '" font-size="34">💪</text>' +
      '<text x="150" y="160" text-anchor="middle" font-family="' + FONT +
      '" font-size="15" font-weight="700" fill="' + C.line + '">' + name + '</text></svg>';
  }

  function render(ex) {
    var build = ex && BUILDERS[ex.anim];
    if (!build) return fallback(ex);
    return build(cycleSeconds(ex).toFixed(2) + 's');
  }

  /* pausa/conclusão: congela a linha do tempo SMIL de cada svg injetado */
  function eachSvg(root, fn) {
    var list = root.querySelectorAll('svg'), i;
    for (i = 0; i < list.length; i++) {
      if (typeof list[i][fn] === 'function') list[i][fn]();
    }
  }

  global.PelvicAnimations = {
    render: render,
    cycleSeconds: cycleSeconds,
    phaseAt: phaseAt,
    pause: function (root) { eachSvg(root, 'pauseAnimations'); },
    play: function (root) { eachSvg(root, 'unpauseAnimations'); }
  };
})(typeof window !== 'undefined' ? window : this);
