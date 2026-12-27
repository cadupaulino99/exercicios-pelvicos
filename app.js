const PROGRAMS = {
            pelvico: [
            { name: "Kegel Básico", duration: 100, reps: 10, instructions: "Sentado numa cadeira, com os pés apoiados, contraia os músculos do pavimento pélvico durante 5 segundos e relaxe durante 5 segundos. Respire normalmente, sem prender o ar.", category: "Pélvica", anim: "kegel", commonError: "Fazer força com o abdómen, as coxas ou os glúteos em vez de contrair só o pavimento pélvico.", stop: "Pare se sentir dor pélvica." },
            { name: "Kegel Rápido", duration: 30, reps: 15, instructions: "Sentado numa cadeira, contraia e relaxe os músculos do pavimento pélvico em ritmo rápido, 1 segundo a contrair e 1 segundo a relaxar. Respire normalmente.", category: "Pélvica", anim: "kegelRapido", commonError: "Fazer força com as coxas ou perder o ritmo rápido da contração.", stop: "Pare se sentir dor pélvica." },
            { name: "Ponte Pélvica", duration: 45, reps: 12, instructions: "Deite de costas, joelhos dobrados. Levante o quadril contraindo glúteos e pélvis. Segure um instante no topo. Desça devagar.", category: "Pélvica", anim: "ponte", commonError: "Hiperestender as costas no topo em vez de contrair glúteos e pélvis.", stop: "Pare se sentir dor na lombar ou nos joelhos." },
            { name: "Agachamento na Parede", duration: 40, reps: 8, instructions: "Apoie as costas na parede, desça como se sentasse em cadeira invisível. Mantenha alguns segundos e suba ligeiramente antes de repetir.", category: "Circulação", anim: "parede", commonError: "Deixar os joelhos passarem muito à frente dos pés.", stop: "Pare se sentir dor nos joelhos ou tonturas ao subir." },
            { name: "Caminhada no Lugar", duration: 60, reps: 1, instructions: "Marche no lugar elevando os joelhos. Mantenha ritmo constante e respirando normalmente.", category: "Cardio", anim: "marcha", commonError: "Marchar de forma brusca ou prender o ar para manter o ritmo.", stop: "Pare se sentir dor nas ancas, joelhos ou tornozelos." },
            { name: "Respiração Diafragmática", duration: 50, reps: 5, instructions: "Inspire pelo nariz contando até 4 e expire devagar pela boca contando até 6, sem prender o ar. Repita 5 ciclos.", category: "Relaxamento", anim: "respiracao", commonError: "Prender o ar no fim da inspiração ou respirar depressa demais.", stop: "Pare se sentir tonturas ou sensação de desmaio." },
            { name: "Kegel com Ponte", duration: 50, reps: 10, instructions: "Faça ponte pélvica e contraia os músculos pélvicos no topo. Segure brevemente, sem prender o ar, e desça devagar.", category: "Pélvica", anim: "ponteKegel", commonError: "Prender o ar e fazer força com o abdómen em vez de contrair a pélvis.", stop: "Pare se sentir dor pélvica ou lombar." },
            { name: "Alongamento Pélvico", duration: 40, reps: 5, instructions: "De joelhos, sente-se sobre os calcanhares e incline o tronco para a frente, estendendo os braços. Segure alguns segundos e volte devagar.", category: "Flexibilidade", anim: "alongamento", commonError: "Forçar a amplitude até ao limite em vez de alongar gradualmente.", stop: "Pare se sentir dor nos joelhos, ancas ou ombros." }
            ],
            diaadia: [
            { name: "Levantar e Sentar da Cadeira", duration: 60, reps: 10, instructions: "Numa cadeira firme e estável, sente-se com os pés bem apoiados. Levante-se até ficar de pé e volte a sentar-se devagar, sem usar as mãos se for seguro.", category: "Dia-a-dia", anim: "diaChair", commonError: "Usar as mãos para se impulsionar ou deixar os joelhos virarem para dentro.", stop: "Pare se sentir dor nos joelhos ou nas costas, ou tonturas ao levantar-se." },
            { name: "Flexões na Parede", duration: 40, reps: 10, instructions: "De frente para uma parede, coloque as mãos à altura dos ombros e afaste os pés. Dobre os cotovelos para aproximar o peito da parede e afaste devagar.", category: "Dia-a-dia", anim: "diaWall", commonError: "Encolher os ombros ou dobrar apenas a cabeça em direção à parede.", stop: "Pare se sentir dor nos ombros ou nos pulsos." },
            { name: "Elevação dos Calcanhares", duration: 36, reps: 12, instructions: "De pé, segurando um apoio se precisar, suba sobre as pontas dos pés e desça devagar até aos apoios completos.", category: "Dia-a-dia", anim: "diaCalf", commonError: "Rolar os pés para fora ou balançar o corpo para conseguir subir.", stop: "Pare se sentir dor nos tornozelos ou joelhos, ou perda de equilíbrio." },
            { name: "Juntar as Omoplatas", duration: 32, reps: 8, instructions: "Puxe os ombros para trás e para baixo, juntando as escápulas. Segure 2 a 3 segundos e relaxe, respirando normalmente.", category: "Dia-a-dia", anim: "diaScap", commonError: "Levantar os ombros até às orelhas.", stop: "Pare se sentir dor no pescoço ou nos ombros." },
            { name: "Recuar o Queixo", duration: 40, reps: 8, instructions: "Sentado com as costas apoiadas, deslize o queixo para trás, como se fizesse uma papada. Segure 2 segundos e volte.", category: "Dia-a-dia", anim: "diaChin", commonError: "Inclinar a cabeça para cima ou para baixo em vez de deslizar para trás.", stop: "Pare se sentir dor no pescoço, tonturas ou dor de cabeça." },
            { name: "Extensão das Costas em Pé", duration: 30, reps: 6, instructions: "De pé, com as mãos na região lombar, incline-se ligeiramente para trás a partir das ancas. Volte devagar à posição inicial.", category: "Dia-a-dia", anim: "diaBack", commonError: "Inclinar-se demasiado ou prender o ar no esforço.", stop: "Pare se sentir dor na lombar ou nas ancas." },
            { name: "Alongamento da Anca", duration: 36, reps: 6, instructions: "Faça um passo para trás, com o joelho da frente dobrado e a perna de trás estendida. Sinta alongar a frente da anca e troque de lado a cada repetição.", category: "Dia-a-dia", anim: "diaHip", commonError: "Arquear muito as costas ou deixar o joelho da frente virar para dentro.", stop: "Pare se sentir dor na anca, na coxa ou no joelho." },
            { name: "Caminhada", duration: 120, reps: 1, instructions: "Caminhe num ritmo em que consiga falar frases curtas, sem prender o ar. Pode caminhar no lugar ou em redor do espaço disponível.", category: "Dia-a-dia", anim: "diaWalk", commonError: "Caminhar depressa demais e perder o controlo da postura.", stop: "Pare se sentir dor nas ancas, joelhos ou tornozelos." }
            ]
        };

        let currentProgram = 'pelvico';
        let exercises = PROGRAMS.pelvico;

        /* O cronómetro usa a hora real (Date.now + fim previsto), não uma contagem
           de ticks: mesmo com o ecrã bloqueado ou o separador em segundo plano,
           o tempo restante é recalculado a partir do relógio quando a página volta. */
        let currentExercise = 0, timer = null, isRunning = false;
        let remainingMs = 0, endAt = 0, lastTickAt = 0;
        let isTransitioning = false, workoutCounted = false;
        let completedExercises = new Set();
        const animHost = document.getElementById('animationContainer');

        function setStartBtn(label) {
            document.getElementById('btnStart').textContent = label;
        }

        /* Durante a transição automática entre exercícios (e com o aviso de fim
           aberto), os botões ficam bloqueados para não saltarem exercícios. */
        function setControlsLocked(locked) {
            ['btnPrevious', 'btnStart', 'btnNext', 'tabPelvic', 'tabDaily', 'tabProgress'].forEach((id) => {
                const el = document.getElementById(id);
                if (el) el.disabled = locked;
            });
        }
        function elapsedSeconds(ex) {
            return ex ? Math.max(0, (ex.duration * 1000 - remainingMs) / 1000) : 0;
        }
        function sentenceCase(label) {
            if (!label) return label;
            return label.charAt(0).toUpperCase() + label.slice(1).toLowerCase();
        }
        /* Manter o ecrã ligado enquanto o exercício decorre (onde suportado). */
        let wakeLock = null;
        async function acquireWakeLock() {
            if (!('wakeLock' in navigator) || document.visibilityState !== 'visible') return;
            try {
                wakeLock = await navigator.wakeLock.request('screen');
                wakeLock.addEventListener('release', () => { wakeLock = null; });
            } catch (e) { wakeLock = null; }
        }
        function releaseWakeLock() {
            if (wakeLock) {
                wakeLock.release().catch(() => {});
                wakeLock = null;
            }
        }

        /* Segmentos de progresso da série (reconstruídos ao trocar de programa) */
        const segHost = document.getElementById('progressSegments');
        function buildProgress() {
            segHost.innerHTML = '';
            exercises.forEach(() => {
                const seg = document.createElement('span');
                seg.className = 'segment';
                segHost.appendChild(seg);
            });
            updateProgress();
        }
        function updateProgress() {
            for (let i = 0; i < segHost.children.length; i++) {
                segHost.children[i].classList.toggle('done', i < currentExercise);
                segHost.children[i].classList.toggle('current', i === currentExercise);
            }
            document.getElementById('progressPct').textContent = Math.round((currentExercise + 1) / exercises.length * 100) + '%';
        }

        /* O total é guardado em segundos. Acumular frações de minuto e arredondar a
           cada gravação perdia tempo: uma série de 45s era registrada como 1 minuto. */
        function readStats() {
            const stats = JSON.parse(localStorage.getItem('exerciseStats') || '{}');
            if (stats.seconds === undefined) stats.seconds = (stats.minutes || 0) * 60;
            return stats;
        }

        /* Dias seguidos: se o último treino foi há mais de um dia (ou seja, houve
           um dia completo falhado), a sequência volta a zero, mesmo antes de o
           utilizador treinar outra vez. O valor guardado não é apagado. */
        function dayDiff(fromDateStr) {
            const last = new Date(fromDateStr);
            if (isNaN(last.getTime())) return null;
            const startOf = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
            return Math.round((startOf(new Date()) - startOf(last)) / 86400000);
        }
        function displayStreak(stats) {
            const last = localStorage.getItem('lastExerciseDate');
            if (!last) return 0;
            const diff = dayDiff(last);
            if (diff === null) return stats.streak || 0;
            return diff > 1 ? 0 : (stats.streak || 0);
        }

        function loadStats() {
            const stats = readStats();
            document.getElementById('totalSessions').textContent = stats.sessions || 0;
            document.getElementById('streak').textContent = displayStreak(stats);
            document.getElementById('totalMinutes').textContent = Math.round((stats.seconds || 0) / 60);
            const lastEl = document.getElementById('lastWorkout');
            if (lastEl) {
                const last = localStorage.getItem('lastExerciseDate');
                const d = last ? new Date(last) : null;
                lastEl.textContent = d && !isNaN(d.getTime())
                    ? d.toLocaleDateString('pt-PT', { day: 'numeric', month: 'long', year: 'numeric' })
                    : '-';
            }
        }

        function saveStats(stats) {
            localStorage.setItem('exerciseStats', JSON.stringify({ sessions: stats.sessions, streak: stats.streak, seconds: stats.seconds }));
        }

        function displayExercise() {
            const ex = exercises[currentExercise];
            document.getElementById('exerciseName').textContent = ex.name;
            document.getElementById('exerciseCategory').textContent = ex.category;
            document.getElementById('doseText').textContent = (ex.reps > 1 ? ex.reps + ' repetições' : '1 vez, sem repetir') + ' · ' + ex.duration + ' segundos';
            document.getElementById('instructionsText').textContent = ex.instructions;
            document.getElementById('commonErrorText').textContent = ex.commonError || 'Faça o movimento devagar e sem prender o ar.';
            document.getElementById('stopText').textContent = ex.stop || 'Pare se sentir dor.';
            document.getElementById('animCredits').textContent = 'Animações: pictogramas originais deste projeto (ver CREDITOS.md).';
            const num = String(currentExercise + 1).padStart(2, '0');
            document.getElementById('currentNum').textContent = num;
            document.getElementById('totalExercises').textContent = String(exercises.length).padStart(2, '0');
            updateProgress();
            PelvicPlayer.mount(animHost, ex);
            remainingMs = ex.duration * 1000;
            endAt = 0;
            updateTimerDisplay();
            updateGuide();
        }

        function updateGuide() {
            const ex = exercises[currentExercise];
            const cycle = PelvicPlayer.cycleSeconds(ex);
            const elapsed = elapsedSeconds(ex);
            const phaseEl = document.getElementById('guidePhase');
            const repEl = document.getElementById('guideRep');
            if (!isRunning) {
                phaseEl.textContent = elapsed > 0.05 ? 'Pausado' : 'Pronto para iniciar';
                phaseEl.className = 'guide-phase is-idle';
                repEl.textContent = '';
                PelvicPlayer.setPhase(null);
                return;
            }
            const phase = PelvicPlayer.phaseAt(ex, elapsed);
            phaseEl.textContent = sentenceCase(phase ? phase.label : 'MANTENHA');
            phaseEl.className = 'guide-phase' + (phase && phase.hot ? ' is-hot' : '');
            repEl.textContent = ex.reps > 1
                ? 'Repetição ' + Math.min(ex.reps, Math.floor(elapsed / cycle) + 1) + ' de ' + ex.reps
                : 'A decorrer';
            PelvicPlayer.setPhase(phase);
        }

        function updateTimerDisplay() {
            const totalSecs = Math.max(0, Math.ceil(remainingMs / 1000));
            const mins = Math.floor(totalSecs / 60), secs = totalSecs % 60;
            document.getElementById('timerDisplay').textContent = String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
            const ex = exercises[currentExercise];
            const pct = ex && ex.duration ? Math.max(0, Math.min(100, (1 - remainingMs / (ex.duration * 1000)) * 100)) : 0;
            document.getElementById('timerProgressFill').style.width = pct + '%';
        }

        function tickTimer() {
            const now = Date.now();
            remainingMs = Math.max(0, endAt - now);
            /* Se houve um salto grande entre ticks (ecrã bloqueado / separador
               suspenso), a figura Lottie ficou para trás: reposicioná-la. */
            if (lastTickAt && now - lastTickAt > 1500) {
                PelvicPlayer.syncToElapsed(exercises[currentExercise], elapsedSeconds(exercises[currentExercise]));
            }
            lastTickAt = now;
            updateTimerDisplay(); updateGuide();
            if (remainingMs <= 0) completeExercise();
        }

        function startExercise() {
            if (isTransitioning) return;
            if (isRunning) {
                remainingMs = Math.max(0, endAt - Date.now());
                isRunning = false; clearInterval(timer); timer = null;
                releaseWakeLock();
                PelvicPlayer.pause(animHost);
                updateTimerDisplay(); updateGuide();
                setStartBtn('Continuar');
                document.getElementById('timerDisplay').classList.remove('is-active');
                return;
            }
            isRunning = true;
            endAt = Date.now() + remainingMs;
            lastTickAt = Date.now();
            acquireWakeLock();
            PelvicPlayer.play(animHost);
            setStartBtn('Pausar');
            document.getElementById('timerDisplay').classList.add('is-active');
            timer = setInterval(tickTimer, 200);
            tickTimer();
        }

        function completeExercise() {
            if (isTransitioning) return;
            clearInterval(timer); timer = null; isRunning = false;
            remainingMs = 0;
            releaseWakeLock();
            PelvicPlayer.pause(animHost);
            PelvicPlayer.setPhase(null);
            setStartBtn('Concluído');
            document.getElementById('timerDisplay').classList.remove('is-active');
            const ex = exercises[currentExercise];
            completedExercises.add(currentExercise);
            const allDone = completedExercises.size >= exercises.length;
            const stats = readStats();
            /* Os minutos somam por exercício concluído. Uma sessão (treino) e o dia
               seguido só contam quando todos os exercícios foram concluídos pelo
               cronómetro, nunca quando foram apenas saltados com os botões. */
            stats.seconds = (stats.seconds || 0) + ex.duration;
            if (allDone && !workoutCounted) {
                workoutCounted = true;
                stats.sessions = (stats.sessions || 0) + 1;
                const today = new Date().toDateString();
                const lastDate = localStorage.getItem('lastExerciseDate');
                if (lastDate !== today) {
                    const yesterday = new Date(); yesterday.setDate(yesterday.getDate() - 1);
                    const validStreak = lastDate && dayDiff(lastDate) === 1 ? (stats.streak || 0) : 0;
                    stats.streak = validStreak + 1;
                    localStorage.setItem('lastExerciseDate', today);
                }
            }
            saveStats(stats);
            loadStats();
            document.getElementById('guidePhase').textContent = 'Concluído';
            document.getElementById('guidePhase').className = 'guide-phase';
            document.getElementById('guideRep').textContent = ex.reps > 1 ? ex.reps + ' repetições' : ex.duration + ' segundos';
            /* Transição automática: bloquear todos os botões até ao próximo
               exercício (ou ao aviso de fim) para não saltar exercícios. */
            isTransitioning = true;
            setControlsLocked(true);
            setTimeout(() => {
                if (allDone) {
                    showDone();
                } else {
                    isTransitioning = false;
                    setControlsLocked(false);
                    nextExercise();
                }
            }, 1000);
        }

        /* O overlay em DOM substitui o alert(), bloqueado no iOS standalone */
        function showDone() {
            const stats = readStats();
            const sessions = stats.sessions || 0;
            const minutes = Math.round((stats.seconds || 0) / 60);
            document.getElementById('doneText').textContent =
                'Completou todos os exercícios deste programa. ' + sessions +
                (sessions === 1 ? ' treino concluído' : ' treinos concluídos') + ' e ' + minutes +
                (minutes === 1 ? ' minuto' : ' minutos') + ' no total.';
            document.getElementById('doneOverlay').hidden = false;
            document.getElementById('doneClose').focus();
        }

        function closeDone() {
            document.getElementById('doneOverlay').hidden = true;
            isTransitioning = false;
            setControlsLocked(false);
            workoutCounted = false;
            completedExercises.clear();
            currentExercise = 0;
            setStartBtn('Iniciar');
            displayExercise();
        }

        function nextExercise() {
            if (isTransitioning) return;
            clearInterval(timer); timer = null; isRunning = false;
            setStartBtn('Iniciar');
            document.getElementById('timerDisplay').classList.remove('is-active');
            currentExercise = (currentExercise + 1) % exercises.length;
            displayExercise();
        }

        function previousExercise() {
            if (isTransitioning) return;
            clearInterval(timer); timer = null; isRunning = false;
            setStartBtn('Iniciar');
            document.getElementById('timerDisplay').classList.remove('is-active');
            currentExercise = currentExercise === 0 ? exercises.length - 1 : currentExercise - 1;
            displayExercise();
        }

        /* Navegação: Pélvicos / Dia-a-dia mostram o treino; Progresso mostra os totais. */
        function pauseIfRunning() {
            if (!isRunning) return;
            remainingMs = Math.max(0, endAt - Date.now());
            isRunning = false; clearInterval(timer); timer = null;
            releaseWakeLock();
            PelvicPlayer.pause(animHost);
            setStartBtn('Continuar');
            document.getElementById('timerDisplay').classList.remove('is-active');
        }
        function setView(view) {
            document.getElementById('treinoView').hidden = view !== 'treino';
            document.getElementById('progressView').hidden = view !== 'progresso';
            document.getElementById('tabPelvic').setAttribute('aria-pressed', String(view === 'treino' && currentProgram === 'pelvico'));
            document.getElementById('tabDaily').setAttribute('aria-pressed', String(view === 'treino' && currentProgram === 'diaadia'));
            document.getElementById('tabProgress').setAttribute('aria-pressed', String(view === 'progresso'));
            if (view === 'progresso') { pauseIfRunning(); loadStats(); }
        }
        function setProgram(name) {
            if (isTransitioning || !PROGRAMS[name]) return;
            setView('treino');
            if (name === currentProgram) {
                document.getElementById('tabPelvic').setAttribute('aria-pressed', String(name === 'pelvico'));
                document.getElementById('tabDaily').setAttribute('aria-pressed', String(name === 'diaadia'));
                return;
            }
            clearInterval(timer); timer = null; isRunning = false;
            releaseWakeLock();
            PelvicPlayer.pause(animHost);
            setStartBtn('Iniciar');
            document.getElementById('timerDisplay').classList.remove('is-active');
            currentProgram = name;
            exercises = PROGRAMS[name];
            currentExercise = 0;
            workoutCounted = false;
            completedExercises.clear();
            document.getElementById('tabPelvic').setAttribute('aria-pressed', String(name === 'pelvico'));
            document.getElementById('tabDaily').setAttribute('aria-pressed', String(name === 'diaadia'));
            document.getElementById('breakReminder').hidden = name !== 'diaadia';
            buildProgress();
            displayExercise();
            window.scrollTo({ top: 0 });
        }
        document.getElementById('tabPelvic').addEventListener('click', () => setProgram('pelvico'));
        document.getElementById('tabDaily').addEventListener('click', () => setProgram('diaadia'));
        document.getElementById('tabProgress').addEventListener('click', () => { if (!isTransitioning) { setView('progresso'); window.scrollTo({ top: 0 }); } });

        document.getElementById('btnStart').addEventListener('click', startExercise);
        document.getElementById('btnNext').addEventListener('click', nextExercise);
        document.getElementById('btnPrevious').addEventListener('click', previousExercise);
        document.getElementById('doneClose').addEventListener('click', closeDone);
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !document.getElementById('doneOverlay').hidden) closeDone(); });
        /* Ao voltar (ex.: ecrã desbloqueado), recalcular já pelo relógio. */
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden && isRunning) { tickTimer(); acquireWakeLock(); }
        });

        /* Etiqueta de data no cabeçalho */
        (function setTodayLabel() {
            const el = document.getElementById('dateLabel');
            if (!el) return;
            const label = new Date().toLocaleDateString('pt-PT', { weekday: 'long', day: 'numeric', month: 'long' });
            el.textContent = label.charAt(0).toUpperCase() + label.slice(1);
        })();

        /* Lembrete de pausa opcional.
           Num site estático não há execução fiável em segundo plano: o temporizador
           vive nesta página e só avisa enquanto ela estiver aberta. As notificações
           do navegador são opcionais e só com permissão do utilizador. */
        const REMINDER_LIMITS = 'Limites deste site: o lembrete só funciona enquanto esta página estiver aberta neste dispositivo. Com a página fechada ou o navegador encerrado, não há aviso. Para isso seria necessária uma app instalada ou um serviço de notificações.';
        let reminderTimer = null;
        function reminderMinutes() {
            const v = parseInt(document.getElementById('reminderMinutes').value, 10);
            return [30, 45, 60].includes(v) ? v : 45;
        }
        function saveReminderPrefs() {
            try {
                localStorage.setItem('breakReminder', JSON.stringify({
                    enabled: document.getElementById('reminderEnabled').checked,
                    minutes: reminderMinutes()
                }));
            } catch (e) { /* armazenamento indisponível: o lembrete continua nesta sessão */ }
        }
        function setReminderStatus(extra, active) {
            const el = document.getElementById('reminderStatus');
            el.textContent = (extra ? extra + ' ' : '') + REMINDER_LIMITS;
            el.classList.toggle('reminder-status', !!active);
        }
        function triggerBreakReminder() {
            const mins = reminderMinutes();
            setReminderStatus('Hora de fazer uma pausa: levante-se, caminhe um pouco e faça alguns movimentos do Dia-a-dia.', true);
            if ('Notification' in window && Notification.permission === 'granted') {
                try { new Notification('Hora de fazer uma pausa', { body: 'Levante-se e movimente-se por alguns minutos (lembrete a cada ' + mins + ' minutos).' }); } catch (e) { /* sem notificações: fica o aviso na página */ }
            }
        }
        function restartBreakReminder() {
            if (reminderTimer) { clearInterval(reminderTimer); reminderTimer = null; }
            saveReminderPrefs();
            if (!document.getElementById('reminderEnabled').checked) {
                setReminderStatus('', false);
                return;
            }
            const mins = reminderMinutes();
            reminderTimer = setInterval(triggerBreakReminder, mins * 60 * 1000);
            setReminderStatus('Lembrete ativo: a cada ' + mins + ' minutos, enquanto esta página estiver aberta.', true);
        }
        function initBreakReminder() {
            let prefs = null;
            try { prefs = JSON.parse(localStorage.getItem('breakReminder') || 'null'); } catch (e) { prefs = null; }
            if (prefs) {
                document.getElementById('reminderEnabled').checked = !!prefs.enabled;
                if ([30, 45, 60].includes(prefs.minutes)) document.getElementById('reminderMinutes').value = String(prefs.minutes);
            }
            document.getElementById('reminderEnabled').addEventListener('change', (e) => {
                if (e.target.checked && 'Notification' in window && Notification.permission === 'default') {
                    Notification.requestPermission().catch(() => { /* permissão recusada: aviso só na página */ });
                }
                restartBreakReminder();
            });
            document.getElementById('reminderMinutes').addEventListener('change', restartBreakReminder);
            if (document.getElementById('reminderEnabled').checked) restartBreakReminder();
            else setReminderStatus('', false);
        }
        initBreakReminder();

        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('sw.js').catch(() => { /* file:// ou contexto sem suporte */ });
            });
        }

        loadStats(); buildProgress(); displayExercise();
