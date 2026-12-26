/*
 * Animações dos exercícios pélvicos — SVG nativo + SMIL.
 * Sem CDN, sem Lottie, sem arquivo externo: funciona offline e em file://.
 * Cada cena devolve uma string <svg> no viewBox 300x220, com movimento
 * sincronizado ao ciclo real do exercício (duração / repetições).
 */
(function (global) {
  'use strict';

  var C = {
    skin: '#f7cba4',
    hair: '#3f3d77',
    suit: '#667eea',
    suitDark: '#5568d3',
    muscle: '#ff6b6b',
    muscleHot: '#e0384a',
    bone: '#e2e8ff',
    boneLine: '#a5b4fc',
    mat: '#dbe3ff',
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
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 220" preserveAspectRatio="xMidYMid meet" role="img" ' +
      'aria-label="' + title + '" style="display:block;width:100%;height:100%;max-width:360px;margin:0 auto">' +
      '<title>' + title + '</title>' +
      '<defs><radialGradient id="' + id + '-spot" cx="50%" cy="42%" r="62%">' +
      '<stop offset="0" stop-color="#ffffff" stop-opacity="0.9"/>' +
      '<stop offset="1" stop-color="#ffffff" stop-opacity="0"/>' +
      '</radialGradient></defs>' +
      '<ellipse cx="150" cy="108" rx="136" ry="100" fill="url(#' + id + '-spot)"/>' +
      body + '</svg>';
  }

  function floor(y) {
    return '<path d="M26,' + (y || 199) + ' H274" stroke="' + C.soft +
      '" stroke-width="3" stroke-linecap="round"/>';
  }

  function shadow(cx, cy, rx) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx +
      '" ry="5" fill="#2b2f6b" opacity="0.08"/>';
  }

  function limb(d, w, color) {
    return '<path d="' + d + '" fill="none" stroke="' + (color || C.suit) +
      '" stroke-width="' + (w || 15) + '" stroke-linecap="round"/>';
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
    var s = '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + C.skin + '"/>' +
      '<path d="M' + (x - r) + ',' + y + ' a' + r + ',' + r + ' 0 0 1 ' + (2 * r) + ',0 z" fill="' + C.hair + '"/>';
    if (facing === 'front') return s;
    var f = facing === 'left' ? -1 : 1;
    return s +
      '<circle cx="' + (x - f * (r - 4)) + '" cy="' + (y - 3) + '" r="7.5" fill="' + C.hair + '"/>' +
      '<circle cx="' + (x + f * (r - 6)) + '" cy="' + (y + 3) + '" r="1.9" fill="' + C.hair + '"/>';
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

    var person =
      shadow(116, 201, 74) +
      '<rect x="54" y="126" width="100" height="13" rx="6" fill="' + C.soft + '"/>' +
      '<rect x="62" y="139" width="9" height="60" rx="4" fill="#cbd5f5"/>' +
      '<rect x="137" y="139" width="9" height="60" rx="4" fill="#cbd5f5"/>' +
      '<rect x="134" y="122" width="17" height="64" rx="8" fill="' + C.skin + '"/>' +
      '<rect x="131" y="186" width="35" height="13" rx="6" fill="' + C.hair + '"/>' +
      '<rect x="84" y="110" width="62" height="19" rx="9" fill="' + C.suit + '"/>' +
      '<rect x="74" y="64" width="32" height="54" rx="15" fill="' + C.suit + '"/>' +
      limb('M86,76 L98,104', 15, C.suitDark) +
      '<circle cx="100" cy="108" r="7.5" fill="' + C.skin + '"/>' +
      head(88, 48, 16, 'right');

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
      limb('M0,0 L-44,18', 19, C.suitDark) +
      '<circle r="10.5" fill="' + C.suit + '"/>' +
      '</g></g>' +
      limb('M212,150 L219,174', 17, C.suit) +
      '<rect x="206" y="166" width="36" height="13" rx="6" fill="' + C.hair + '"/>' +
      /* tronco: pivô no ombro, que continua apoiado */
      '<g transform="translate(88,168)"><g>' + aT(dur, 'rotate', torsoVals, kt) +
      '<rect x="-4" y="-10" width="84" height="20" rx="10" fill="' + C.suit + '"/>' +
      '<circle cx="72" cy="4" r="12" fill="' + C.muscle + '" opacity="0.9">' +
      aA(dur, 'r', gluteR, kt) + '</circle>' +
      '<circle cx="72" cy="4" r="18" fill="none" stroke="' + C.muscle + '" stroke-width="3" opacity="0">' +
      aA(dur, 'opacity', ringOp, kt) + '</circle>' +
      '</g></g>' +
      '<circle cx="88" cy="168" r="11" fill="' + C.suit + '"/>' +
      '<circle cx="62" cy="166" r="14" fill="' + C.skin + '"/>' +
      '<path d="M48,166 a14,14 0 0 1 28,0 z" fill="' + C.hair + '"/>' +
      limb('M74,180 L94,182', 12, C.suitDark)
    );
  }

  function sceneBridge(o) {
    o = o || {};
    var dur = o.dur || '3.75s';
    var kt = '0;0.24;0.56;0.80;1';
    return scene('brg', 'Pessoa deitada elevando o quadril (ponte pélvica)',
      '<rect x="34" y="180" width="234" height="15" rx="7" fill="' + C.mat + '"/>' +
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
      '<rect x="26" y="180" width="206" height="15" rx="7" fill="' + C.mat + '"/>' +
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
      '<rect x="68" y="26" width="16" height="173" rx="4" fill="' + C.mat + '"/>' +
      '<path d="M68,52 L84,40 M68,86 L84,74 M68,120 L84,108 M68,154 L84,142 M68,188 L84,176" stroke="' + C.soft + '" stroke-width="2"/>' +
      '<path d="M84,26 V199" stroke="' + C.boneLine + '" stroke-width="2"/>';

    var planted =
      limb('M152,165 L152,190', 17, C.suit) +
      '<circle cx="152" cy="165" r="10.5" fill="' + C.suit + '"/>' +
      '<rect x="146" y="186" width="36" height="13" rx="6" fill="' + C.hair + '"/>' +
      '<path d="M152,148 A17,17 0 0 1 135,165" fill="none" stroke="' + C.line + '" stroke-width="2">' +
      aA(dur, 'opacity', '0.25;0.85;0.85;0.25', '0;0.2;0.86;1') + '</path>' +
      micro('90°', 130, 152, { size: 11, opacity: 0.8 });

    var moving =
      '<g transform="translate(152,165)"><g>' + aT(dur, 'rotate', thighV, kt) +
      limb('M0,0 L-44,0', 18, C.suitDark) +
      '<circle cx="-44" cy="0" r="11" fill="' + C.muscle + '">' +
      aA(dur, 'opacity', tightV, kt) + '</circle>' +
      '</g></g>' +
      '<g><g>' + aT(dur, 'translate', torsoV, kt) +
      '<rect x="88" y="100" width="30" height="62" rx="14" fill="' + C.suit + '"/>' +
      head(104, 84, 15, 'right') +
      limb('M104,112 L120,140', 14, C.suitDark) +
      '<circle cx="122" cy="144" r="7" fill="' + C.skin + '"/>' +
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

    function arm(values) {
      return '<g transform="translate(150,96)"><g>' + aT(dur, 'rotate', values) +
        limb('M0,0 L0,34', 13, C.suitDark) +
        '<circle cx="0" cy="37" r="6.5" fill="' + C.skin + '"/></g></g>';
    }

    function leg(thighVals, shinVals) {
      return '<g transform="translate(150,132)"><g>' + aT(dur, 'rotate', thighVals) +
        limb('M0,0 L0,36', 16, C.suit) +
        '<g transform="translate(0,36)"><g>' + aT(dur, 'rotate', shinVals) +
        limb('M0,0 L0,32', 14, C.skin) +
        '<path d="M-2,33 L16,33" stroke="' + C.hair + '" stroke-width="10" stroke-linecap="round"/>' +
        '</g></g></g></g>';
    }

    /* joelho alto -> alcance -> apoio -> balanço (a outra perna entra em metade do ciclo) */
    var legs = leg('12;-46;-80;-14;12', '-4;58;100;18;-4') +
      leg('-80;-14;12;-46;-80', '100;18;-4;58;100');

    var figure =
      '<g><g>' + aT(dur, 'translate', '0 0;0 -3;0 0;0 -3;0 0') +
      arm('18;-8;-18;8;18') +
      arm('-18;8;18;-8;-18') +
      '<rect x="134" y="72" width="32" height="62" rx="15" fill="' + C.suit + '"/>' +
      head(150, 56, 15, 'right') +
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
      head(150, 44, 15, 'front') +
      '<rect x="138" y="56" width="24" height="14" rx="7" fill="' + C.skin + '"/>' +
      '<rect x="112" y="66" width="76" height="106" rx="30" fill="#f2f4ff" stroke="' + C.boneLine + '" stroke-width="2.5"/>' +
      limb('M116,86 L104,140', 13, C.suitDark) +
      limb('M184,86 L196,140', 13, C.suitDark);

    var airway =
      '<path d="M150,74 L150,96" stroke="' + C.boneLine + '" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<path d="M150,96 L136,106 M150,96 L164,106" stroke="' + C.boneLine + '" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<path d="M150,68 L150,104" stroke="' + C.suit + '" stroke-width="4" fill="none" ' +
      'stroke-linecap="round" stroke-dasharray="4 12" opacity="0.9">' +
      aA(dur, 'stroke-dashoffset', '0;-32;0;0', kt, { mode: 'linear' }) + '</path>';

    var lungs =
      '<g transform="translate(150,92)"><g>' + aT(dur, 'scale', '1 1;1.1 1.16;1.1 1.16;1 1', kt) +
      '<path d="M-4,-16 C-26,-14 -34,4 -30,22 C-28,30 -14,32 -8,25 C-3,19 -2,0 -4,-16 Z" fill="#c7d2fe" stroke="' + C.boneLine + '" stroke-width="2"/>' +
      '<path d="M4,-16 C26,-14 34,4 30,22 C28,30 14,32 8,25 C3,19 2,0 4,-16 Z" fill="#c7d2fe" stroke="' + C.boneLine + '" stroke-width="2"/>' +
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
        limb('M0,0 L' + (s * 44) + ',10', 18, C.suitDark) +
        '<circle cx="' + (s * 46) + '" cy="11" r="11" fill="' + C.suit + '"/>' +
        '</g></g>';
    }

    var legs =
      leg('l') + leg('r') +
      limb('M106,179 L134,192', 15, C.skin) +
      limb('M194,179 L166,192', 15, C.skin) +
      '<rect x="127" y="186" width="25" height="12" rx="6" fill="' + C.hair + '"/>' +
      '<rect x="148" y="186" width="25" height="12" rx="6" fill="' + C.hair + '"/>' +
      '<ellipse cx="150" cy="184" rx="9" ry="4" fill="' + C.muscle + '">' +
      aA(dur, 'opacity', '0.15;0.25;0.75;0.9;0.8;0.15', kt) + '</ellipse>';

    var trunk =
      '<g transform="translate(150,168)"><g>' + aT(dur, 'translate', '0 0;0 0;0 14;0 18;0 18;0 0', kt) +
      '<g>' + aT(dur, 'scale', '1 1;1 1;0.9 0.8;0.9 0.74;0.9 0.74;1 1', kt) +
      '<rect x="-17" y="-66" width="34" height="68" rx="16" fill="' + C.suit + '"/>' +
      head(0, -80, 15, 'front') +
      limb('M-14,-52 L-12,-12', 13, C.suitDark) +
      limb('M14,-52 L12,-12', 13, C.suitDark) +
      '<circle cx="-12" cy="-8" r="6.5" fill="' + C.skin + '"/>' +
      '<circle cx="12" cy="-8" r="6.5" fill="' + C.skin + '"/>' +
      '</g></g></g>';

    return scene('str', 'Pessoa sentada em borboleta inclinando o tronco à frente',
      '<ellipse cx="150" cy="196" rx="114" ry="12" fill="' + C.mat + '"/>' +
      shadow(150, 200, 84) + legs + trunk +
      cue('INCLINE À FRENTE', dur, '0;1;1;1;0;0', '0;0.1;0.42;0.84;0.92;1', { fill: C.muscleHot, size: 13 }) +
      cue('SEGURE 20s', dur, '0;0;1;1;0;0', '0;0.2;0.34;0.8;0.9;1', { y: 26, fill: C.line, size: 13 }) +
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
