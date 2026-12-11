/** Palco fixo do Design System: todos os valores de layout estão nesta escala. */
export const STAGE_WIDTH = 1080;
export const STAGE_HEIGHT = 1920;

/** Fator que encaixa o palco inteiro na janela, mantendo a proporção. */
export function calcularEscala(largura, altura) {
  if (!(largura > 0) || !(altura > 0)) return 1;
  return Math.min(largura / STAGE_WIDTH, altura / STAGE_HEIGHT);
}
