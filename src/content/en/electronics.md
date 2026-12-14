## PanoBoard V6 with Arduino Nano R4

<aside class="content-note"><strong>Test status</strong><br/>The new circuit was successfully tested on a modified PanoBoard V4. PanoBoard V6 is electrically equivalent to that patched V4. The V6 board itself has not yet been tested.</aside>

PanoBoard drives both motors of the panorama head and triggers the camera. The Arduino Nano R4 reads the pan and tilt encoders and controls camera position. A BlueSMiRF Gold Bluetooth module connects the controller to the Android or Windows application.

[Open the PanoBoard V6 KiCad project on GitHub ↗](https://github.com/TomNaiser/PanoBoard/tree/master/Panoboard6KiCAD)

## V6 schematic and PCB layout

The original V4 was designed for the classic Arduino Nano with an ATmega328P. An existing V4 board was modified to work with the Nano R4. **V5 was skipped.** The V6 schematic and PCB layout incorporate the changes directly.

<figure><img data-full-size="/images/articles/hardware/panoboard-v6-schematic.svg" src="/images/articles/hardware/panoboard-v6-schematic.webp" alt="PanoBoard V6 schematic with Arduino Nano R4, L298, Bluetooth module and camera trigger" width="1560" height="1328" loading="lazy" decoding="async"/><figcaption>PanoBoard V6 schematic from KiCad 10. The Nano R4 and camera trigger are on the left, the L298 motor driver on the right. Open the vector drawing to zoom in on component values.</figcaption></figure>

The two AS5048B encoders share an I²C bus. The V6 schematic shows R13 and R14 as 4.7 kΩ pull-ups to 5 V on the data (SDA) and clock (SCL) lines. The two H-bridges in the L298 drive the motors. Optocouplers electrically isolate the camera’s focus and shutter signals from the controller.

<div class="article-photo-pair">
<figure><img data-full-size="/images/articles/hardware/panoboard-v6-front.svg" src="/images/articles/hardware/panoboard-v6-front.webp" alt="Front of PanoBoard V6 with the Nano R4 socket and encoder connectors X3 and X4" width="846" height="963" loading="lazy" decoding="async"/><figcaption>Front copper layer and silkscreen. Connectors X3 and X4 for the encoders sit below the Nano R4 on the left.</figcaption></figure>
<figure><img data-full-size="/images/articles/hardware/panoboard-v6-back.svg" src="/images/articles/hardware/panoboard-v6-back.webp" alt="Rear copper layer of V6 with traces, ground plane and clearance for the Bluetooth module" width="846" height="963" loading="lazy" decoding="async"/><figcaption>View from the back. The gap in the ground plane sits beneath the Bluetooth module.</figcaption></figure>
</div>

## Microcontroller comparison

On the classic Nano, USB and the Bluetooth module share a serial port. The Nano R4 has separate USB and hardware UART interfaces. This allows the controller to send diagnostic data over USB while maintaining the Bluetooth connection to the app.

| Property | Classic Arduino Nano | Arduino Nano R4 |
| --- | --- | --- |
| Microcontroller | ATmega328P, 8 bit | Renesas RA4M1, ARM Cortex-M4, 32 bit |
| Clock | 16 MHz | 48 MHz |
| RAM | 2 KB SRAM | 32 KB SRAM |
| Program memory | 32 KB flash | 256 KB flash |
| Logic level | 5 V | 5 V |
| USB and serial connection | USB UART shares D0/D1 | USB-C and hardware UART are separate |

Arduino provides specifications for the [classic Nano](https://docs.arduino.cc/hardware/nano/) and the [Nano R4](https://docs.arduino.cc/hardware/nano-r4/). The [software documentation](../software/#tested-reference-and-useful-guides) lists the firmware, app versions and motor profile used in testing.

## Earlier boards with the classic Arduino Nano

The first controller used separate wiring between an Arduino Mega, motor shield, voltage converters, Bluetooth module and camera trigger circuits. PanoBoard brought the connectors and driver circuits together on one board. The following illustrations show the hardware before the Nano R4 conversion.

<div class="article-photo-pair">
<figure><img src="/images/articles/hardware/12.webp" alt="PanoBoard V4 schematic from April 2019" loading="lazy"/><figcaption>Original V4 schematic for the classic Arduino Nano, April 2019.</figcaption></figure>
<figure><img src="/images/articles/hardware/13.webp" alt="PanoBoard V4 PCB layout" loading="lazy"/><figcaption>V4 layout before the Nano R4 conversion.</figcaption></figure>
</div>

<figure><img src="/images/articles/hardware/14.webp" alt="PanoBoard V3 in its enclosure" loading="lazy"/><figcaption>V3 with Nano, BlueSMiRF Gold and a 12 V to 7.5 V converter.</figcaption></figure>

The [PanoBoard repository](https://github.com/TomNaiser/PanoBoard) contains additional project documentation.
