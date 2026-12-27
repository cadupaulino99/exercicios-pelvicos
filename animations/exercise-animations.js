/*
 * Animações dos exercícios pélvicos — SVG nativo + SMIL.
 * Sem CDN, sem Lottie, sem arquivo externo: funciona offline e em file://.
 * Cada cena devolve uma string <svg> no viewBox 300x220, com movimento
 * sincronizado ao ciclo real do exercício (duração / repetições).
 *
 * Personagem único em estilo ilustração fitness (como as animações de
 * "jumping jack" de referência): de frente onde o exercício permite,
 * camisola laranja, calções pretos, pele e cabelo com sombreado suave,
 * membros cónicos com volume, ténis e sombra difusa no chão.
 */
(function (global) {
  'use strict';

  var C = {
    skin: '#f0c297',
    skinLight: '#f7d7b5',
    skinDark: '#cf9666',
    hair: '#65422c',
    hairDark: '#4e3120',
    tank: '#e8722a',
    tankDark: '#c9541e',
    shorts: '#232733',
    shortsDark: '#171b24',
    shoe: '#24262b',
    muscle: '#ff6b6b',
    muscleHot: '#e0384a',
    bone: '#e2e8ff',
    boneLine: '#a5b4fc',
    mat: '#8ea2f8',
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

  /* <animate> genérico: opacity, r, stroke-dashoffset, d ... */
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
    /* Fundo limpo de estúdio, como na animação de referência: cinzento
       claro com um foco de luz suave; a sombra vem de cada figura. */
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 220" preserveAspectRatio="xMidYMid meet" role="img" ' +
      'aria-label="' + title + '" style="display:block;width:100%;height:100%;max-width:360px;margin:0 auto">' +
      '<title>' + title + '</title>' +
      '<defs><radialGradient id="' + id + '-spot" cx="50%" cy="40%" r="65%">' +
      '<stop offset="0" stop-color="#ffffff" stop-opacity="0.85"/>' +
      '<stop offset="1" stop-color="#ffffff" stop-opacity="0"/>' +
      '</radialGradient>' +
      '<linearGradient id="pelvic-tank" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#f07d3c"/><stop offset="1" stop-color="#db5f21"/></linearGradient>' +
      '<linearGradient id="pelvic-shorts" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#2e3444"/><stop offset="1" stop-color="#191d27"/></linearGradient>' +
      '<linearGradient id="pelvic-skin" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#f8dcba"/><stop offset="1" stop-color="#eec08e"/></linearGradient>' +
      '<linearGradient id="pelvic-mat" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#a9b8fb"/><stop offset="1" stop-color="#8496f2"/></linearGradient>' +
      '<filter id="pelvic-soft" x="-40%" y="-60%" width="180%" height="220%"><feGaussianBlur stdDeviation="2.2"/></filter>' +
      '</defs>' +
      '<rect x="0" y="0" width="300" height="220" fill="#f4f4f1"/>' +
      '<ellipse cx="150" cy="104" rx="142" ry="100" fill="url(#' + id + '-spot)"/>' +
      body + '</svg>';
  }

  function shadow(cx, cy, rx) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx +
      '" ry="6" fill="#000000" opacity="0.16" filter="url(#pelvic-soft)"/>';
  }

  /* segmento cónico entre dois pontos (membro com volume): polígono com
     as larguras w1→w2 e um brilho longitudinal para dar hebra de luz */
  function seg(x1, y1, x2, y2, w1, w2, color) {
    var dx = x2 - x1, dy = y2 - y1, len = Math.sqrt(dx * dx + dy * dy) || 1;
    var px = -dy / len, py = dx / len;
    var pts = (x1 + px * w1 / 2) + ',' + (y1 + py * w1 / 2) + ' ' +
      (x2 + px * w2 / 2) + ',' + (y2 + py * w2 / 2) + ' ' +
      (x2 - px * w2 / 2) + ',' + (y2 - py * w2 / 2) + ' ' +
      (x1 - px * w1 / 2) + ',' + (y1 - py * w1 / 2);
    return '<path d="M' + pts + ' Z" fill="' + color + '" stroke="' + color +
      '" stroke-width="1" stroke-linejoin="round"/>' +
      '<path d="M' + (x1 - px * w1 * 0.16) + ',' + (y1 - py * w1 * 0.16) + ' L' +
      (x2 - px * w2 * 0.16) + ',' + (y2 - py * w2 * 0.16) +
      '" stroke="#ffffff" stroke-opacity="0.20" stroke-width="' + (Math.min(w1, w2) * 0.30) +
      '" stroke-linecap="round" fill="none"/>';
  }

  function limb(d, w, color) {
    return '<path d="' + d + '" fill="none" stroke="' + (color || C.skin) +
      '" stroke-width="' + (w || 13) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }

  function joint(x, y, r, color) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (color || C.skin) + '"/>';
  }

  function hand(x, y, r) {
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (r || 6.5) + '" ry="' + ((r || 6.5) * 0.8) +
      '" fill="' + C.skinLight + '"/>';
  }

  /* ténis de frente (biqueira para o observador): cúpula alta e sola */
  function shoeFront(cx, cy, w) {
    var h = w * 0.62;
    return '<path d="M' + (cx - w / 2) + ',' + (cy - h * 0.08) +
      ' Q' + (cx - w / 2) + ',' + (cy - h * 0.52) + ' ' + cx + ',' + (cy - h * 0.54) +
      ' Q' + (cx + w / 2) + ',' + (cy - h * 0.52) + ' ' + (cx + w / 2) + ',' + (cy - h * 0.08) +
      ' L' + (cx + w * 0.46) + ',' + (cy + h * 0.30) + ' Q' + cx + ',' + (cy + h * 0.48) + ' ' +
      (cx - w * 0.46) + ',' + (cy + h * 0.30) + ' Z" fill="' + C.shoe + '"/>' +
      '<path d="M' + (cx - w / 2) + ',' + (cy + h * 0.14) + ' L' + (cx + w / 2) + ',' + (cy + h * 0.14) +
      ' L' + (cx + w * 0.46) + ',' + (cy + h * 0.38) + ' Q' + cx + ',' + (cy + h * 0.52) + ' ' +
      (cx - w * 0.46) + ',' + (cy + h * 0.38) + ' Z" fill="#f8fafc"/>' +
      '<path d="M' + (cx - w * 0.20) + ',' + (cy - h * 0.30) + ' H' + (cx + w * 0.20) +
      ' M' + (cx - w * 0.24) + ',' + (cy - h * 0.14) + ' H' + (cx + w * 0.24) +
      '" stroke="#9aa3ad" stroke-width="1.3"/>';
  }

  /* ténis de perfil, origem no tornozelo; dir=-1 vira para a esquerda */
  function sneaker(x, y, dir) {
    var d = dir === -1 ? -1 : 1;
    return '<g transform="translate(' + x + ',' + y + ') scale(' + d + ',1)">' +
      '<path d="M-7,-3 L5,-3 Q14,-2 18,3 L18,6 L-8,6 Q-9,-1 -7,-3 Z" fill="' + C.shoe + '"/>' +
      '<path d="M-8,4 L18,4 L18,6.5 L-8,6.5 Z" fill="#f8fafc"/>' +
      '<path d="M2,-2 L9,2 M6,-2.5 L12,1.5" stroke="#9aa3ad" stroke-width="1.4" stroke-linecap="round"/>' +
      '</g>';
  }

  /* cabeça de frente: cabelo curto, orelhas, olhos abertos ou serenos */
  function headFront(cx, cy, r, calm) {
    var s = '<circle cx="' + (cx - r * 0.92) + '" cy="' + (cy + r * 0.12) + '" r="' + (r * 0.19) + '" fill="' + C.skin + '"/>' +
      '<circle cx="' + (cx + r * 0.92) + '" cy="' + (cy + r * 0.12) + '" r="' + (r * 0.19) + '" fill="' + C.skin + '"/>' +
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (r * 0.94) + '" ry="' + (r * 1.08) + '" fill="url(#pelvic-skin)"/>' +
      '<path d="M' + (cx - r * 0.94) + ',' + (cy - r * 0.30) +
      ' Q' + (cx - r * 1.0) + ',' + (cy - r * 1.14) + ' ' + cx + ',' + (cy - r * 1.1) +
      ' Q' + (cx + r * 1.0) + ',' + (cy - r * 1.14) + ' ' + (cx + r * 0.94) + ',' + (cy - r * 0.30) +
      ' Q' + (cx + r * 0.42) + ',' + (cy - r * 0.58) + ' ' + cx + ',' + (cy - r * 0.50) +
      ' Q' + (cx - r * 0.42) + ',' + (cy - r * 0.58) + ' ' + (cx - r * 0.94) + ',' + (cy - r * 0.30) + ' Z" fill="' + C.hair + '"/>';
    if (calm) {
      s += '<path d="M' + (cx - r * 0.56) + ',' + (cy + r * 0.06) + ' q' + (r * 0.2) + ',' + (r * 0.15) + ' ' + (r * 0.4) + ',0" fill="none" stroke="' + C.hairDark + '" stroke-width="1.6" stroke-linecap="round"/>' +
        '<path d="M' + (cx + r * 0.16) + ',' + (cy + r * 0.06) + ' q' + (r * 0.2) + ',' + (r * 0.15) + ' ' + (r * 0.4) + ',0" fill="none" stroke="' + C.hairDark + '" stroke-width="1.6" stroke-linecap="round"/>';
    } else {
      s += '<circle cx="' + (cx - r * 0.36) + '" cy="' + (cy + r * 0.04) + '" r="' + (r * 0.11) + '" fill="' + C.hairDark + '"/>' +
        '<circle cx="' + (cx + r * 0.36) + '" cy="' + (cy + r * 0.04) + '" r="' + (r * 0.11) + '" fill="' + C.hairDark + '"/>';
    }
    s += '<path d="M' + (cx - r * 0.56) + ',' + (cy - r * 0.24) + ' q' + (r * 0.2) + ',' + (-r * 0.1) + ' ' + (r * 0.4) + ',0" fill="none" stroke="' + C.hair + '" stroke-opacity="0.7" stroke-width="1.4" stroke-linecap="round"/>' +
      '<path d="M' + (cx + r * 0.16) + ',' + (cy - r * 0.24) + ' q' + (r * 0.2) + ',' + (-r * 0.1) + ' ' + (r * 0.4) + ',0" fill="none" stroke="' + C.hair + '" stroke-opacity="0.7" stroke-width="1.4" stroke-linecap="round"/>' +
      '<path d="M' + cx + ',' + (cy + r * 0.16) + ' q' + (r * 0.1) + ',' + (r * 0.18) + ' ' + (-r * 0.12) + ',' + (r * 0.24) + '" fill="none" stroke="' + C.skinDark + '" stroke-width="1.3" stroke-linecap="round"/>' +
      '<path d="M' + (cx - r * 0.22) + ',' + (cy + r * 0.54) + ' q' + (r * 0.22) + ',' + (r * 0.16) + ' ' + (r * 0.44) + ',0" fill="none" stroke="#b06a44" stroke-width="1.5" stroke-linecap="round"/>' +
      '<ellipse cx="' + (cx - r * 0.55) + '" cy="' + (cy + r * 0.34) + '" rx="' + (r * 0.2) + '" ry="' + (r * 0.12) + '" fill="#f2987d" opacity="0.32"/>' +
      '<ellipse cx="' + (cx + r * 0.55) + '" cy="' + (cy + r * 0.34) + '" rx="' + (r * 0.2) + '" ry="' + (r * 0.12) + '" fill="#f2987d" opacity="0.32"/>';
    return s;
  }

  /* cabeça de perfil (dir=1: olhar para a direita) */
  function headSide(cx, cy, r, dir) {
    var f = dir === -1 ? -1 : 1;
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (r * 0.96) + '" ry="' + (r * 1.06) + '" fill="url(#pelvic-skin)"/>' +
      '<path d="M' + (cx + f * r * 0.8) + ',' + (cy - r * 0.06) + ' L' + (cx + f * r * 1.14) + ',' + (cy + r * 0.3) +
      ' Q' + (cx + f * r * 0.84) + ',' + (cy + r * 0.44) + ' ' + (cx + f * r * 0.76) + ',' + (cy + r * 0.3) + ' Z" fill="' + C.skin + '"/>' +
      '<path d="M' + (cx - f * r * 0.92) + ',' + (cy + r * 0.4) +
      ' Q' + (cx - f * r * 1.04) + ',' + (cy - r * 0.72) + ' ' + cx + ',' + (cy - r * 1.12) +
      ' Q' + (cx + f * r * 0.98) + ',' + (cy - r * 0.96) + ' ' + (cx + f * r * 0.8) + ',' + (cy - r * 0.3) +
      ' Q' + (cx + f * r * 0.3) + ',' + (cy - r * 0.66) + ' ' + (cx - f * r * 0.18) + ',' + (cy - r * 0.58) +
      ' Q' + (cx - f * r * 0.78) + ',' + (cy - r * 0.52) + ' ' + (cx - f * r * 0.92) + ',' + (cy + r * 0.4) + ' Z" fill="' + C.hair + '"/>' +
      '<circle cx="' + (cx - f * r * 0.2) + '" cy="' + (cy + r * 0.1) + '" r="' + (r * 0.22) + '" fill="' + C.skin + '" stroke="' + C.skinDark + '" stroke-width="1"/>' +
      '<circle cx="' + (cx + f * r * 0.5) + '" cy="' + (cy - r * 0.02) + '" r="' + (r * 0.11) + '" fill="' + C.hairDark + '"/>' +
      '<path d="M' + (cx + f * r * 0.34) + ',' + (cy - r * 0.26) + ' q' + (f * r * 0.2) + ',' + (-r * 0.08) + ' ' + (f * r * 0.34) + ',0" fill="none" stroke="' + C.hair + '" stroke-opacity="0.7" stroke-width="1.4" stroke-linecap="round"/>' +
      '<path d="M' + (cx + f * r * 0.6) + ',' + (cy + r * 0.52) + ' q' + (f * r * 0.12) + ',' + (r * 0.08) + ' ' + (f * r * 0.2) + ',0" fill="none" stroke="#b06a44" stroke-width="1.4" stroke-linecap="round"/>';
  }

  /* camisola de alças de frente, com debrum branco como na referência */
  function tankFront(cx, top, w, h) {
    return '<path d="M' + (cx - w * 0.27) + ',' + (top + 1) +
      ' L' + (cx - w * 0.44) + ',' + (top + 3) +
      ' Q' + (cx - w * 0.5) + ',' + (top + 5) + ' ' + (cx - w * 0.47) + ',' + (top + 10) +
      ' Q' + (cx - w * 0.31) + ',' + (top + h * 0.3) + ' ' + (cx - w * 0.34) + ',' + (top + h * 0.42) +
      ' L' + (cx - w * 0.36) + ',' + (top + h) +
      ' Q' + cx + ',' + (top + h + 5) + ' ' + (cx + w * 0.36) + ',' + (top + h) +
      ' L' + (cx + w * 0.34) + ',' + (top + h * 0.42) +
      ' Q' + (cx + w * 0.31) + ',' + (top + h * 0.3) + ' ' + (cx + w * 0.47) + ',' + (top + 10) +
      ' Q' + (cx + w * 0.5) + ',' + (top + 5) + ' ' + (cx + w * 0.44) + ',' + (top + 3) +
      ' L' + (cx + w * 0.27) + ',' + (top + 1) +
      ' Q' + cx + ',' + (top + h * 0.16) + ' ' + (cx - w * 0.27) + ',' + (top + 1) + ' Z" fill="url(#pelvic-tank)"/>' +
      '<path d="M' + (cx - w * 0.27) + ',' + (top + 1) + ' Q' + cx + ',' + (top + h * 0.16) + ' ' + (cx + w * 0.27) + ',' + (top + 1) + '" fill="none" stroke="#ffffff" stroke-width="2.2"/>' +
      '<path d="M' + (cx - w * 0.47) + ',' + (top + 10) + ' Q' + (cx - w * 0.31) + ',' + (top + h * 0.3) + ' ' + (cx - w * 0.34) + ',' + (top + h * 0.42) + '" fill="none" stroke="#ffffff" stroke-width="2"/>' +
      '<path d="M' + (cx + w * 0.47) + ',' + (top + 10) + ' Q' + (cx + w * 0.31) + ',' + (top + h * 0.3) + ' ' + (cx + w * 0.34) + ',' + (top + h * 0.42) + '" fill="none" stroke="#ffffff" stroke-width="2"/>' +
      '<path d="M' + (cx - w * 0.3) + ',' + (top + h * 0.44) + ' Q' + cx + ',' + (top + h * 0.52) + ' ' + (cx + w * 0.3) + ',' + (top + h * 0.44) + '" fill="none" stroke="#000000" stroke-opacity="0.14" stroke-width="1.5"/>' +
      '<path d="M' + (cx + w * 0.32) + ',' + (top + 12) + ' L' + (cx + w * 0.24) + ',' + (top + h - 7) + '" stroke="#000000" stroke-opacity="0.10" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M' + (cx - w * 0.34) + ',' + (top + 12) + ' L' + (cx - w * 0.26) + ',' + (top + h - 7) + '" stroke="#ffffff" stroke-opacity="0.16" stroke-width="4" stroke-linecap="round"/>';
  }

  /* trapézios: pele do pescoço até aos ombros, por baixo das alças */
  function traps(cx, y1, y2, half) {
    return seg(cx - 7, y1, cx - half, y2, 9, 11, C.skin) +
      seg(cx + 7, y1, cx + half, y2, 9, 11, C.skin);
  }

  /* calções pretos de frente, com cintura, cordão e bainhas */
  function shortsFront(cx, top, w, h) {
    return '<path d="M' + (cx - w / 2) + ',' + top + ' L' + (cx + w / 2) + ',' + top +
      ' L' + (cx + w / 2) + ',' + (top + h * 0.72) + ' L' + (cx + w * 0.17) + ',' + (top + h) +
      ' L' + cx + ',' + (top + h * 0.8) + ' L' + (cx - w * 0.17) + ',' + (top + h) +
      ' L' + (cx - w / 2) + ',' + (top + h * 0.72) + ' Z" fill="url(#pelvic-shorts)"/>' +
      '<rect x="' + (cx - w / 2) + '" y="' + top + '" width="' + w + '" height="6" fill="#141822"/>' +
      '<path d="M' + (cx - 3) + ',' + (top + 5) + ' l-2,8 M' + (cx + 3) + ',' + (top + 5) + ' l2,8" stroke="#e5e7eb" stroke-width="1.6" stroke-linecap="round"/>' +
      '<path d="M' + (cx - w / 2 + 2) + ',' + (top + h * 0.66) + ' L' + (cx - w * 0.19) + ',' + (top + h * 0.94) +
      ' M' + (cx + w / 2 - 2) + ',' + (top + h * 0.66) + ' L' + (cx + w * 0.19) + ',' + (top + h * 0.94) +
      '" stroke="#454e63" stroke-width="2.5"/>';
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

  /* ------------------------------------------- lente do assoalho pélvico
     Ampliação didáctica: bexiga, ossos e a rede muscular que contrai.   */
  function pelvisLens(clipId, o) {
    o = o || {};
    var dur = o.dur || '6s';
    var kt = o.keyTimes || '0;0.10;0.40;0.60;0.90;1';
    var scale = o.scale || '1 1;1 1;1 0.32;1 0.32;1 1;1 1';
    var move = o.move || '0 0;0 0;0 -6;0 -6;0 0;0 0';
    var arrowKt = o.cueUp || '0;0.18;0.42;0.52;1';
    var arrowOp = o.cueUpOp || '0;1;1;0;0';

    var fibers =
      '<path d="M-26,2 Q0,24 26,2" fill="none" stroke="' + C.muscleHot + '" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M-21,2 Q0,19 21,2" fill="none" stroke="' + C.muscle + '" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M-26,2 Q0,12 26,2" fill="none" stroke="#ff8f8f" stroke-width="3" stroke-linecap="round" opacity="0.8"/>';

    return '<g>' +
      '<clipPath id="' + clipId + '"><circle r="46"/></clipPath>' +
      '<circle r="48" fill="#ffffff" stroke="#8ea2f8" stroke-width="3"/>' +
      '<g clip-path="url(#' + clipId + ')">' +
      '<path d="M0,-34 C10,-26 14,-16 12,-6 Q0,0 -12,-6 C-14,-16 -10,-26 0,-34 Z" fill="#f6d186" stroke="#e3aa54" stroke-width="1.5"/>' +
      '<path d="M0,-4 L0,6" stroke="#e3aa54" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M-30,-28 Q-38,0 -28,24" fill="none" stroke="' + C.boneLine + '" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M25,-16 Q35,0 27,18" fill="none" stroke="' + C.boneLine + '" stroke-width="8" stroke-linecap="round"/>' +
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

  /* ------------------------------------------------ cena 1/2 — Kegel (sentado, de frente) */

  function sceneKegel(o) {
    o = o || {};
    var dur = o.dur || '3s';
    var fast = !!o.fast;
    var kt = fast ? '0;0.28;0.5;0.78;1' : '0;0.10;0.40;0.60;0.90;1';
    var scale = fast ? '1 1;1 0.3;1 0.3;1 1;1 1' : '1 1;1 1;1 0.32;1 0.32;1 1;1 1';
    var move = fast ? '0 0;0 -5;0 -5;0 0;0 0' : '0 0;0 0;0 -6;0 -6;0 0;0 0';
    var tightKt = fast ? '0;0.2;0.46;0.56;1' : '0;0.16;0.44;0.54;1';
    var looseKt = fast ? '0;0.56;0.72;0.96;1' : '0;0.54;0.7;0.96;1';
    var hiOp = fast ? '0.15;0.8;0.8;0.2;0.15' : '0.15;0.15;0.8;0.8;0.2;0.15';

    var person =
      shadow(112, 203, 82) +
      /* banco com encosto, atrás da figura */
      '<rect x="72" y="50" width="80" height="74" rx="12" fill="#d7dce2" stroke="#a7b0bb" stroke-width="1.5"/>' +
      '<path d="M78,72 H146 M78,94 H146" stroke="#b7bfc9" stroke-width="3"/>' +
      '<rect x="70" y="146" width="9" height="54" rx="3" fill="#9aa5b1"/>' +
      '<rect x="145" y="146" width="9" height="54" rx="3" fill="#9aa5b1"/>' +
      '<rect x="72" y="178" width="80" height="6" rx="3" fill="#9aa5b1"/>' +
      '<rect x="64" y="134" width="96" height="11" rx="5" fill="#c3cad2" stroke="#9aa5b1" stroke-width="1"/>' +
      /* pernas sentadas: canelas e ténis de frente */
      seg(92, 154, 90, 192, 15, 11, C.skin) +
      seg(132, 154, 134, 192, 15, 11, C.skin) +
      shoeFront(90, 197, 26) +
      shoeFront(134, 197, 26) +
      seg(100, 130, 92, 154, 24, 20, C.skin) +
      seg(124, 130, 132, 154, 24, 20, C.skin) +
      shortsFront(112, 112, 64, 42) +
      /* brilho na pélvis durante a contração */
      '<ellipse cx="112" cy="138" rx="17" ry="9" fill="' + C.muscleHot + '" opacity="0.15">' +
      aA(dur, 'opacity', hiOp, kt) + '</ellipse>' +
      /* tronco e cabeça */
      seg(112, 60, 112, 74, 13, 12, C.skin) +
      traps(112, 64, 78, 26) +
      tankFront(112, 68, 58, 52) +
      /* braços com mãos apoiadas nos joelhos */
      seg(86, 78, 72, 110, 14, 11, C.skin) +
      seg(72, 110, 88, 146, 11, 9, C.skin) +
      joint(72, 110, 5.5, C.skin) +
      hand(89, 148, 7) +
      seg(138, 78, 152, 110, 14, 11, C.skin) +
      seg(152, 110, 136, 146, 11, 9, C.skin) +
      joint(152, 110, 5.5, C.skin) +
      hand(135, 148, 7) +
      headFront(112, 50, 15, false);

    var leader = '<path d="M128,126 L168,96" fill="none" stroke="' + C.boneLine +
      '" stroke-width="2.5" stroke-dasharray="5 6" stroke-linecap="round">' +
      aA('14s', 'stroke-dashoffset', '0;-44', null, { mode: 'linear' }) + '</path>';

    return scene('keg', o.title || 'Pessoa sentada contraindo o assoalho pélvico',
      person + leader +
      '<g transform="translate(212,80)">' +
      pelvisLens('keg-clip', { dur: dur, keyTimes: kt, scale: scale, move: move }) + '</g>' +
      micro('assoalho pélvico', 212, 144, { size: 10, opacity: 0.75 }) +
      cue('CONTRAIA', dur, '0;1;1;0;0', tightKt, { x: 92, fill: C.muscleHot }) +
      cue('RELAXE', dur, '0;0;1;1;0', looseKt, { x: 92, fill: C.line })
    );
  }

  /* ------------------------------------------ cena 3/7 — ponte pélvica (de perfil)
     Pose desenhada = quadril apoiado. Subir: torso rotate(-19), coxa rotate(+32). */

  function bridgeBody(dur, kt, torsoVals, thighVals, gluteR, ringOp) {
    return (
      /* coxa: pivô no joelho; a parte junto ao quadril fica sob os calções */
      '<g transform="translate(212,150)"><g>' + aT(dur, 'rotate', thighVals, kt) +
      seg(0, 0, -44, 18, 20, 17, C.skin) +
      seg(-20, 8, -44, 18, 22, 19, C.shortsDark) +
      joint(0, 0, 9.5, C.skinLight) +
      joint(-44, 18, 10, C.shorts) +
      '</g></g>' +
      /* canela e pé fixos no colchonete */
      seg(212, 150, 219, 174, 15, 11, C.skin) +
      joint(212, 150, 9, C.skin) +
      sneaker(219, 176, 1) +
      /* tronco de camisola: pivô no ombro, que continua apoiado */
      '<g transform="translate(88,168)"><g>' + aT(dur, 'rotate', torsoVals, kt) +
      '<path d="M-8,-10 L74,-12 Q84,-11 83,-1 L80,9 Q79,15 70,14 L-6,12 Q-14,10 -13,0 Z" fill="url(#pelvic-tank)"/>' +
      '<path d="M-4,-9 Q4,0 -4,10" fill="none" stroke="#ffffff" stroke-width="2.4"/>' +
      '<circle cx="72" cy="4" r="13" fill="' + C.shorts + '"/>' +
      '<circle cx="70" cy="3" r="10" fill="' + C.muscle + '" opacity="0.4">' +
      aA(dur, 'r', gluteR, kt) + '</circle>' +
      '<circle cx="72" cy="4" r="18" fill="none" stroke="' + C.muscle + '" stroke-width="3" opacity="0">' +
      aA(dur, 'opacity', ringOp, kt) + '</circle>' +
      '</g></g>' +
      /* ombro e braço apoiados no colchonete (parados) */
      joint(88, 168, 9.5, C.skin) +
      seg(84, 170, 100, 179, 12, 10, C.skin) +
      seg(100, 179, 118, 183, 10, 8, C.skin) +
      hand(120, 183, 6) +
      /* cabeça deitada: cabelo espalhado no colchonete, rosto para cima */
      seg(76, 168, 88, 168, 12, 11, C.skin) +
      '<ellipse cx="53" cy="172" rx="16" ry="8" fill="' + C.hair + '"/>' +
      '<circle cx="62" cy="166" r="14" fill="url(#pelvic-skin)"/>' +
      '<path d="M48,166 a14,14 0 0 1 28,0 z" fill="' + C.hair + '"/>' +
      '<path d="M64,162 q3,2 6,0" fill="none" stroke="' + C.hairDark + '" stroke-width="1.5" stroke-linecap="round"/>' +
      '<circle cx="57" cy="169" r="3" fill="' + C.skinDark + '"/>'
    );
  }

  function sceneBridge(o) {
    o = o || {};
    var dur = o.dur || '3.75s';
    var kt = '0;0.24;0.56;0.80;1';
    return scene('brg', 'Pessoa deitada elevando o quadril (ponte pélvica)',
      '<rect x="34" y="182" width="234" height="13" rx="6" fill="url(#pelvic-mat)"/>' +
      '<path d="M38,188 H264" stroke="#ffffff" stroke-opacity="0.45" stroke-width="2"/>' +
      shadow(150, 198, 106) +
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
      '<rect x="26" y="182" width="206" height="13" rx="6" fill="url(#pelvic-mat)"/>' +
      '<path d="M30,188 H228" stroke="#ffffff" stroke-opacity="0.45" stroke-width="2"/>' +
      shadow(126, 198, 92) +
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

  /* ------------------------------------- cena 4 — agachamento na parede (perfil)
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
      '<rect x="36" y="16" width="52" height="182" rx="3" fill="#ece5d3" stroke="#d8cfb8" stroke-width="1.5"/>' +
      '<path d="M36,40 H88 M36,64 H88 M36,88 H88 M36,112 H88 M36,136 H88 M36,160 H88 M36,184 H88" stroke="#ddd2ba" stroke-width="1.4"/>' +
      '<path d="M62,16 V40 M36,52 H88 M62,64 V88 M36,100 H88 M62,112 V136 M36,148 H88 M62,160 V184" stroke="#ddd2ba" stroke-width="1" opacity="0.7"/>' +
      '<path d="M88,16 V198" stroke="#c9b995" stroke-width="2.5"/>';

    var planted =
      seg(152, 165, 152, 190, 16, 11, C.skin) +
      joint(152, 165, 10, C.skinLight) +
      sneaker(152, 193, 1) +
      '<path d="M152,147 A18,18 0 0 1 134,165" fill="none" stroke="' + C.line + '" stroke-width="2">' +
      aA(dur, 'opacity', '0.25;0.85;0.85;0.25', '0;0.2;0.86;1') + '</path>' +
      micro('90°', 128, 150, { size: 11, opacity: 0.8 });

    var moving =
      '<g transform="translate(152,165)"><g>' + aT(dur, 'rotate', thighV, kt) +
      seg(0, 0, -44, 0, 19, 16, C.skin) +
      seg(-22, 0, -44, 0, 21, 18, C.shortsDark) +
      joint(-44, 0, 10, C.shorts) +
      '<circle cx="-40" cy="0" r="9" fill="' + C.muscle + '">' +
      aA(dur, 'opacity', tightV, kt) + '</circle>' +
      '</g></g>' +
      '<g><g>' + aT(dur, 'translate', torsoV, kt) +
      seg(104, 100, 104, 84, 12, 11, C.skin) +
      '<rect x="88" y="100" width="30" height="62" rx="13" fill="url(#pelvic-tank)"/>' +
      '<path d="M92,102 Q104,112 116,102" fill="none" stroke="#ffffff" stroke-width="2.4"/>' +
      headSide(104, 84, 15, 1) +
      joint(112, 108, 8, C.skin) +
      seg(106, 110, 114, 132, 12, 10, C.skin) +
      seg(114, 132, 122, 148, 10, 8, C.skin) +
      hand(124, 150, 6) +
      '</g></g>';

    return scene('wal', 'Pessoa encostada na parede em agachamento isométrico',
      wall + shadow(150, 202, 66) + planted + moving +
      cue('DESÇA', dur, '0;1;0;0', '0;0.06;0.18;1', { x: 236, y: 116, size: 13 }) +
      cue('SEGURE', dur, '0;0;1;1;0', '0;0.22;0.32;0.82;1', { x: 236, y: 116, size: 13, fill: C.muscleHot }) +
      micro('isometria nas coxas', 236, 134, { size: 10, opacity: 0.6 })
    );
  }

  /* ------------------------------------------- cena 5 — caminhada no lugar (de frente)
     Joelho elevado = canela+pé sobem em translação enquanto a coxa (path d
     animado) encurta por escorço; braços balançam em sentido contrário. */

  function sceneMarch(o) {
    o = o || {};
    var dur = o.dur || '1.1s';
    var labelDur = (parseFloat(dur) * 4).toFixed(2) + 's';

    function thighMorph(hipX, downVals, upVals, firstUp) {
      var vals = firstUp
        ? upVals + ';' + downVals + ';' + upVals + ';' + downVals + ';' + upVals
        : downVals + ';' + upVals + ';' + downVals + ';' + upVals + ';' + downVals;
      var d0 = firstUp ? upVals : downVals;
      return '<path d="' + d0 + '" fill="none" stroke="' + C.skin +
        '" stroke-width="15" stroke-linecap="round">' +
        aA(dur, 'd', vals, null) + '</path>';
    }

    function shinGroup(kneeX, kneeY, ankleX, ankleY, shoeY, translateVals) {
      return '<g><g>' + aT(dur, 'translate', translateVals) +
        seg(kneeX, kneeY, ankleX, ankleY, 13, 10, C.skin) +
        joint(kneeX, kneeY, 6.5, C.skin) +
        shoeFront(ankleX, shoeY, 26) +
        '</g></g>';
    }

    function armSwing(shoulderX, shoulderY, values, side) {
      var s = side === 'l' ? -1 : 1;
      return '<g transform="translate(' + shoulderX + ',' + shoulderY + ')"><g>' + aT(dur, 'rotate', values) +
        seg(0, 0, s * 16, 30, 13, 10, C.skin) +
        seg(s * 16, 30, s * 3, 52, 10, 8, C.skin) +
        joint(s * 16, 30, 5.5, C.skin) +
        hand(s * 2, 54, 5.5) +
        '</g></g>';
    }

    /* coxas (hip 138/162,138; joelho baixo 168 / alto, por escorço, 140) */
    var thighs =
      thighMorph(138, 'M138,138 L135,168', 'M138,138 L132,140', false) +
      thighMorph(162, 'M162,138 L165,168', 'M162,138 L168,140', true);

    /* canelas+pés desenhados na posição "joelho alto" e transladados */
    var shins =
      shinGroup(132, 140, 134, 162, 168,
        '0 28;0 0;0 28;0 0;0 28') +
      shinGroup(168, 140, 166, 162, 168,
        '0 0;0 28;0 0;0 28;0 0');

    var upper =
      '<g><g>' + aT(dur, 'translate', '0 0;0 -3;0 0;0 -3;0 0') +
      armSwing(124, 80, '-8;7;-8;7;-8', 'l') +
      armSwing(176, 80, '7;-8;7;-8;7', 'r') +
      seg(150, 58, 150, 70, 12, 11, C.skin) +
      traps(150, 62, 80, 26) +
      tankFront(150, 68, 58, 58) +
      headFront(150, 44, 14, false) +
      '</g></g>';

    var pace =
      '<g opacity="0.75">' +
      '<path d="M216,150 q8,-14 2,-28" fill="none" stroke="' + C.boneLine + '" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M234,156 q9,-16 3,-32" fill="none" stroke="' + C.boneLine + '" stroke-width="4" stroke-linecap="round" opacity="0.6"/>' +
      '<path d="M252,162 q10,-18 4,-36" fill="none" stroke="' + C.boneLine + '" stroke-width="4" stroke-linecap="round" opacity="0.35"/>' +
      '</g>';

    var heart =
      '<g transform="translate(44,62)"><path d="M0,7 C-9,-3 -20,4 -12,15 L0,25 L12,15 C20,4 9,-3 0,7 Z" fill="' + C.muscle + '">' +
      aT('1.1s', 'scale', '1 1;1.2 1.2;1 1;1.1 1.1;1 1') + '</path></g>' +
      micro('cardio', 44, 102, { size: 10, opacity: 0.7 });

    return scene('mar', 'Pessoa marchando no lugar com elevação de joelhos',
      shadow(150, 206, 64) + pace + thighs +
      shortsFront(150, 120, 60, 30) +
      shins + upper + heart +
      cue('MARCHE NO RITMO', labelDur, '0.4;1;0.4', '0;0.5;1', { fill: C.line, y: 218, size: 12 }) +
      micro('joelho alto', 240, 120, { size: 10, opacity: 0.6 })
    );
  }

  /* --------------------------------------- cena 6 — respiração diafragmática (de frente)
     Ciclo 14s: 4s inspire / 4s segure / 6s expire. */

  function sceneBreath(o) {
    o = o || {};
    var dur = o.dur || '14s';
    var kt = '0;0.286;0.571;1';

    var torso =
      shadow(150, 203, 76) +
      /* pernas cruzadas, sentada */
      seg(138, 168, 108, 188, 20, 16, C.skin) +
      seg(162, 168, 192, 188, 20, 16, C.skin) +
      seg(108, 188, 140, 196, 14, 11, C.skin) +
      seg(192, 188, 160, 196, 14, 11, C.skin) +
      shoeFront(143, 199, 23) +
      shoeFront(159, 199, 23) +
      shortsFront(150, 148, 66, 34) +
      seg(150, 54, 150, 68, 13, 12, C.skin) +
      traps(150, 60, 78, 28) +
      tankFront(150, 66, 62, 84) +
      headFront(150, 42, 15, true) +
      /* braços com mãos sobre os joelhos */
      seg(122, 78, 106, 128, 14, 11, C.skin) +
      seg(106, 128, 108, 182, 11, 9, C.skin) +
      joint(106, 128, 6, C.skin) +
      hand(109, 185, 7) +
      seg(178, 78, 194, 128, 14, 11, C.skin) +
      seg(194, 128, 192, 182, 11, 9, C.skin) +
      joint(194, 128, 6, C.skin) +
      hand(191, 185, 7);

    var airway =
      '<path d="M150,70 L150,94" stroke="#7aa5e8" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<path d="M150,94 L138,104 M150,94 L162,104" stroke="#7aa5e8" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<path d="M138,104 L130,116 M138,104 L144,117 M162,104 L156,117 M162,104 L170,116" stroke="#7aa5e8" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
      '<path d="M150,66 L150,102" stroke="#ffffff" stroke-width="4" fill="none" ' +
      'stroke-linecap="round" stroke-dasharray="4 12" opacity="0.85">' +
      aA(dur, 'stroke-dashoffset', '0;-32;0;0', kt, { mode: 'linear' }) + '</path>';

    var lungs =
      '<g transform="translate(150,96)"><g>' + aT(dur, 'scale', '1 1;1.1 1.16;1.1 1.16;1 1', kt) +
      '<path d="M-4,-16 C-26,-14 -34,4 -30,22 C-28,30 -14,32 -8,25 C-3,19 -2,0 -4,-16 Z" fill="#dbeafe" fill-opacity="0.92" stroke="#7aa5e8" stroke-width="2"/>' +
      '<path d="M4,-16 C26,-14 34,4 30,22 C28,30 14,32 8,25 C3,19 2,0 4,-16 Z" fill="#dbeafe" fill-opacity="0.92" stroke="#7aa5e8" stroke-width="2"/>' +
      '<path d="M-20,-6 Q-24,8 -18,20" fill="none" stroke="#ffffff" stroke-opacity="0.8" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M20,-6 Q24,8 18,20" fill="none" stroke="#ffffff" stroke-opacity="0.8" stroke-width="3" stroke-linecap="round"/>' +
      '</g></g>';

    var diaphragm =
      '<g transform="translate(150,126)"><g>' + aT(dur, 'translate', '0 0;0 9;0 9;0 0', kt) +
      '<g>' + aT(dur, 'scale', '1 1;1 0.45;1 0.45;1 1', kt) +
      '<path d="M-30,4 Q0,-16 30,4" fill="none" stroke="' + C.muscleHot + '" stroke-width="6" stroke-linecap="round"/>' +
      '</g>' +
      '<g opacity="0">' + aA(dur, 'opacity', '0;1;1;0;0', '0;0.1;0.5;0.62;1') +
      '<path d="M-18,10 L-18,22 M-23,17 L-18,22 L-13,17" fill="none" stroke="' + C.muscleHot + '" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M18,10 L18,22 M13,17 L18,22 L23,17" fill="none" stroke="' + C.muscleHot + '" stroke-width="3" stroke-linecap="round"/>' +
      '</g></g></g>';

    var belly =
      '<g transform="translate(150,144)"><g>' + aT(dur, 'scale', '1 1;1.16 1.2;1.16 1.2;1 1', kt) +
      '<path d="M-28,-2 Q0,26 28,-2" fill="none" stroke="' + C.skinDark + '" stroke-opacity="0.55" stroke-width="4" stroke-linecap="round"/>' +
      '</g></g>';

    var expand =
      '<g opacity="0">' + aA(dur, 'opacity', '0;1;1;0;0', '0;0.12;0.5;0.62;1') +
      '<path d="M100,108 L88,108 M93,103 L88,108 L93,113" fill="none" stroke="' + C.line + '" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M200,108 L212,108 M207,103 L212,108 L207,113" fill="none" stroke="' + C.line + '" stroke-width="3" stroke-linecap="round"/>' +
      '</g>';

    return scene('bre', 'Torso mostrando pulmões, diafragma e abdômen durante a respiração',
      torso + lungs + airway + diaphragm + belly + expand +
      micro('diafragma', 244, 126, { size: 10, opacity: 0.75 }) +
      '<path d="M218,122 L186,122" stroke="' + C.boneLine + '" stroke-width="1.5" stroke-dasharray="3 4"/>' +
      cue('INSPIRE 4s', dur, '0;1;1;0;0', '0;0.06;0.27;0.33;1', { x: 78, fill: C.tankDark, size: 13 }) +
      cue('SEGURE 4s', dur, '0;0;1;1;0;0', '0;0.29;0.35;0.55;0.60;1', { x: 222, fill: C.gold, size: 13 }) +
      cue('EXPIRE 6s', dur, '0;0;1;1;0', '0;0.58;0.64;0.94;1', { x: 150, fill: C.line, size: 13 })
    );
  }

  /* ------------------------------------ cena 8 — alongamento pélvico (de frente) */

  function sceneStretch(o) {
    o = o || {};
    var dur = o.dur || '8s';
    var kt = '0;0.16;0.40;0.52;0.86;1';

    function leg(side) {
      var s = side === 'l' ? -1 : 1;
      var flap = side === 'l' ? '0;-8;8;-7;7;0' : '0;8;-8;7;-7;0';
      return '<g transform="translate(150,168)"><g>' + aT(dur, 'rotate', flap, kt) +
        seg(0, 0, s * 44, 12, 20, 16, C.skin) +
        joint(s * 46, 13, 10, C.skinLight) +
        '</g></g>';
    }

    var legs =
      leg('l') + leg('r') +
      seg(104, 181, 139, 194, 14, 11, C.skin) +
      seg(196, 181, 161, 194, 14, 11, C.skin) +
      shoeFront(141, 198, 24) +
      shoeFront(161, 198, 24) +
      shortsFront(150, 146, 66, 34) +
      '<ellipse cx="150" cy="182" rx="14" ry="7" fill="' + C.muscleHot + '">' +
      aA(dur, 'opacity', '0.18;0.3;0.8;0.9;0.8;0.18', kt) + '</ellipse>';

    var trunk =
      '<g transform="translate(150,168)"><g>' + aT(dur, 'translate', '0 0;0 0;0 14;0 18;0 18;0 0', kt) +
      '<g>' + aT(dur, 'scale', '1 1;1 1;0.9 0.8;0.9 0.74;0.9 0.74;1 1', kt) +
      seg(0, -68, 0, -52, 12, 11, C.skin) +
      traps(0, -70, -54, 17) +
      tankFront(0, -64, 58, 66) +
      headFront(0, -82, 15, true) +
      seg(-16, -54, -34, -24, 13, 10, C.skin) +
      seg(-34, -24, -16, 14, 10, 8, C.skin) +
      joint(-34, -24, 5.5, C.skin) +
      hand(-14, 17, 6.5) +
      seg(16, -54, 34, -24, 13, 10, C.skin) +
      seg(34, -24, 16, 14, 10, 8, C.skin) +
      joint(34, -24, 5.5, C.skin) +
      hand(14, 17, 6.5) +
      '</g></g></g>';

    return scene('str', 'Pessoa sentada em borboleta inclinando o tronco à frente',
      '<ellipse cx="150" cy="198" rx="108" ry="11" fill="url(#pelvic-mat)"/>' +
      shadow(150, 201, 84) + legs + trunk +
      cue('INCLINE À FRENTE', dur, '0;1;1;1;0;0', '0;0.1;0.42;0.84;0.92;1', { fill: C.muscleHot, size: 13 }) +
      cue('SEGURE', dur, '0;0;1;1;0;0', '0;0.2;0.34;0.8;0.9;1', { y: 26, fill: C.line, size: 13 }) +
      micro('coxas e virilha', 238, 148, { size: 10, opacity: 0.65 }) +
      '<path d="M216,154 L198,168" stroke="' + C.boneLine + '" stroke-width="1.5" stroke-dasharray="3 4"/>'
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
