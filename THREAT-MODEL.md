# Modelo de ameacas - Idoso No Calor

## Superficie

Aplicacao estatica local (PWA) publicada no GitHub Pages. Nenhum dado do usuario sai do aparelho, nenhum servidor recebe formulario, nenhuma credencial e pedida. O simulador nao coleta dado de saude; o firmware fala so na rede local configurada e sem nuvem obrigatoria.

## Ameacas consideradas

| Ameaca | Prevencao | Deteccao | Teste |
|---|---|---|---|
| XSS por texto colado ou importado | Renderizacao so com textContent, sem innerHTML com dado externo, CSP restritiva | Semgrep e CodeQL no CI | Testes de UI com marcacao hostil |
| Importacao malformada ou gigante | Tetos de tamanho, validacao de forma e de opcoes fechadas | Fuzz com seed fixo | Fuzz e testes de importacao |
| Link forjado mudando veredito | URL aceita so exemplo=1, nenhuma regra vem da URL | Teste estatico | Testes de parametros |
| Framing e clickjacking | Frame-buster em JS, registrado aqui porque Pages nao permite header | Gate visual | Teste estatico |
| Regra vencida exibida como atual | Frescor com validade e gate que falha ao vencer | Workflow diario de frescor | Teste de frescor |
| Vazamento por armazenamento local | So a conferencia salva pela pessoa, exportacao explicita | Revisao de codigo | Testes de store |
| Dependencia comprometida | Lockfile, auditoria, Dependabot, SBOM, actions pinadas por SHA | CI de seguranca | Workflows do repositorio |
| Copia nao autorizada do repositorio | Canary token A49 plantado, nunca acessado pela equipe | Alerta do canario | Workflow canary-trava |

- **Canary token (A49) plantado em 31/12/2026:** URL - https://kvy3dle0cushn3lhd38a1t0aa.canarytokens.com/

## Fora de escopo declarado

Simulador e firmware de referencia: nao substitui acompanhamento medico nem servico de emergencia. Em mal-estar real, ligue 192. Limiares sao configuraveis por perfil e devem ser combinados com a familia e o profissional de saude.

## Catálogo de ameaças A57 a A64 e matriz A65 (correção de 31/12/2026)

Superfície conferida neste produto: simulador web, firmware ESP32 em firmware/idoso-no-calor.ino e botão de bem-estar. A dor que ele
resolve é idoso que mora sozinho em quarto quente e em silêncio, sem escalonamento para a família; ameaça que não toca essa superfície entra como
N/A por superfície inexistente, nunca por improbabilidade.

| Item | Leitura neste repo | Prevenção e prova |
|---|---|---|
| A57 cobertura por catálogo | entrada hostil, segredo, dependência, CI, dado com fonte e frescor, interface | matriz viva neste arquivo e em docs/MATRIZ-TESTES.md quando presente; lacuna nomeada reprova a entrega |
| A58 ASVS por risco | sem conta, sem sessão e sem dado pessoal persistido no servidor | validação de entrada no núcleo `src/lib/regras.js`, erro legível sem eco de dado hostil, CSP fechada na vitrine |
| A59 LLM e agente | sem modelo, sem prompt e sem ferramenta de agente neste produto | N/A por superfície inexistente; texto vindo de fora é dado, nunca instrução executável |
| A60 KEV e inventário | dependências e actions fixadas por SHA | Dependabot, auditoria de dependências e alertas conferidos na auditoria recorrente |
| A61 SLSA e proveniência | release com SBOM quando o workflow de release roda | SBOM no CI e actions por SHA com actions.lock onde presente |
| A62 superfícies | simulador web, firmware ESP32 em firmware/idoso-no-calor.ino e botão de bem-estar | trilha própria por superfície nos testes e no gate visual ou de contrato |
| A63 humano | cópia do repo, link falso e uso fora do recorte declarado | canário A49 plantado sem acesso, fonte e validade declaradas, recorte no README |
| A64 resposta exercitada | falha de Pages, dado vencido e regressão de regra | runbook de operação em docs/RUNBOOK.md, drill de rollback e frescor que reprova ao vencer |

Matriz de testes A65: unidade e tabela de decisão no núcleo
`src/lib/regras.js` rodadas por `npm test`, fuzz de entrada hostil,
mutação dirigida dos vereditos, cobertura com limiar onde a stack mede,
lint e tipos, contrato de dados e de demo quando há API ou dado
versionado, gate visual com axe, console silencioso e regressão quando
há interface, segredos em histórico, SAST, SBOM e drill de rollback no
CI. Camada sem superfície neste produto fica N/A nomeada na matriz do
repo, com o motivo escrito, e nunca é pulada em silêncio.
