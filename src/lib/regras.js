
// regras.js - maquina de estados do vigia Idoso No Calor.
import { REGRAS } from './dados.js';
function dataValida(iso) {
  if (typeof iso !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
  const d = new Date(`${iso}T12:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === iso;
}
function diasEntre(deISO, ateISO) {
  return Math.round((Date.parse(`${ateISO}T12:00:00Z`) - Date.parse(`${deISO}T12:00:00Z`)) / 86400000);
}
function somarDias(iso, dias) {
  const d = new Date(`${iso}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + dias);
  return d.toISOString().slice(0, 10);
}
export function formatarData(iso) {
  if (!dataValida(iso)) return 'data nao informada';
  const [a, m, d] = iso.split('-'); return `${d}/${m}/${a}`;
}
export function indiceCalor(temperatura, umidade) {
  return Math.round((temperatura + Math.max(0, umidade - 40) * 0.08) * 10) / 10;
}
export function validarEntrada(e) {
  if (!e || typeof e !== 'object') return ['Preencha a simulacao.'];
  const erros = [];
  const t = Number(e.temperatura); const u = Number(e.umidade); const s = Number(e.silencioHoras);
  if (!Number.isFinite(t) || t < -10 || t > 60) erros.push('Temperatura fora da faixa do sensor.');
  if (!Number.isFinite(u) || u < 0 || u > 100) erros.push('Umidade de 0 a 100.');
  if (!Number.isFinite(s) || s < 0 || s > 168) erros.push('Silencio de 0 a 168 horas.');
  if (!['fragil', 'autonomo'].includes(e.perfil)) erros.push('Informe o perfil.');
  if (!['sim', 'nao'].includes(e.ventilacao)) erros.push('Informe a ventilacao.');
  return erros;
}
export function avaliar(entrada, hojeISO = '2026-12-27') {
  const erros = validarEntrada(entrada);
  if (erros.length) return { ok: false, erros };
  const t = Number(entrada.temperatura); const u = Number(entrada.umidade); const s = Number(entrada.silencioHoras);
  const indice = indiceCalor(t, u);
  const limiar = entrada.perfil === 'fragil' ? 30 : 32;
  const silencioLimiar = entrada.perfil === 'fragil' ? 4 : 8;
  let nivel = 0;
  if (indice >= limiar) nivel += 1;
  if (indice >= limiar + 3) nivel += 1;
  if (s >= silencioLimiar) nivel += 1;
  if (entrada.ventilacao === 'nao' && indice >= limiar) nivel += 1;
  nivel = Math.min(3, nivel);
  const rotulos = ['Quarto seguro, rotina normal', 'Atencao: hidratar e ventilar', 'Alerta para a familia agora', 'Emergencia: contato imediato e 192 se houver mal-estar'];
  const sinais = [
    { nivel: indice >= limiar + 3 ? 'grave' : indice >= limiar ? 'atencao' : 'ok',
      titulo: `Indice de calor do quarto: ${indice} graus`,
      detalhe: `Limiar do perfil ${entrada.perfil}: ${limiar} graus. Umidade alta piora a sensacao e a desidratacao.`,
      fonte: REGRAS.alerta.fonte, dataFonte: REGRAS.alerta.dataFonte },
    { nivel: s >= silencioLimiar ? 'grave' : 'ok',
      titulo: `${s} hora(s) sem confirmar bem-estar`,
      detalhe: `Silencio acima de ${silencioLimiar} hora(s) neste perfil escalona para a familia, mesmo sem alarme do sensor.`,
      fonte: REGRAS.vulneravel.fonte, dataFonte: REGRAS.vulneravel.dataFonte },
    { nivel: entrada.ventilacao === 'sim' ? 'ok' : 'atencao',
      titulo: entrada.ventilacao === 'sim' ? 'Quarto ventilado' : 'Quarto fechado e quente',
      detalhe: 'Ventilacao, sombra e agua por perto reduzem o risco enquanto a familia nao chega.',
      fonte: REGRAS.alerta.fonte, dataFonte: REGRAS.alerta.dataFonte },
  ];
  return {
    ok: true, veredito: `nivel-${nivel}`, rotulo: rotulos[nivel],
    tituloResumo: 'IDOSO NO CALOR - simulacao do vigia',
    resumo: `Nivel ${nivel} de 3: indice de ${indice} graus, ${s} hora(s) de silencio, perfil ${entrada.perfil}.`,
    metricas: [
      { rotulo: 'Nivel de escalonamento', valor: `${nivel} de 3` },
      { rotulo: 'Indice de calor', valor: `${indice} graus` },
      { rotulo: 'Silencio', valor: `${s} hora(s)` },
      { rotulo: 'Limiar do perfil', valor: `${limiar} graus` },
    ],
    sinais,
    listaConferencia: [
      'Agua visivel e ao alcance, copo cheio a cada confirmacao.',
      'Botao de bem-estar em horario combinado, manha e tarde.',
      'Familia com telefone atualizado no escalonamento.',
      'Vizinho ou porteiro como contato presencial de reserva.',
    ],
    textoPronto: `Vigia de calor nivel ${nivel} de 3: quarto a ${indice} graus de indice, ${s} hora(s) sem confirmacao. ${rotulos[nivel]}.`,
    roteiro: [
      'Nivel 1: lembrar agua, sombra e ventilacao.',
      'Nivel 2: familia liga e confirma bem-estar por voz.',
      'Nivel 3: contato presencial imediato; mal-estar, ligue 192.',
      'Depois do alerta, revisar limiar e horarios com a familia.',
    ],
    alertas: [
      'Simulador nao substitui acompanhamento medico nem emergencia.',
      'Sensor mede o quarto, nao a pessoa: silencio tambem e sinal.',
      'Alerta vermelho do caso valia ate 28/12/2026 as 18h em mais de 2,2 mil municipios.',
    ],
  };
}
