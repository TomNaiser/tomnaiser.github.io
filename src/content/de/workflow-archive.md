## Kameras und Aufnahmezeiten

Die ersten Serien entstanden mit den leichten Bridgekameras **Lumix FZ28 und FZ200**. Ihr großer Zoombereich erleichterte den Transport. Bei gleicher physischer Brennweite erfasst ein Vollformatsensor einen größeren Bildwinkel. Für den gleichen Panoramausschnitt können dadurch weniger Bilder genügen. Die Vollformataufnahmen boten zudem mehr Spielraum bei der Rauschminderung.

### Sony A7R II mit Minolta-Teleobjektiv im Jahr 2023

Mit dem Minolta AF 100–400 mm F4.5–6.7 APO entstanden Aufnahmen bei **400 mm, f/11, 1/400 s und ISO 100–200**. Mit DeepPRIME waren auch Aufnahmen bei ISO 500 brauchbar. Bei diesen Versuchen traten Helligkeitsverläufe auf. Deshalb wurden damals Zeiten kürzer als etwa **1/600 s** vermieden. Der Wert bezieht sich auf diese Aufnahmeserie. Bei Wind kamen auch 1/500 s und kürzere Zeiten zum Einsatz.

Bei kurzen Belichtungszeiten wurde besonders der **elektronische erste Verschlussvorhang (EFCS)** als mögliche Ursache für Helligkeitsverläufe in Betracht gezogen. Im Einzelbild waren sie kaum zu erkennen, im Panorama konnten sie als senkrechte Streifen sichtbar werden. Für einen Vergleich bieten sich Aufnahmen einer gleichmäßig beleuchteten Fläche mit und ohne EFCS an.

Bei einem früheren Aufbau vergingen zwischen zwei RAW-Aufnahmen **2–3 Sekunden**. In dieses Intervall fielen die Bewegung des Kopfes, das Ausschwingen, die Auslösung und das Speichern der Bilddaten.

[Zur heutigen Kamerapraxis mit der A7R V](../#02--kamera-einstellen-und-testbilder-prüfen)

## Objektivtests und RAW-Entwicklung

Bei den Versuchen mit 400 mm waren bei f/8 noch störende Helligkeitsmuster erkennbar. Beim Sigma 100–400 mm blieb die Helligkeit in der Bildmitte nahezu konstant und fiel erst zu den Ecken hin deutlich ab. Selbst bei f/13 blieben dort einige Prozent Helligkeitsverlust.

In der damaligen Versuchsreihe mit **DxO PhotoLab 7** lieferte die Vignettierungskorrektur mit dem Sigma-Objektivprofil bessere Ergebnisse als die Korrektur in PTGui. Gleichzeitig stieg die Überlappung von **25 auf 35 %**. Der Anteil beider Änderungen am Ergebnis lässt sich daraus nicht einzeln bestimmen. Im heutigen Ablauf übernimmt PTGui Pro die Vignettierungskorrektur vollständig.

In einer anderen Versuchsreihe verursachte die lokale Kontrastanhebung Helligkeitsverläufe im Himmel. Rund 40 % Überlappung und ein Beschnitt der Bildränder reduzierten die wiederkehrenden Muster nur teilweise.

### Kalibrierung mit Himmelsaufnahmen

Für die Kalibrierung kann eine Serie strukturloser Himmelsbilder mit **denselben Einstellungen und demselben Fokus** verwendet werden. Aus ihrem Mittelwert lässt sich ein zweidimensionales Helligkeitsprofil ableiten und auf die 16-Bit-TIFF-Serie anwenden. Das Skript [**VignettingCorrection.py**](https://github.com/TomNaiser/Gigapixel-Tools/blob/main/VignettingCorrection.py) unterstützt das. Der Ansatz funktionierte in manchen Fällen gut, in anderen nicht. Eine ungeeignete Blende bei der Aufnahme lässt sich damit nicht zuverlässig nachträglich ausgleichen.

Bei der Entwicklung in [Capture One](https://www.captureone.com/) blieben damals sowohl die Vignettierungskorrektur als auch die übrigen Objektivkorrekturen ausgeschaltet. Die Korrektur der chromatischen Aberration bewirkte im damaligen Aufbau kaum eine sichtbare Änderung. Weitere Alternativen sind Adobe Lightroom, Camera Raw, [darktable](https://www.darktable.org/) und [RawTherapee](https://rawtherapee.com/). Die Ergebnisse hängen von Kamera, Objektiv und verfügbaren Profilen ab.

[Zur aktuellen RAW-Entwicklung in PhotoLab 9](../#04--raw-dateien-entwickeln)

## Ausrichtung in PTGui Pro 12

Für die Horizontkorrektur kamen meist **vier bis acht vertikale Kontrollpunkte** oder die Funktion „Straighten“ zum Einsatz. Erst nach der geometrischen Ausrichtung ließ sich die Helligkeit zuverlässig abgleichen.

In den Exposure-/HDR-Einstellungen wurden Exposure Fusion (Belichtungsfusion) und Tone Mapping (Abbildung des Tonwertumfangs) geprüft. Bei der Feinabstimmung blieb mit **Keep current** abwechselnd die Vignettierung und dann die Belichtung unverändert. Für einzelne Bilder ließ sich unter **Image Parameters** der **Exposure Offset** von Hand korrigieren.

Bewegte Autos und Personen können Doppelkonturen oder Geisterbilder erzeugen. Auch ein am Rand eines Einzelbilds oder an einer Bildnaht abgeschnittenes Objekt lässt sich häufig mit dem **Mask Tool in PTGui Pro** korrigieren: Rot markiert auszuschließende Bereiche, Grün die gewünschten Bildteile. Dafür muss ein anderes Bild das Motiv passend enthalten beziehungsweise ausreichend Ersatzfläche bieten. [Das PTGui-Masking-Tutorial zeigt unter anderem eine an der Naht geteilte Person.](https://www.ptgui.com/examples/masktutorial.html)

Fehlen Teile eines Objekts in sämtlichen Aufnahmen, kann die Maske sie nicht wiederherstellen. Dann kann beispielsweise ein anderer Beschnitt sinnvoll sein. Die Masken steuern die Auswahl vorhandener Bildinformationen.

[Zur aktuellen Ausrichtung in PTGui Pro](../#05--stitching-mit-ptgui-pro)

## Kachelgrößen und Übertragung

Bei einem Vergleich erzeugte die Einstellung FLAT etwa zehnmal so viele Dateien wie MULTIRES. Neben dem Speicherbedarf beeinflusst die Anzahl der Dateien vor allem die Dauer der Übertragung zum Webserver.

Eine frühere Ausgabe umfasste **rund 30.000 Dateien**. Kleine **512-Pixel-Kacheln mit etwa 64 kB** erzeugten viel Verwaltungsaufwand. Die Übertragungsrate sank beim Upload teilweise auf etwa **30 kB/s**. Mit **2048-Pixel-Kacheln**, über `multires.config` / `tilesize` eingestellt, sank die Dateizahl und der Upload lief besser.

Frühere krpano-Versionen erzeugten neben HTML, XML und JavaScript auch Flash-Dateien. Die heutige Webansicht benötigt sie nicht mehr. Die gekachelte Ausgabe belegte im damaligen Vergleich weniger Speicherplatz als das große PSB. Die vollständigen Panoramen liegen auf AWS/CloudFront, weitere Aufnahmen auf Gigapan.

[Zur heutigen Veröffentlichung mit krpano Tools](../#07--krpano-kacheln-erstellen-und-veröffentlichen)

## Rechner und dokumentierte Laufzeiten

**Vorheriger Aufbau für die folgenden Erfahrungswerte:** Intel i7 der 9. Generation mit acht Kernen, Gigabyte Z390, **RTX 3090**, 64 GB DDR4-3000 und eine **1-TB-Samsung-970-Evo-M.2-SSD**. Das Laden Hunderter TIFFs mit jeweils ungefähr 200 MB dauerte auf diesem Aufbau weniger als eine Minute; auch die weitere Bearbeitung lief deutlich flüssiger.

Die Messungen stammen aus unterschiedlichen Projekten. Bildzahl, Ausgabegröße und Softwarestand unterscheiden sich. Die Zeiten erlauben daher keinen direkten Vergleich der Grafikkarten und gelten nicht für den heutigen Rechner mit Core i9.

- **GTX 980:** 650 Bilder, 10 × 65, je 5304 × 7952 Pixel; ungefähr zwei Stunden. Ausgabe: 237.875 × 54.107 Pixel, PSB rund 31 GB.
- **RTX 3090 und PTGui 12.13:** 395 Bilder mit je 5304 × 7952 Pixel; Ausgabe 227.230 × 23.426 Pixel in weniger als 20 Minuten.

[Zurück zum aktuellen Workflow](../)
