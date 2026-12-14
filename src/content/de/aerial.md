## Ein Winterpanorama aus der Luft

Das Panorama entstand im **Winter 2010** mit einer **GoPro HD Hero** an einem selbst gebauten Hexakopter. Neben 1080p-Video unterstützte die Kamera Intervallaufnahmen mit fünf Megapixeln im Abstand von zwei Sekunden. Für das Stitching in PTGui wurden die Bildränder der rund 170° umfassenden Aufnahmen beschnitten.

<figure><img src="/images/articles/aerial/00.webp" alt="Weite verschneite Landschaft aus der Perspektive einer Drohne" loading="lazy"/><figcaption>Winterpanorama von 2010 mit GoPro HD Hero, aus Einzelbildern in PTGui zusammengesetzt.</figcaption></figure>

## Konstruktion des Hexakopters

Grundlage des Aufbaus ist der [MikroKopter-HexaKopter](https://wiki.mikrokopter.de/HexaKopter). Das Projektwiki dokumentiert die mechanischen und elektronischen Komponenten.

<figure><img src="/images/articles/aerial/01.webp" alt="Selbst gebauter Hexakopter mit sechs Propellern am Himmel" loading="lazy"/><figcaption>Mein selbst gebauter MikroKopter-Hexakopter im Flug, 2010.</figcaption></figure>

Die Kamera hing unter dem Rahmen. Motorvibrationen konnten die Bilder wellenförmig verformen. Deshalb brauchte die Befestigung eine Dämpfung.

## Vibrationen und der Jello-Effekt

Die GoPro liest das Bild zeilenweise aus. Ändert sich die Kameralage durch Schwingungen während dieses Vorgangs, entstehen wellenförmige Verzerrungen – der sogenannte **Jello-Effekt**. Ich entkoppelte die Kamera mit einem weichen, zäh dämpfenden Schwamm vom Rahmen. Klebeband begrenzte dabei das Pendeln. Gut ausgewuchtete Propeller verringern die Vibrationen schon am Antrieb.

<figure><img src="/images/articles/aerial/02.webp" alt="GoPro unter dem Kopterrahmen mit weicher Schaumstoffentkopplung" loading="lazy"/><figcaption>Die Kamera unter dem Rahmen: weiche Entkopplung gegen Motorvibrationen.</figcaption></figure>
<div class="article-photo-pair"><figure><img src="/images/articles/aerial/03.webp" alt="Detail der GoPro-Befestigung mit dämpfendem Schwamm und Klebeband" loading="lazy"/><figcaption>Dämpfung und Befestigung der GoPro.</figcaption></figure><figure><img src="/images/articles/aerial/04.webp" alt="Kamerabefestigung am Hexakopter aus einer weiteren Blickrichtung" loading="lazy"/><figcaption>Weitere Ansicht des Kameraaufbaus.</figcaption></figure></div>

Bei wenig Licht waren die Verformungen im Versuch schwächer ausgeprägt. Neutraldichtefilter ermöglichen längere Belichtungszeiten und können so die sichtbaren Auswirkungen hochfrequenter Vibrationen reduzieren. Die zeilenweise Sensorauslesung bleibt dabei unverändert. Zugleich nimmt die Bewegungsunschärfe zu. Ein systematischer Filtervergleich fand nicht statt.

## Schwingungsdämpfung

Die wirksamsten Maßnahmen am Hexakopter waren die Reduktion der Antriebsschwingungen und die mechanische Entkopplung der Kamera. Beim [Panoramakopf](../../projekte/mechanik/) bestimmen Kamerabalance und Einschwingzeit die Bildschärfe nach einer Bewegung.
