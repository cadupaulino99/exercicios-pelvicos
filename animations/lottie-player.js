/* PelvicPlayer, reprodutor Lottie (lottie-web) para app de exercícios pélvicos.
 *
 * Monta a animação Lottie do exercício atual dentro do palco, mantém a
 * "lente" anatómica do assoalho pélvico sobre os exercícios pélvicos e
 * expõe o ritmo/fases de cada exercício (cycleSeconds/phaseAt).
 *
 * API: mount(host, exercicio) · play(host) · pause(host) · setPhase(fase|null)
 *      cycleSeconds(exercicio) · phaseAt(exercicio, segundos)
 */
(function (global) {
  'use strict';

  /* src = chave em PELVIC_LOTTIE; speed ajusta o ciclo natural da animação
     ao ciclo do exercício (duração/repetições); lens = mostra a lente pélvica. */
  var MAP = {
    kegel:       { src: 'kegelchair',  speed: 0.3,  lens: true, zoom: 1.2, origin: '50% 55%' },
    kegelRapido: { src: 'kegelchair',  speed: 1.5,  lens: true, zoom: 1.2, origin: '50% 55%' },
    ponte:       { src: 'bridge',      speed: 0.8,  lens: true, zoom: 1.35, origin: '50% 68%' },
    parede:      { src: 'wallsquat',   speed: 0.6,  zoom: 1.3, origin: '50% 60%' },
    marcha:      { src: 'marcha',      speed: 2.0,  zoom: 1.1, origin: '50% 55%' },
    respiracao:  { src: 'breathing',   speed: 0.3,  zoom: 1.2, origin: '50% 55%' },
    ponteKegel:  { src: 'bridge',      speed: 0.6,  lens: true, zoom: 1.35, origin: '50% 68%' },
    alongamento: { src: 'stretchpose', speed: 0.375, zoom: 1.45, origin: '50% 80%' },
    /* Dia-a-dia: pictogramas originais no mesmo estilo único */
    diaChair:    { src: 'sitstandown', speed: 0.5, zoom: 1.2, origin: '50% 60%' },
    diaWall:     { src: 'wallpush',    speed: 0.75, zoom: 1.3,  origin: '42% 52%' },
    diaCalf:     { src: 'calf',        speed: 1.0,  zoom: 1.3,  origin: '50% 82%' },
    diaScap:     { src: 'scap',        speed: 0.75, zoom: 1.2,  origin: '50% 70%' },
    diaChin:     { src: 'chintuck',    speed: 0.6,  zoom: 1.3,  origin: '50% 58%' },
    diaBack:     { src: 'backext',     speed: 0.6,  zoom: 1.3,  origin: '50% 82%' },
    diaHip:      { src: 'hipstretch',  speed: 0.5,  zoom: 1.25, origin: '50% 70%' },
    diaWalk:     { src: 'walkingown',  speed: 2.2, zoom: 1.1, origin: '50% 55%' }
  };

  /* Lente anatómica: bacia esquemática com o plano do assoalho pélvico.
     A classe is-hot (fase de esforço) levanta e firma o plano muscular. */
  var LENS_SVG =
    '<svg viewBox="0 0 120 120" fill="none" aria-hidden="true">' +
    '<circle class="lens-ring" cx="60" cy="60" r="54" stroke="#0F766E" stroke-width="3" opacity="0.35"/>' +
    '<path d="M28 40 Q60 98 92 40" stroke="#17302E" stroke-width="4" stroke-linecap="round"/>' +
    '<path class="lens-muscle" d="M40 64 Q60 79 80 64 Q60 54 40 64 Z" fill="#E86A4A"/>' +
    '<circle cx="60" cy="36" r="4" fill="#0F766E"/>' +
    '</svg>';

/* onde duração/repetições não descrevem o ritmo do passo, o ciclo é fixo */
  var FIXED = { marcha: 1.1, respiracao: 10, diaWalk: 1.02 };

  /* [fimDaFase (fração do ciclo), rótulo, é fase de esforço]
     As frações definem quando cada fase do guia começa/termina. */
  var PHASES = {
    kegel: [[0.5, 'CONTRAIA', true], [1, 'RELAXE', false]],
    kegelRapido: [[0.5, 'CONTRAIA', true], [1, 'SOLTE', false]],
    ponte: [[0.24, 'SUBA', false], [0.56, 'SEGURE', true], [1, 'DESÇA', false]],
    parede: [[0.18, 'DESÇA', false], [0.86, 'SEGURE', true], [1, 'SUBA', false]],
    marcha: [[1, 'MARCHE NO RITMO', false]],
    respiracao: [[0.4, 'INSPIRE', false], [1, 'EXPIRE', false]],
    ponteKegel: [[0.2, 'SUBA', false], [0.62, 'CONTRAIA NO TOPO', true], [0.82, 'DESÇA', false], [1, 'REPOSE', false]],
    alongamento: [[0.16, 'INCLINE', false], [0.86, 'SEGURE', true], [1, 'VOLTE', false]],
    diaChair: [[0.45, 'LEVANTE', true], [1, 'SENTE-SE DEVAGAR', false]],
    diaWall: [[0.45, 'APROXIME-SE DA PAREDE', true], [1, 'AFASTE DEVAGAR', false]],
    diaCalf: [[0.45, 'ELEVE OS CALCANHARES', true], [1, 'BAIXE DEVAGAR', false]],
    diaScap: [[0.4, 'JUNTE AS OMOPLATAS', true], [1, 'RELAXE', false]],
    diaChin: [[0.35, 'RECUE O QUEIXO', true], [1, 'RELAXE', false]],
    diaBack: [[0.4, 'INCLINE PARA TRÁS', true], [1, 'VOLTE DEVAGAR', false]],
    diaHip: [[0.45, 'ALONGUE A ANCA', true], [1, 'VOLTE DEVAGAR', false]],
    diaWalk: [[1, 'CAMINHE NO SEU RITMO', false]]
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

  var anim = null;      // instância lottie-web atual
  var hostRef = null;   // palco atual
  var mode = 'none';    // 'lottie' | 'svg' | 'none'
  var reduced = !!(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function destroyAnim() {
    if (anim) {
      try { anim.destroy(); } catch (e) { /* já destruída */ }
      anim = null;
    }
    mode = 'none';
    playing = false;
    started = false;
  }

  function showUnavailable(host, ex) {
    host.innerHTML = '';
    var p = document.createElement('p');
    p.className = 'anim-unavailable';
    p.textContent = 'Animação indisponível: ' + ((ex && ex.name) || 'exercício');
    host.appendChild(p);
    mode = 'none';
  }

  function mount(host, ex) {
    destroyAnim();
    hostRef = host;
    var cfg = ex && MAP[ex.anim];
    var data = cfg && global.PELVIC_LOTTIE && global.PELVIC_LOTTIE[cfg.src];
    if (!cfg || !data || !global.lottie) {
      showUnavailable(host, ex);
      return;
    }
    host.innerHTML = '';
    var wrap = document.createElement('div');
    wrap.className = 'lottie-anim';
    if (cfg.zoom) {
      wrap.style.transform = 'scale(' + cfg.zoom + ')';
      if (cfg.origin) wrap.style.transformOrigin = cfg.origin;
    }
    host.appendChild(wrap);
    try {
      /* A animação fica parada no primeiro fotograma até o utilizador tocar
         em Iniciar; play() arranca do zero e pause()/play() retoma no mesmo ponto. */
      anim = global.lottie.loadAnimation({
        container: wrap,
        renderer: 'svg',
        loop: true,
        autoplay: false,
        animationData: data
      });
      anim.setSpeed(cfg.speed);
      anim.goToAndStop(0, true);
      mode = 'lottie';
      playing = false;
      started = false;
    } catch (e) {
      anim = null;
      showUnavailable(host, ex);
      return;
    }
    if (cfg.lens) {
      var lens = document.createElement('div');
      lens.className = 'pelvic-lens';
      lens.setAttribute('aria-hidden', 'true');
      lens.innerHTML = LENS_SVG;
      host.appendChild(lens);
    }
  }

  var playing = false;
  var started = false;

  function play() {
    if (!anim || reduced) return;
    if (!started) {
      anim.goToAndStop(0, true);
      started = true;
    }
    anim.play();
    playing = true;
  }

  function pause() {
    if (anim) anim.pause();
    playing = false;
  }

  /* Reposiciona a figura no ponto do ciclo correspondente ao tempo decorrido.
     Usado quando o ecrã esteve bloqueado (a animação por requestAnimationFrame
     fica congelada, mas o relógio do exercício continua). */
  function syncToElapsed(ex, elapsed) {
    if (!anim || reduced || !ex) return;
    var cycle = cycleSeconds(ex);
    var total = anim.totalFrames || 0;
    if (!cycle || !total) return;
    var frac = (((elapsed % cycle) + cycle) % cycle) / cycle;
    anim.goToAndStop(Math.floor(frac * total), true);
    if (playing) anim.play();
  }

  /* Sincroniza a lente com a fase atual (esforço = plano levantado). */
  function setPhase(phase) {
    var lens = hostRef && hostRef.querySelector('.pelvic-lens');
    if (lens) lens.classList.toggle('is-hot', !!(phase && phase.hot));
  }

  global.PelvicPlayer = {
    mount: mount,
    play: play,
    pause: pause,
    setPhase: setPhase,
    syncToElapsed: syncToElapsed,
    cycleSeconds: cycleSeconds,
    phaseAt: phaseAt
  };
})(window);
