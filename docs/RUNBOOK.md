# Runbook de operação: Idoso no Calor

Vigia de calor para idoso que mora sozinho: temperatura e umidade do
quarto, botão de bem-estar e escalonamento para a família quando calor
alto e silêncio se juntam. Não é dispositivo médico e o runbook não
substitui cuidado humano.

## Subida e prova antes de confiar
Simulador pelo Pages; firmware em `firmware/idoso-no-calor.ino` no
ESP32 com botão no GPIO 0. Antes de deixar rodando: `npm test`, gate
visual e prova física do botão, que registra bem-estar confirmado no
serial. Perfil de limiar conferido com a família: limiar de calor e
silêncio máximo do perfil frágil são decisão de cuidado, não padrão
de fábrica intocável.

## Saúde e escalonamento
Uptime horário na vitrine. No quarto, saúde é leitura de sensor
chegando e botão respondendo; sensor sem leitura nunca vira nível
zero silencioso, vira falha nomeada. Escalonamento sobe por calor,
calor extremo, silêncio além do perfil e quarto sem ventilação, até o
nível máximo de 3. Watchdog de 10 segundos reinicia o nó travado; se
reiniciar em série, troque fonte e cabo antes de culpar a regra.

## Diagnóstico
Alerta demais: limiar baixo para o quarto real ou sensor no sol;
meça com termômetro comum ao lado antes de ajustar
`src/lib/regras.js`. Silêncio que não escalona: confira a última
confirmação e o relógio do aparelho. Família não recebeu: rede local
é o caminho declarado, sem nuvem obrigatória; teste o contato
configurado com um escalonamento simulado no simulador web.

## Rollback
Versão ruim do simulador: reverta e republique. Firmware ruim:
regrave o anterior e prove botão e leitura antes de sair da casa.
Rollback nunca deixa o idoso sem vigia: enquanto o aparelho não prova
que voltou, o escalonamento humano combinado fica de plantão.

## Escalação e contatos
Ordem de escalação é a família definida fora do repositório, com
telefone e chave combinados pessoalmente. Incidente de segurança pelo
relato privado; queda da vitrine pela issue de uptime. Qualquer
suspeita de mal-estar real é emergência de saúde primeiro, operação
de software depois.
