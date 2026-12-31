# Especialistas - Idoso No Calor

| Area | Veredito | Evidencia |
|---|---|---|
| Produto e requisitos | PASSA | docs/PRODUTO.md |
| Arquitetura | PASSA | docs/architecture.md |
| UX e design | PASSA | docs/DESIGN.md |
| Seguranca e privacidade | PASSA | THREAT-MODEL.md, PRIVACY.md |
| Testes e qualidade | PASSA | docs/MATRIZ-TESTES.md |
| Dados | PASSA | Fonte, data e frescor por regra |
| Operacao | PASSA | docs/RUNBOOK.md, docs/SLO.md |

## Arsenal aplicado (referencia, decisao, evidencia)

Arsenal de 851 referencias, incluindo a varredura de 31/12/2026 e a fila A108. Referencia pertinente sem aplicacao reprova.

| Referencia estudada | Decisao sustentada | Evidencia no produto |
|---|---|---|
| nanopb/nanopb (A108, 31/12) | firmware enxuto com maquina de estados explicita | firmware/idoso-no-calor.ino |
| home-assistant (arsenal, IoT local) | automacao local e privacidade primeiro, sem nuvem obrigatoria | firmware e simulador web do mesmo nucleo |
| prometheus/prometheus (arsenal, observabilidade) | serie e limiar como sinal, nao como numero solto | indice de calor e silencio em src/lib/regras.js |
