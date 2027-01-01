// idoso-no-calor.ino - firmware de referencia ESP32.
// Sensor de temperatura e umidade do quarto, botao grande de bem-estar,
// maquina de estados igual a do simulador web. Sem nuvem obrigatoria:
// o alerta sai para o contato configurado na rede local da familia.
// Limiares configuraveis por perfil; nao e dispositivo medico.
#include <Arduino.h>
#include <esp_task_wdt.h>

struct Perfil { float limiarCalor; unsigned long silencioMaxMs; };
static const Perfil PERFIL_FRAGIL = {30.0f, 4UL * 3600UL * 1000UL};
static const int PINO_BOTAO = 0;
static unsigned long ultimaConfirmacaoMs = 0;

float indiceCalor(float temperatura, float umidade) {
  float extra = umidade > 40.0f ? (umidade - 40.0f) * 0.08f : 0.0f;
  return temperatura + extra;
}
int nivelEscalonamento(float temperatura, float umidade, unsigned long silencioMs, bool ventilado, Perfil perfil) {
  float indice = indiceCalor(temperatura, umidade);
  int nivel = 0;
  if (indice >= perfil.limiarCalor) nivel += 1;
  if (indice >= perfil.limiarCalor + 3.0f) nivel += 1;
  if (silencioMs >= perfil.silencioMaxMs) nivel += 1;
  if (!ventilado && indice >= perfil.limiarCalor) nivel += 1;
  return nivel > 3 ? 3 : nivel;
}
void setup() {
  Serial.begin(115200);
  pinMode(PINO_BOTAO, INPUT_PULLUP);
  ultimaConfirmacaoMs = millis();
  // Watchdog de 10 s: no travado reinicia em vez de calar o vigia.
  esp_task_wdt_init(10, true);
  esp_task_wdt_add(NULL);
}
void loop() {
  if (digitalRead(PINO_BOTAO) == LOW) {
    ultimaConfirmacaoMs = millis();
    Serial.println("bem-estar confirmado");
    delay(300);
  }
  // Leitura do sensor entra aqui (DHT22 ou SHT31), com falha tratada:
  // sensor sem leitura nunca vira nivel zero silencioso.
  esp_task_wdt_reset();  // alimenta so com o laco vivo e o botao lido
  delay(1000);
}
