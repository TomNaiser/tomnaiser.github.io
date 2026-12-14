## 01 · Stativ und Panoramakopf ausrichten

Beim Blick über das Fichtelgebirge liegt der Sendeturm auf dem Ochsenkopf weit hinten am Horizont. Das Teleobjektiv bildet die Plattformen des Turms detailreich ab, erfasst aber nur einen kleinen Teil der Landschaft. Um den gesamten Höhenzug mit derselben Detailtreue abzubilden, schwenkt der Panoramakopf die Kamera von Bild zu Bild.

Zuerst alle Befestigungen prüfen und den Panoramakopf mit der Libelle waagerecht ausrichten. Dann die Kamera mit dem montierten Objektiv auf dem [Einstellschlitten](../mechanik/) so verschieben, dass sie über den gesamten Neigebereich möglichst gut ausbalanciert ist. Das entlastet den Antrieb der Neigeachse.

Unter der Last eines langen Teleobjektivs kann die Halterung etwas nachgeben. Deshalb den gesamten Ausschnitt einmal abschwenken und beobachten, ob die mittlere Bildreihe auf gleicher Höhe bleibt. Ein wellenförmiger Horizont lässt sich später in PTGui nur begrenzt korrigieren.

<details class="content-note"><summary>Wenn nahe Gegenstände ins Bild ragen</summary>

Bei einem Geländer oder einem Baum im Vordergrund kann sich die Lage zum Hintergrund beim Schwenken verändern. Für den Test ein nahes und ein fernes Detail zur Deckung bringen und die Kamera schwenken. Bei einer Kugelaufnahme auch die Neigeachse prüfen.

Für eine möglichst geringe [Parallaxe](https://hugin.sourceforge.io/docs/manual/Parallax.html) sollte die Kamera um die **Eintrittspupille des Objektivs** drehen. Diese Position, oft als „Nodalpunkt“ bezeichnet, kann von der mechanischen Balanceposition abweichen. Bei reinen Fernmotiven wie dem gegenüberliegenden Höhenzug spielt der Unterschied meist kaum eine Rolle.

</details>

## 02 · Kamera einstellen und Testbilder prüfen

### Schärfe am Motiv beurteilen

Am Sendeturm lässt sich in der vergrößerten Testaufnahme prüfen, wie deutlich sich die Plattformen vom Himmel abheben. Nach dem Fokussieren per Autofokus den **Fokus auf manuell stellen**. So bleibt die Entfernung auch dann konstant, wenn die Kamera später nur Himmel erfasst.

Soll auch der Vordergrund scharf erscheinen, braucht er ein eigenes Testbild. Reicht die Schärfentiefe nicht aus, kommen eine andere Fokusentfernung, eine kleinere Blendenöffnung oder ein anderer Standort infrage.

### Belichtung und Weißabgleich festlegen

Die Kamera auf **RAW und den manuellen Modus M** einstellen. Die ISO-Automatik ausschalten und den **Weißabgleich für die gesamte Serie fixieren**. Dazu einen zur Beleuchtung passenden Weißabgleich wählen oder die Farbtemperatur von Hand einstellen. Ein automatischer Weißabgleich kann die Farbe des Himmels von Bild zu Bild verändern.

Bei 400 mm haben sich hier **f/10 bis f/11** als Ausgangspunkt bewährt. Abblenden vergrößert die Schärfentiefe und kann dunkle Bildecken reduzieren. Bei sehr kleinen Öffnungen kostet Beugung wiederum feine Details. Deshalb auch am Bildrand prüfen, wie viel Zeichnung erhalten bleibt.

<figure><img src="/images/articles/workflow/vignetting-de.webp" alt="Oben bilden die dunklen Ecken der Einzelbilder ein regelmäßiges Muster über dem See. Unten ist die Helligkeit nach der Korrektur gleichmäßiger." width="2040" height="960" loading="lazy" decoding="async"/><figcaption>Die Vignettierung ist hier zur Veranschaulichung verstärkt. Besonders auf gleichmäßigen Flächen wie Wasser und Himmel fallen die dunklen Übergänge auf. <span class="illustration-credit">KI-generiertes Landschaftsmotiv</span></figcaption></figure>

Bei Wind und Bewegung sind mit langen Brennweiten **1/1000 s oder kürzer** sinnvoll. Falls nötig, den ISO-Wert anheben. DeepPRIME kann das zusätzliche Rauschen später reduzieren. Verwackelte Details lassen sich bei der RAW-Entwicklung kaum zurückgewinnen.

Mit denselben Einstellungen die hellsten und dunkelsten Partien des Schwenkbereichs aufnehmen. Im Histogramm und mit der Überbelichtungswarnung prüfen, ob helle Wolken und sonnenbeschienene Flächen noch Zeichnung haben. Bei wechselnder Bewölkung auch einen Moment mit voller Sonne abwarten. Die Belichtung vor dem Start anpassen und **Blende, Belichtungszeit und ISO** danach konstant halten.

<details class="content-note"><summary>Elektronischer Verschluss und RAW-Bittiefe der Sony A7R V</summary>

Der vollelektronische Verschluss (Silent Shutter) schont bei langen Serien die Mechanik. Durch das zeilenweise Auslesen können sich bewegte Motive verzerren. Auch bei kurzer Belichtungszeit muss der Kopf vor jeder Auslösung zur Ruhe kommen. Unter flackerndem Kunstlicht können Helligkeitsbänder entstehen.

Die Sony A7R V liefert 14-Bit-RAW-Daten. Bei Serienaufnahmen mit dem RAW-Dateityp „Compressed“ reduziert sich die Bittiefe auf 12 Bit.

[Frühere Kameras und Aufnahmezeiten im Archiv](archiv/#kameras-und-aufnahmezeiten)

</details>

## 03 · Raster planen und die Bildserie aufnehmen

### Das Raster bestimmt die spätere Ausrichtung

Die Aufnahme möglichst als **orthogonales Raster** planen. In jeder Spalte fährt die Kamera dieselben Neigewinkel an. Von Spalte zu Spalte schwenkt der Kopf um einen festen Winkel weiter. Die Schrittweite darf je Achse unterschiedlich sein.

Damit kann PTGui die Aufnahmen später mit **„Align to Grid“** anordnen. Entscheidend sind die Anzahl der Spalten und Zeilen, die Startecke und die Reihenfolge der Bilder. Im Modell wechselt die Aufnahmerichtung nach jeder Spalte.

<div data-panorama-model></div>

### Schwenkbereich und Belichtung prüfen

Zuerst die mittlere Reihe von links nach rechts abfahren. Dabei kontrollieren, ob der Horizont links, in der Mitte und rechts auf gleicher Bildhöhe bleibt. Wandert er nach oben oder unten, den Kopf neu nivellieren und die Randpositionen erneut prüfen. Anschließend die hellsten Stellen im gesamten Raster auf Überbelichtung kontrollieren.

Eine **Probeserie mit 2 × 2 Bildern** zeigt, ob die Schritte in beiden Achsen passen. Für diesen Aufbau haben sich **30–40 % Überlappung** bewährt. Die Pause vor dem Auslösen hängt von Objektivgewicht, Schrittweite und Wind ab.

| Kontrolle | Entscheidung vor dem Start |
| --- | --- |
| Abdeckung | Sind die Bildränder und genügend Reserve für den Beschnitt erfasst? |
| Überlappung | Enthalten benachbarte Aufnahmen seitlich und übereinander gemeinsame Details? |
| Einschwingzeit | Bleiben feine Konturen auch direkt nach einem Schwenk oder einer Neigung scharf? |
| Schärfe und Belichtung | Bleiben die Details scharf und die hellen Stellen in allen vier Bildern durchgezeichnet? |
| Aufnahmefenster | Bleibt genug Zeit für Bewegung, Auslösung und Speicherung der vollständigen Serie? |

### Wechselndes Licht und Aufnahmedauer

Beim **„Blick ins Fichtelgebirge“** zogen die Wolken so schnell über die Landschaft, dass Teile der Baumreihe im Vordergrund von einer Aufnahme zur nächsten aus der Sonne in den Schatten gerieten. Die Helligkeitsunterschiede sind in der [Rasteransicht von PTGui](#ptgui-align-to-grid) besonders deutlich zu sehen.

Wenn möglich, die Serie bei gleichmäßigem Licht aufnehmen. Kurz vor Sonnenuntergang kann sich die Helligkeit zwischen der ersten und der letzten Spalte erheblich ändern. Bei schnell ziehenden Wolken hilft vor allem, **das gesamte Panorama in möglichst kurzer Zeit aufzunehmen**. Je weniger Zeit zwischen benachbarten Aufnahmen vergeht, desto weniger weit wandert der Schatten.

Das Entwicklungsziel für den Panoramakopf ist **ein Bild pro Sekunde**. Bei 500 Bildern würde die Aufnahme damit rund 8 Minuten und 20 Sekunden dauern. In jeder Sekunde muss der Kopf die nächste Position erreichen und vor dem Auslösen zur Ruhe kommen. Um die Einschwingzeit zu verkürzen, soll die Hardware der Servosteuerung als Nächstes für eine **Kaskadenregelung** ausgelegt werden.

### Die Serie aufnehmen und sichern

In der App Kameraprofil, Bildausschnitt und Wartezeiten prüfen. Den Aufnahmeplan an den Kopf übertragen und nach der Bestätigung die Serie starten. Während der Aufnahme zeigt die App den Fortschritt und mögliche Warnungen. Android und Windows protokollieren die gemessenen Winkel in einer **Papywizard-XML-Datei**.

Nach der Aufnahme die RAW-Dateien mit dem Protokoll abgleichen. Auch wenn das Protokoll vollständig ist, kann auf der Speicherkarte ein Bild fehlen. Wiederholte Spalten vor der Entwicklung eindeutig zuordnen, damit die Dateireihenfolge zum Raster passt.

<details class="content-note"><summary>Eine unterbrochene Serie fortsetzen</summary>

Nach einem Abbruch zuerst Verbindung und Referenzposition prüfen. Ein Restauftrag umfasst die ausstehenden Positionen ab der betroffenen oder der vorherigen Spalte. Bei sphärischen Aufnahmen bleibt die Bandeinteilung erhalten. Restauftrag übertragen, bestätigen lassen und separat starten.

Das [Beispiel zur Wiederaufnahme](../software/#beispiel-eine-unterbrochene-serie-fortsetzen) und der [aktuelle Teststand](../software/#geprüfter-stand-und-passende-anleitungen) beschreiben die Grenzen der Funktion.

</details>

## 04 · RAW-Dateien entwickeln

### Vom RAW-Bild zum Detail am Ochsenkopf

In **[DxO PhotoLab 9](https://www.dxo.com/dxo-photolab/)** wird zunächst eine typische Aufnahme entwickelt. Am Sendeturm sind zwei Bereiche aufschlussreich. Die Streben und Plattformen zeigen, wie viele Details erhalten bleiben. Am gleichmäßigen Himmel lässt sich das Rauschen beurteilen. Die Rauschminderung mit DeepPRIME so abstimmen, dass die feinen Streben noch klar zu erkennen sind.

[Direkt zu den PhotoLab-Einstellungen für die Serie ↓](#einstellungen-auf-die-serie-übertragen)

<figure><img data-full-size="/images/articles/workflow/dxo-before-deepprime.webp" src="/images/articles/workflow/dxo-before-deepprime-preview.webp" alt="Sendeturm im Vergleich: links das RAW-Bild, rechts die DxO-PhotoLab-Vorschau mit ClearView Plus und Kontrastverbesserung" width="1200" height="724" loading="lazy"/><figcaption>RAW-Entwicklung in DxO PhotoLab 9. Links: das RAW-Bild. Rechts: die PhotoLab-Vorschau mit ClearView Plus, Kontrastverbesserung und weiteren Entwicklungseinstellungen.</figcaption></figure>

<figure id="ochsenkopf-detail"><img data-full-size="/images/articles/workflow/dxo-with-deepprime.webp" src="/images/articles/workflow/dxo-with-deepprime-preview.webp" alt="Detail des Sendeturms auf dem Ochsenkopf aus einem in DxO PhotoLab 9 fertig entwickelten TIFF-Bild mit DeepPRIME-XD3-Rauschminderung" width="621" height="1200" loading="lazy"/><figcaption>Detailansicht eines mit DxO PhotoLab 9 fertig entwickelten TIFF-Bildes. Dabei kam die KI-gestützte Rauschminderung DeepPRIME XD3 zum Einsatz. Der Ausschnitt und die Vergrößerung unterscheiden sich von der Abbildung davor.</figcaption></figure>

### Einstellungen auf die Serie übertragen

Vor der Stapelverarbeitung mehrere benachbarte RAW-Dateien auswählen, möglichst mit Himmel und Landschaft im selben Bild. In **DxO PhotoLab 9** die Einstellungen an dieser kleinen Serie prüfen.

| Einstellung in PhotoLab | Vorgehen für die Serie |
| --- | --- |
| [Optikmodul](https://userguides.dxo.com/photolab/en/overview/) | Die Zuordnung von Kamera und Objektiv prüfen, besonders bei adaptierten Objektiven. Farbsäume bei Bedarf über die Korrektur der chromatischen Aberration entfernen. |
| Weißabgleich | Farbtemperatur und Farbton vom Referenzbild für die gesamte Serie übernehmen. |
| Vignettierung | **In PhotoLab ausschalten.** Den Helligkeitsabfall zu den Bildecken erst in **PTGui Pro** für das gesamte Projekt korrigieren. |
| ClearView Plus | Bei Dunst über den Höhenzügen in PhotoLab behutsam erhöhen, bis die Konturen klarer hervortreten. **Höchstens 25 %** für die gesamte Serie. |
| Sensorflecken | Im gleichmäßigen Himmel nach dunklen Punkten suchen, die an derselben Stelle mehrerer Einzelbilder auftreten. Diese vor dem Export retuschieren. |

<aside class="content-note"><strong>DxO ClearView Plus auf höchstens 25 % einstellen.</strong> Stärkere lokale Kontraste können die spätere Vignettierungskorrektur in PTGui beeinträchtigen. Die 25 % sind ein Erfahrungswert für diesen Workflow.</aside>

Bei regelmäßig wiederkehrenden Helligkeitsverläufen im Himmel dieselben Bilder zum Vergleich mit ausgeschaltetem ClearView Plus entwickeln. Verschwinden die Muster, den Wert reduzieren oder die Funktion deaktiviert lassen. Erst danach die Einstellungen auf die übrigen Aufnahmen übertragen.

Die Übergabe an PTGui erfolgt als **verlustfreies 16-Bit-TIFF**. Die hohe Bittiefe reduziert das Risiko sichtbarer Tonwertstufen (**Banding**) in gleichmäßigen Helligkeitsverläufen. Im Beispiel beanspruchte eine **41 MB** große RAW-Datei nach dem Export rund **214 MB**. Bei 500 Aufnahmen entspricht das etwa 107 GB für die TIFF-Serie.

Die RAW-Dateien für eine spätere Neuentwicklung aufbewahren. Für das Stitching liegen die TIFF-Dateien jetzt in der Reihenfolge des Aufnahmeplans vor.

<span id="05--in-ptgui-ausrichten-und-stitchen"></span>
<span id="05--in-ptgui-ausrichten-und-zusammenfügen-stitchen"></span>

## 05 · Stitching mit PTGui Pro

Die Aufnahmegeometrie aus Schritt 03 entscheidet, wie die TIFF-Dateien ihre erste Position erhalten. Für die Grobausrichtung gilt folgende Rangfolge.

1. **Align to Grid.** Bei regelmäßigen Aufnahmeserien ordnet PTGui die Bilder nach Spalten, Zeilen und Aufnahmerichtung an. Damit erhalten auch Bilder von strukturlosem Himmel zunächst eine Position im Raster.
2. **Papywizard-XML als Alternative.** Bei unregelmäßiger Aufnahmegeometrie, etwa bei sphärischen Bändern mit unterschiedlicher Bildzahl, können die protokollierten Schwenk- und Neigewinkel die Ausgangspositionen liefern. Die Reihenfolge der Dateien muss mit dem Protokoll übereinstimmen.
3. **Manuelle Positionierung als letzte Möglichkeit.** Wenn weder ein regelmäßiges Raster noch verwertbare Positionsdaten vorliegen, lassen sich die Einzelbilder im Panorama-Editor von Hand anordnen.

<figure><img data-full-size="/images/articles/workflow/ptgui-before-alignment.webp" src="/images/articles/workflow/ptgui-before-alignment-preview.webp" alt="PTGui-Detailansicht mit versetzten Häusern und Bäumen vor der Ausrichtung" width="1200" height="728" loading="lazy"/><figcaption>Vor der Ausrichtung: An Häusern und Bäumen sind die gegeneinander versetzten Einzelbilder deutlich zu erkennen.</figcaption></figure>

<figure id="ptgui-align-to-grid"><img data-full-size="/images/articles/workflow/ptgui-align-to-grid.webp" src="/images/articles/workflow/ptgui-align-to-grid-preview.webp" alt="PTGui-Raster mit roten Bildumrissen und abwechselnd hellen und dunklen Abschnitten der Baumreihe im Vordergrund" width="1200" height="197" loading="lazy"/><figcaption>Die roten Umrisse zeigen das Raster nach „Align to Grid“. Die Helligkeitssprünge zwischen benachbarten Aufnahmen fallen vor allem in der Baumreihe im Vordergrund auf. Solche Unterschiede durch wandernde Wolkenschatten lassen sich derzeit <a href="#helligkeitssprünge-durch-wolkenschatten-mindern">nur teilweise ausgleichen</a>.</figcaption></figure>

### Überlappung und Kontrollpunkte

Vor der Feinausrichtung müssen benachbarte Einzelbilder horizontal und vertikal ausreichend überlappen. Im Panorama-Editor lässt sich die Anordnung korrigieren, sofern die Aufnahmen tatsächlich gemeinsame Motivbereiche enthalten. Fehlende Bildinhalte lassen sich durch Verschieben nicht ergänzen.

Erst danach sucht **PTGui** zwischen den überlappenden Bildern nach **Kontrollpunkten (Control Points)**. Geeignet sind ortsfeste, eindeutig identifizierbare Details wie Gebäudeecken. Bewegte Wolken können die Ausrichtung verfälschen. Nach der Prüfung der Punktpaare optimiert PTGui die Bildpositionen.

<figure><img src="/images/articles/workflow/control-points-de.webp" alt="Zwei überlappende Aufnahmen mit drei nummerierten Punktpaaren am Kirchturm und an den Nachbargebäuden. Darunter das ausgerichtete Panorama." width="2040" height="960" loading="lazy" decoding="async"/><figcaption>Die grün umrandeten Bereiche zeigen die Überlappung. Gleiche Ziffern kennzeichnen dasselbe Motivdetail in beiden Aufnahmen. <span class="illustration-credit">KI-generiertes Landschaftsmotiv</span></figcaption></figure>

### Bildlage, Horizont und Helligkeit prüfen

Nach der Optimierung die Bildumrisse einblenden. Bei der Fichtelgebirge-Serie lohnt sich besonders der Blick entlang des Höhenzugs. Wo der Wald in gleichmäßigen Himmel übergeht, fehlen häufig markante Punkte für die automatische Ausrichtung.

<figure><img data-full-size="/images/articles/workflow/ptgui-optimized.webp" src="/images/articles/workflow/ptgui-optimized-preview.webp" alt="Optimiertes Fichtelgebirge-Panorama in PTGui mit roten Einzelbildumrissen und transparenten Rändern" width="1200" height="185" loading="lazy"/><figcaption>Optimiertes Panorama mit eingeblendeten Einzelbildumrissen. Die Lage der Bilder lässt sich über die gesamte Aufnahme kontrollieren; Horizont und Helligkeitsverlauf werden danach geprüft.</figcaption></figure>

Ist auf einem Bild nur ein schmaler Streifen des Höhenzugs zu sehen, die Kontrollpunkte an markanten Stellen von Hand ergänzen und erneut optimieren. Reine Himmelsbilder und unscharfe Vordergrundbilder ohne brauchbare Kontrollpunkte anhand des Rasters positionieren. Dabei kann [LooseTileAlignment.py](https://github.com/TomNaiser/Gigapixel-Tools/blob/main/LooseTileAlignment.py) helfen. Schon ein falsch platziertes Himmelsbild kann den automatischen Helligkeitsabgleich verfälschen.

Den Horizont mit **Straighten** oder mit etwa **vier bis acht vertikalen Kontrollpunkten** an tatsächlich senkrechten Kanten ausrichten. Anschließend die Belichtung und die Vignettierung in **PTGui Pro** abgleichen.

### Belichtung und Vignettierung getrennt optimieren

Wenn sich im Himmel noch die Ränder der Einzelbilder abzeichnen, hilft ein schrittweiser Abgleich im Bereich **Exposure/HDR**.

1. Für die Vignettierung **Keep current** wählen und nur die Belichtung optimieren.
2. Jetzt die Belichtung mit **Keep current** festhalten und die Vignettierung optimieren.
3. Die Übergänge im Himmel und in der Landschaft vergleichen. Die beiden Schritte nur so lange wiederholen, wie sich das Ergebnis sichtbar verbessert.

Bleiben dunkle Ecken sichtbar, bei ausreichender Überlappung die Ränder der **Quellbilder** in PTGui leicht beschneiden. Anschließend prüfen, ob alle Bildpaare noch genügend gemeinsame Fläche haben. Bei regelmäßigen Streifen auch die [ClearView-Plus-Einstellung in PhotoLab](#einstellungen-auf-die-serie-übertragen) prüfen.

### Helligkeitssprünge durch Wolkenschatten mindern

In PTGui lässt sich unter **Image Parameters** der **Exposure Offset** einzelner Aufnahmen von Hand anpassen. Das mildert die Helligkeitssprünge an den Bildnähten. Liegt aber nur ein Teil der Baumreihe im Schatten, hellt die Korrektur auch die sonnigen Partien und den Himmel auf. Große lokale Unterschiede lassen sich so nur begrenzt ausgleichen.

<figure><img data-full-size="/images/articles/workflow/ptgui-horizon-vignetting.webp" src="/images/articles/workflow/ptgui-horizon-vignetting-preview.webp" alt="PTGui-Gesamtansicht nach Horizont- und Vignettierungskorrektur ohne rote Einzelbildumrisse" width="1200" height="161" loading="lazy"/><figcaption>Nach Horizont- und Vignettierungskorrektur: Gesamtansicht ohne die roten Einzelbildumrisse. Die Schachbrettflächen am Rand enthalten keine Bilddaten und werden beim endgültigen Beschnitt berücksichtigt.</figcaption></figure>

### Ausblick auf eine lokale Beleuchtungskorrektur

Wie präzise lässt sich die gewünschte Korrektur mit einem einfachen Prompt steuern?

*„Entferne den Wolkenschatten auf der Baumreihe im Vordergrund. Gleiche die Helligkeit der beschatteten Bäume an die der benachbarten, sonnenbeschienenen Bäume an. Lass den Himmel und den Hintergrund unverändert.“*

Ob das allein genügt, ist offen. Besonders vielversprechend erscheint die **Kombination aus KI-basierter Beleuchtungsanalyse und mathematischer Optimierung im Gradientenraum**.

1. **Beleuchtung abschätzen.** Wo zwei Aufnahmen dieselben Bäume bei unterschiedlichem Licht zeigen, lässt sich direkt vergleichen, wie sich der Wolkenschatten auswirkt. Eine KI könnte daraus schätzen, welcher Anteil der Helligkeitsunterschiede auf die Beleuchtung zurückgeht und wo die Baumkronen von Natur aus dunkler sind.
2. **Helligkeitsverlauf berechnen.** Im Gradientenraum geht es um die Helligkeitsunterschiede zwischen benachbarten Pixeln. Die Optimierung könnte den geschätzten Schattenverlauf abschwächen und zugleich die feinen Kontraste an Ästen und Blättern möglichst genau erhalten. Sonnenbeschienene Bereiche der Baumreihe würden als Referenz für die Helligkeit dienen.

Der entscheidende Test wäre der Vergleich mit den Originalaufnahmen bei 100 % Vergrößerung. Bleiben die feinen Verzweigungen erhalten? In der Gesamtansicht müsste die Baumreihe zugleich über die Bildnähte hinweg gleichmäßig beleuchtet wirken. Dieser Ansatz ist eine Entwicklungsidee für künftige Panoramen.

## 06 · Das fertige Panorama prüfen

Zuerst die Gesamtansicht prüfen. Der Horizont soll durchgehend stimmig verlaufen. Die Schachbrettflächen am Rand müssen außerhalb des endgültigen Beschnitts liegen. Wiederkehrende dunkle Streifen fallen besonders im Himmel auf.

Dann auf **100 %** vergrößern. Am Sendeturm die Konturen mit dem entwickelten Einzelbild aus Schritt 04 vergleichen. An Gebäudekanten und Baumkronen zeigen sich Versatz und Doppelkonturen besonders deutlich.

| Befund | Korrektur im PTGui-Projekt |
| --- | --- |
| Eine Kante springt an der Naht | Überlappung und Kontrollpunkte des Bildpaars prüfen und erneut optimieren. |
| Ein bewegtes Motiv erscheint doppelt | Mit dem Mask Tool die gewünschte Aufnahme grün und auszuschließende Bereiche rot markieren. |
| Die Bildecken zeichnen sich als Muster ab | Vignettierung, Randbeschnitt und Überblendung gemeinsam prüfen. |
| Die Baumreihe wird an einer Bildnaht abrupt dunkler | Den Exposure Offset der benachbarten Aufnahmen vergleichen. Beim Anpassen auch den Himmel im Blick behalten. |

Fehlende Motivteile kann eine Maske nur dann ersetzen, wenn ein anderes Bild sie enthält. Nach der letzten Korrektur das Panorama in voller Auflösung ausgeben und die bearbeiteten Stellen im Export kontrollieren.

## 07 · krpano-Kacheln erstellen und veröffentlichen

### Von der Panoramadatei zu den Zoomstufen

Das fertige Panorama aus PTGui möglichst mit **16 Bit pro Farbkanal** und auf eine Ebene reduziert ausgeben. Bei sehr breiten Panoramen vor dem Export die [Grenzen des Eingabeformats](#dateigrenzen) prüfen. Das Fichtelgebirge-Beispiel überschreitet mit 336.384 Pixeln Breite die PSB-Importgrenze der [krpano Tools](https://krpano.com/docu/tools/). Für solche Abmessungen kommen etwa BigTIFF oder KRO infrage.

Vor der Umwandlung die folgenden Einstellungen prüfen. Anschließend die Panoramadatei auf **MAKE PANO (MULTIRES)** ziehen. Der Viewer lädt zunächst die Übersicht und beim Hineinzoomen nur die benötigten Kacheln.

| Parameter | Einstellung und Wirkung |
| --- | --- |
| Vorlage | **MULTIRES** für mehrere Auflösungsstufen wählen. FLAT erzeugte im [früheren Vergleich](archiv/#kachelgrößen-und-übertragung) erheblich mehr Dateien. |
| Konfiguration | In der aktiven Vorlage, etwa `templates/multires.config`, mit `multires=true` mehrere Auflösungsstufen aktivieren. |
| Kachelgröße | `tilesize=2048` für Kacheln mit bis zu 2048 × 2048 Pixeln. Größere Kacheln reduzieren die Dateizahl, erfordern aber mehr Daten pro Abruf. |

Die [veröffentlichte pano.xml](https://d1cq0fc6qm76ez.cloudfront.net/Fichtelgebirge011126/pano.xml) des Beispiels enthält **vier Auflösungsstufen** von **41.984 × 3.838** bis **336.384 × 30.738 Pixel**. Dort lässt sich die verwendete Kachelgröße nachprüfen. Um sie zu ändern, die Kacheln mit der geänderten Vorlage neu erzeugen.

Die 2048 Pixel sind eine Entscheidung für dieses Projekt. Für die Darstellung im Browser empfiehlt die [krpano-Dokumentation](https://krpano.com/docu/tools/config/#tilesize) **512 Pixel**. Für ein neues Panorama lohnt sich ein Vergleich der Ladezeiten auf dem Smartphone mit dem Aufwand für den Upload.

<figure><img src="/images/articles/workflow/multires-de.webp" alt="Drei Auflösungsstufen mit demselben markierten Ausschnitt. Auf der feinsten Stufe decken vier Kacheln die Ansicht um die Kirche ab." width="2040" height="960" loading="lazy" decoding="async"/><figcaption>Von Stufe zu Stufe verdoppelt sich hier die Pixelzahl je Achse. Für den markierten Ausschnitt benötigt der Viewer auf der feinsten Stufe vier der 48 Kacheln. <span class="illustration-credit">KI-generiertes Landschaftsmotiv</span></figcaption></figure>

### Veröffentlichung auf Amazon S3

Den gesamten Ausgabeordner mit HTML, XML, JavaScript und allen Kachelverzeichnissen unter Beibehaltung der Ordnerstruktur auf Amazon S3 übertragen. Die `index.html` über CloudFront öffnen. Anschließend die veröffentlichte Ansicht auf dem Rechner und auf dem Smartphone testen. Die Übersicht und die höchste Zoomstufe müssen sich auch an den Rändern lückenlos aufbauen.

### Den Sendeturm im Panorama wiederfinden

[Fichtelgebirge-Panorama öffnen ↗](https://d1cq0fc6qm76ez.cloudfront.net/Fichtelgebirge011126/index.html)

Auf dem bewaldeten Höhenzug liegt der Ochsenkopf. Beim Hineinzoomen lassen sich die Plattformen des Sendeturms mit der [Detailaufnahme aus Schritt 04](#ochsenkopf-detail) vergleichen. Auf dem Smartphone verschiebt ein Finger den Ausschnitt, zwei Finger ändern die Vergrößerung.

<details class="content-note"><summary id="dateigrenzen">Dateiformate und Grenzen bei großen Panoramen</summary>

**300.000 Pixel sind keine allgemeine Obergrenze für die Panoramabreite.** Die höchste Auflösungsstufe des [Fichtelgebirges vom 18. Oktober 2025](../../panoramen/aufnahme/fichtelgebirge181025/) umfasst **373.248 × 21.296 Pixel**. Beim [Hochstaufen](../../panoramen/aufnahme/hochstaufenv20/) sind es **361.472 × 28.228 Pixel**. Beide Werte stammen aus den jeweiligen krpano-Konfigurationen. Das ursprüngliche Austauschformat geht daraus nicht hervor.

- **PTGui und Photoshop.** Laut [PTGui-FAQ](https://ptgui.com/faq/) kann PTGui auch größere PSB-Dateien erzeugen. Photoshop akzeptiert bei PSB höchstens 300.000 Pixel je Achse. Bereits eine Breite von 310.000 Pixeln überschreitet diese Grenze, auch bei geringer Höhe.
- **krpano Tools.** Die [Formatübersicht](https://krpano.com/docu/tools/) nennt für den PSB-Import ebenfalls 300.000 Pixel je Achse. Für **BigTIFF** und **KRO** ist dort keine entsprechende Grenze angegeben. Diese Angaben betreffen die Eingabedatei. Die Abmessungen des gekachelten Panoramas können darüber liegen.

Auch bei TIFF und JPG unterscheiden sich Format und Programm: Klassisches TIFF ist auf ungefähr **4 GB** begrenzt, PTGui kann für größere Dateien auf **BigTIFF** wechseln. JPEG erlaubt bis **65.535 Pixel pro Kante**; manche Programme beschränken das Öffnen auf etwa **30.000 Pixel**. Für Gigapan wurden in PTGui **PSB**, **16 Bit**, **Compression → PackBits** und **Layers → Flattened** gewählt.

</details>

<details class="content-note"><summary>Aktueller Bearbeitungsrechner und Speicherbedarf</summary>

Der aktuelle Bearbeitungsrechner ist mit einem **Intel Core i9-13900**, einem **ASUS ProArt Z790-Creator**, **64 GB RAM** und einer **NVIDIA GeForce RTX 3090** ausgestattet. Die GPU beschleunigt unter anderem die Rauschreduzierung mit DeepPRIME und das Stitching in PTGui.

Bei der Verarbeitung großer Serien beeinflussen besonders der verfügbare Arbeitsspeicher, die SSD-Datenrate und die GPU-Unterstützung der jeweiligen Anwendung die Laufzeit.

Die RAW-Dateien bilden die Grundlage einer späteren Neuentwicklung. Nach Abschluss und Kontrolle des Panoramas können entbehrliche TIFF-Zwischenstände entfernt werden.

[Laufzeiten früherer Projekte im Archiv](archiv/#rechner-und-dokumentierte-laufzeiten)

</details>

<details class="content-note"><summary>Software, ergänzende Skripte und Quellen</summary>

- [PTGui](https://ptgui.com/) und [Anwenderforum](https://groups.google.com/g/ptgui) für Fragen zur Ausrichtung und zum Stitching.
- [Seamless Image Stitching in the Gradient Domain](https://people.csail.mit.edu/alevin/papers/eccv04-blending.pdf) von Levin et al. über die Optimierung von Bildübergängen im Gradientenraum (PDF, englisch).
- [Hugin](https://hugin.sourceforge.io/) als weitere Software für das Stitching.
- [LooseTileAlignment.py](https://github.com/TomNaiser/Gigapixel-Tools/blob/main/LooseTileAlignment.py) zur Einordnung von Rasterbildern ohne Kontrollpunkte.
- [VignettingCorrection.py](https://github.com/TomNaiser/Gigapixel-Tools/blob/main/VignettingCorrection.py) zur Kalibrierung von 16-Bit-TIFF-Dateien.
- [krpano Viewer](https://krpano.com/) für die interaktive Darstellung und [Gigapan](https://gigapan.com/) für weitere Panoramen.
- [Drei Zoomstufen vom Herzogstand](../panoramasystem/#herzogstand-zoom) als weiteres Beispiel.

</details>

[Frühere Kameras, Softwareversionen und Laufzeiten im Workflow-Archiv →](archiv/)
