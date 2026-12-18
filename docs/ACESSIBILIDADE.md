# Acessibilidade — checklist

Meta: **WCAG 2.1 AA**. Automático com axe no CI (`tests/e2e`), manual com esta lista a cada fase.

## Automático

- [x] axe sem violações em `/`, `/entrar`, `/cadastrar`, `/recuperar-senha`, `/termos`, `/privacidade`
- [x] Rodado em viewport de celular e de desktop

## Manual (por tela)

- [x] Navegação completa por teclado, ordem de foco lógica
- [x] Foco visível no estilo cartoon (contorno `--accent` de 3 px)
- [x] Campos com `<label>` ligado, dicas em `aria-describedby`, erros com `role="alert"` e `aria-invalid`
- [x] Botão de mostrar senha com `aria-label` e `aria-pressed`
- [x] Medidor de força de senha com texto para leitor de tela (não só cor)
- [x] Alertas com ícone + texto (nada transmitido só por cor)
- [x] `prefers-reduced-motion` desliga animações
- [x] `prefers-color-scheme` respeitado
- [x] Alvos de toque ≥ 44 px
- [ ] Zoom de 200% sem quebra (conferir a cada nova tela)
- [ ] Leitor de tela real (NVDA/TalkBack/VoiceOver) nas telas da Fase 3
