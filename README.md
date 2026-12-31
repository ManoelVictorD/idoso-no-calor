# Idoso No Calor

Simulador completo do vigia IoT de calor para idoso que mora sozinho: temperatura e umidade do quarto, botao de bem-estar, limiar por perfil e escalonamento para a familia quando calor alto e silencio se juntam. Firmware ESP32 incluido, sem hardware para testar.

**Demo:** https://manoelvictord.github.io/idoso-no-calor/
**Repositorio:** https://github.com/ManoelVictorD/idoso-no-calor

## A dor

O INMET emitiu alerta vermelho de calor em 23/12/2026, valido ate 28/12 as 18h, cobrindo mais de 2,2 mil municipios, com temperaturas 5 graus acima da media por mais de cinco dias. Idoso que mora sozinho pode passar mal sem ninguem perceber, porque a sede falha e o quarto esquenta em silencio.

## O que a ferramenta faz

Simulador do ESP32 com temperatura e umidade do quarto, confirmacao de bem-estar em horarios combinados, limiar por perfil e escalonamento em tres niveis para a familia. Firmware do sensor, maquina de estados testada e roteiro de bancada incluidos.

## Numeros do caso, com recorte

- **2,2 mil+**: municipios no alerta vermelho
- **28/12 18h**: fim da vigencia do alerta
- **5 graus**: acima da media por mais de 5 dias

Numero que a fonte nao publica aparece como nao publicado, nunca como zero inventado.

## Como usar

Abra a demo, responda o formulario e leia o veredito item por item, com fonte e data em cada item. Tudo roda no aparelho: sem cadastro, sem senha, sem coleta e sem envio de dado para servidor. Da para salvar a conferencia neste aparelho, exportar e importar em JSON, copiar o resumo e o texto pronto e imprimir.

## Rodar localmente

```bash
npm ci
npm run dev
npm test
npm run build
```

## Fontes e datas

- INMET, alerta vermelho de calor emitido em 23/12/2026 e valido ate 28/12/2026 as 18h, cobrindo mais de 2,2 mil municipios, com temperaturas 5 graus acima da media por mais de cinco dias (conferido em 2026-12-23).
- Idosos, criancas e doentes cronicos sao os mais vulneraveis na onda de calor, conforme divulgacao de dezembro de 2026 sobre o alerta (conferido em 2026-12-23).

Frescor: dados conferidos em 2026-12-31, validos ate 2027-03-31. O gate de frescor falha ao vencer, para a fonte ser reconferida antes de seguir no ar como atual.

## Limites honestos

Simulador e firmware de referencia: nao substitui acompanhamento medico nem servico de emergencia. Em mal-estar real, ligue 192. Limiares sao configuraveis por perfil e devem ser combinados com a familia e o profissional de saude.

## Seguranca

- Sem innerHTML com dado externo, sem eval, CSP restritiva e frame-buster.
- Entrada saneada, importacao com tetos e validacao, armazenamento local validado.
- **Canary token (A49) plantado em 31/12/2026:** URL - https://kvy3dle0cushn3lhd38a1t0aa.canarytokens.com/
- Detalhes em [THREAT-MODEL.md](THREAT-MODEL.md) e [SECURITY.md](SECURITY.md).

## Licenca

MIT. Veja [LICENSE](LICENSE).
