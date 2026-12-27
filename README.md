# exercicios-pelvicos
App de exercícios físicos com dois programas independentes:

- **Pélvico** — oito exercícios guiados com animação, temporizador e fases.
- **Dia-a-dia** — oito movimentos sem aparelhos de ginásio (cadeira/parede apenas
  como apoio quando indicado), cada um com instruções curtas, erro comum e
  quando parar. Inclui um lembrete de pausa opcional para quem trabalha muito
  tempo sentado; num site estático, o lembrete só funciona enquanto a página
  estiver aberta.

Todos os exercícios indicam respirar sem prender o ar e parar em caso de dor no
peito, tonturas ou falta de ar. A app é apenas informativa e não é um tratamento
(incluindo para a hipertensão).

## Estrutura

- `index.html` — marcação
- `styles.css` — estilos
- `app.js` — lógica da app (programas, cronómetro por hora real, progresso)
- `animations/` — reprodutor Lottie e dados das animações

Uma sessão é um treino completo (todos os exercícios de um programa). O
progresso guardado no dispositivo é preservado entre versões.

## Créditos das animações

As animações Lottie (LottieFiles — Lottie Simple License; Flatreps — CC BY 4.0;
pictogramas originais do projeto) e o reprodutor lottie-web estão creditados em
[CREDITOS.md](CREDITOS.md).
