
import { describe, it, expect } from 'vitest';
import { avaliar, indiceCalor, validarEntrada } from '../src/lib/regras.js';
import { EXEMPLO } from '../src/lib/dados.js';
import { normalizarEntrada } from '../src/lib/validators.js';
describe('idoso', () => {
  it('exemplo escalona para emergencia', () => {
    const r = avaliar(EXEMPLO, '2026-12-27');
    expect(r.ok).toBe(true); expect(r.veredito).toBe('nivel-3');
  });
  it('quarto fresco e confirmacao recente ficam no nivel zero', () => {
    const r = avaliar({ temperatura: '24', umidade: '50', silencioHoras: '1', perfil: 'autonomo', ventilacao: 'sim' });
    expect(r.veredito).toBe('nivel-0');
  });
  it('indice sobe com umidade', () => {
    expect(indiceCalor(30, 90)).toBeGreaterThan(indiceCalor(30, 40));
  });
  it('validacao de faixa do sensor', () => {
    expect(validarEntrada({ ...EXEMPLO, temperatura: '99' }).length).toBeGreaterThan(0);
    expect(avaliar(null).ok).toBe(false);
    expect(normalizarEntrada(EXEMPLO)).toEqual(EXEMPLO);
  });
});
