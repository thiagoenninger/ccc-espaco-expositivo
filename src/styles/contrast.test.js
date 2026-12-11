import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

function luminancia(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const contraste = (a, b) => {
  const [claro, escuro] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return (claro + 0.05) / (escuro + 0.05);
};

const css = readFileSync(join(import.meta.dirname, "tokens.css"), "utf8");
const cor = (nome) =>
  css.match(new RegExp(`${nome}:\\s*(#[0-9a-f]{6})`, "i"))[1];
const fundo = cor("--ink-950");

describe("contraste sobre --surface-base (ink-950)", () => {
  it("texto primário e secundário passam de 10:1", () => {
    expect(contraste(cor("--paper-100"), fundo)).toBeGreaterThan(10);
    expect(contraste(cor("--stone-200"), fundo)).toBeGreaterThan(10);
  });
  it("texto terciário e rótulos (stone-500) passam de 4,5:1", () => {
    expect(contraste(cor("--stone-300"), fundo)).toBeGreaterThan(4.5);
    expect(contraste(cor("--stone-500"), fundo)).toBeGreaterThan(4.5);
  });
  it("terracota (fallback sRGB) passa de 4,5:1", () => {
    expect(contraste(cor("--terracotta-400"), fundo)).toBeGreaterThan(4.5);
  });
});
