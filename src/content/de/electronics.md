## PanoBoard V6 mit Arduino Nano R4

<aside class="content-note"><strong>Stand der Erprobung</strong><br/>Die neue Schaltung wurde auf einem umgerüsteten PanoBoard V4 erfolgreich getestet. PanoBoard V6 ist schaltungstechnisch mit dieser gepatchten V4 gleichwertig. Der Praxistest der V6-Platine steht noch aus.</aside>

Das PanoBoard steuert die beiden Motoren des Panoramakopfs und löst die Kamera aus. Der Arduino Nano R4 liest die Winkelgeber für die Schwenk- und Neigeachse aus und regelt die Position der Kamera. Die Verbindung zur Android- oder Windows-Anwendung übernimmt das Bluetooth-Modul BlueSMiRF Gold.

[PanoBoard V6 – KiCad-Projekt auf GitHub öffnen ↗](https://github.com/TomNaiser/PanoBoard/tree/master/Panoboard6KiCAD)

## Schaltplan und Layout der V6

Die ursprüngliche V4 war für den klassischen Arduino Nano mit ATmega328P ausgelegt. Für den Umstieg auf den Nano R4 wurde eine vorhandene V4 nachträglich angepasst. **V5 wurde übersprungen.** Bei der V6 sind die Änderungen direkt in Schaltplan und Platinenlayout eingearbeitet.

<figure><img data-full-size="/images/articles/hardware/panoboard-v6-schematic.svg" src="/images/articles/hardware/panoboard-v6-schematic.webp" alt="Schaltplan des PanoBoard V6 mit Arduino Nano R4, L298, Bluetooth-Modul und Kameraauslösung" width="1560" height="1328" loading="lazy" decoding="async"/><figcaption>PanoBoard V6 in KiCad 10. Links sind der Nano R4 und die Kameraauslösung zu sehen, rechts der Motortreiber L298. Die Vektorgrafik lässt sich zum Lesen der Bauteilwerte vergrößern.</figcaption></figure>

Die beiden AS5048B-Winkelgeber teilen sich den I²C-Bus. Im V6-Schaltplan sind für die Datenleitung SDA und die Taktleitung SCL die Pull-up-Widerstände R13 und R14 mit jeweils 4,7 kΩ an 5 V vorgesehen. Die beiden H-Brücken des L298 treiben die Motoren an. Optokoppler trennen die Fokus- und Auslösesignale der Kamera elektrisch von der Steuerung.

<div class="article-photo-pair">
<figure><img data-full-size="/images/articles/hardware/panoboard-v6-front.svg" src="/images/articles/hardware/panoboard-v6-front.webp" alt="PanoBoard V6 von vorn mit Nano-R4-Steckplatz und den Encoderanschlüssen X3 und X4" width="846" height="963" loading="lazy" decoding="async"/><figcaption>Vorderseite mit Kupferlage und Bestückungsdruck. Links unterhalb des Nano R4 liegen die Anschlüsse X3 und X4 für die Winkelgeber.</figcaption></figure>
<figure><img data-full-size="/images/articles/hardware/panoboard-v6-back.svg" src="/images/articles/hardware/panoboard-v6-back.webp" alt="Rückseite der V6 mit Leiterbahnen, Massefläche und Aussparung am Bluetooth-Modul" width="846" height="963" loading="lazy" decoding="async"/><figcaption>Blick auf die Rückseite. Die Aussparung in der Massefläche liegt unter dem Bluetooth-Modul.</figcaption></figure>
</div>

## Vergleich der Mikrocontroller

Beim klassischen Nano teilen sich die USB-Verbindung und das Bluetooth-Modul die serielle Schnittstelle. Beim Nano R4 sind USB und Hardware-UART getrennt. Damit lässt sich die Kommunikation mit der App über Bluetooth aufrechterhalten, während über USB Diagnosedaten ausgelesen werden.

| Eigenschaft | Klassischer Arduino Nano | Arduino Nano R4 |
| --- | --- | --- |
| Mikrocontroller | ATmega328P, 8 Bit | Renesas RA4M1, ARM Cortex-M4, 32 Bit |
| Takt | 16 MHz | 48 MHz |
| Arbeitsspeicher | 2 KB SRAM | 32 KB SRAM |
| Programmspeicher | 32 KB Flash | 256 KB Flash |
| Logikpegel | 5 V | 5 V |
| USB und serielle Verbindung | USB-UART und serielle Schnittstelle teilen sich die Pins D0/D1 | USB-C und Hardware-UART sind getrennt |

Die technischen Daten stammen aus den Arduino-Unterlagen zum [klassischen Nano](https://docs.arduino.cc/hardware/nano/) und zum [Nano R4](https://docs.arduino.cc/hardware/nano-r4/). Die [Softwaredokumentation](../software/#geprüfter-stand-und-passende-anleitungen) nennt die getesteten Firmware- und App-Versionen sowie das verwendete Motorprofil.

## Frühere Platinen mit klassischem Arduino Nano

Beim ersten Aufbau waren Arduino Mega, Motor-Shield, Spannungswandler, Bluetooth-Modul und Kameraauslösung einzeln verdrahtet. Das PanoBoard fasste die Anschlüsse und Treiberschaltungen auf einer gemeinsamen Platine zusammen. Die folgenden Abbildungen zeigen den Stand vor der Umrüstung auf den Nano R4.

<div class="article-photo-pair">
<figure><img src="/images/articles/hardware/12.webp" alt="PanoBoard V4 Schaltplan vom April 2019" loading="lazy"/><figcaption>Ursprünglicher Schaltplan der V4 für den klassischen Arduino Nano, April 2019.</figcaption></figure>
<figure><img src="/images/articles/hardware/13.webp" alt="Leiterplattenlayout des PanoBoard V4" loading="lazy"/><figcaption>Platinenlayout der V4 vor der Umrüstung auf den Nano R4.</figcaption></figure>
</div>

<figure><img src="/images/articles/hardware/14.webp" alt="PanoBoard V3 im Controllergehäuse mit Bluetooth-Modul und Spannungswandler" loading="lazy"/><figcaption>Ältere Version V3 im Gehäuse mit Nano, BlueSMiRF Gold und einem Wandler von 12 V auf 7,5 V.</figcaption></figure>

Weitere Projektunterlagen finden sich im [PanoBoard-Repository](https://github.com/TomNaiser/PanoBoard).
