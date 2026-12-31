// dados.js - fatos, fontes e validade de Idoso No Calor.
// Cada regra carrega fonte e data. validoAte e a marca de frescor: o
// teste de frescor falha quando a data passa. Numero que a fonte nao
// publica nao e inventado.
export const FRESCOR = { atualizadoEm: '2026-12-31', validoAte: "2027-03-31" };
export const REGRAS = {
  alerta: { fonte: "INMET, alerta vermelho de calor emitido em 23/12/2026 e valido ate 28/12/2026 as 18h, cobrindo mais de 2,2 mil municipios, com temperaturas 5 graus acima da media por mais de cinco dias", dataFonte: "2026-12-23" },
  vulneravel: { fonte: "Idosos, criancas e doentes cronicos sao os mais vulneraveis na onda de calor, conforme divulgacao de dezembro de 2026 sobre o alerta", dataFonte: "2026-12-23" }
};
export const OPCOES = {
  "perfil": [
    "fragil",
    "autonomo"
  ],
  "ventilacao": [
    "sim",
    "nao"
  ]
};
export const ROTULOS_OPCAO = {
  "perfil": {
    "fragil": "Fragil, doenca cronica ou mobilidade reduzida",
    "autonomo": "Autonomo, sem doenca cronica conhecida"
  },
  "ventilacao": {
    "sim": "Sim, ventilado",
    "nao": "Nao, quarto fechado e quente"
  }
};
export const CAMPOS_TEXTO = ["temperatura", "umidade", "silencioHoras"];
export const EXEMPLO = {
  "temperatura": "33",
  "umidade": "72",
  "silencioHoras": "5",
  "perfil": "fragil",
  "ventilacao": "nao"
};
export const AVISO = "Simulador e firmware de referencia: nao substitui acompanhamento medico nem servico de emergencia. Em mal-estar real, ligue 192. Limiares sao configuraveis por perfil e devem ser combinados com a familia e o profissional de saude.";
