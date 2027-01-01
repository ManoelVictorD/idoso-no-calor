import { describe, expect, it } from 'vitest';
import { avaliar, indiceCalor } from '../src/lib/regras.js';
import { EXEMPLO } from '../src/lib/dados.js';

// Metamorfico: mais silencio, mesmo calor, nunca reduz o nivel.
describe('antecipatorios idoso no calor', () => {
  it('metamorfico: silencio maior nao reduz sinais graves', () => {
    let anterior = -1;
    for (const silencioHoras of ['0', '1', '4', '8', '24']) {
      const r = avaliar({ ...EXEMPLO, silencioHoras }, '2026-12-31');
      expect(r.ok).toBe(true);
      const graves = r.sinais.filter((s) => s.nivel === 'grave').length;
      expect(graves).toBeGreaterThanOrEqual(anterior);
      anterior = graves;
    }
  });
  it('golden: indice de calor do exemplo', () => {
    expect(indiceCalor(33, 72)).toBe(35.6);
    expect(indiceCalor(30, 40)).toBe(30);
  });
  it('combinatorial: perfil e ventilacao em todas as combinacoes', () => {
    for (const perfil of ['fragil', 'autonomo']) {
      for (const ventilacao of ['sim', 'nao']) {
        const r = avaliar({ ...EXEMPLO, perfil, ventilacao }, '2026-12-31');
        expect(r.ok).toBe(true);
        expect(r.rotulo.length).toBeGreaterThan(3);
      }
    }
  });
});
