# Firmware ESP32 - Idoso No Calor

Referencia para ESP32 com sensor de temperatura e umidade (DHT22 ou SHT31) e botao grande de bem-estar. A maquina de estados e a mesma do simulador web, com limiar por perfil e escalonamento em tres niveis.

## Bancada

1. Grave o sketch, abra o monitor serial e confirme o boot.
2. Aperte o botao: o serial registra a confirmacao e zera o silencio.
3. Aqueca o sensor com a mao e confira a subida do indice.
4. Desligue o sensor: falha de leitura nao pode virar nivel zero silencioso.
5. Sem bancada fisica, o simulador web cobre a maquina de estados; HIL fica registrado como nao executado, nunca como aprovado.

Nao e dispositivo medico. Em mal-estar real, ligue 192.
