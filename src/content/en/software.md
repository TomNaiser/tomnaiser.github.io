## From capture plan to image grid

PanoramaControl calculates camera positions from the camera and lens profile, coverage and overlap. Wherever possible, a regular orthogonal grid allows initial alignment with Align to Grid in PTGui.

- **Plan:** choose a camera/lens profile and check the grid or spherical bands in the preview.
- **Capture:** monitor progress and warning points, pause or repeat a column.
- **Continue:** resume an interrupted sequence and export camera positions for PTGui.

The controller accepts **one Bluetooth connection at a time**, from either Android or Windows. After the plan has been transferred, Start initiates capture. The firmware handles movement, settling and shutter release. The [workflow](../workflow/) describes subsequent image processing.

## Android and Windows in practice

### PanoramaControl for Android

**Android** is intended for use in the field: choose a camera profile, set the capture area and follow progress. The interface is available in German and English. Blue and red mark the beginning and end of the sequence. The A7R II / 400 mm profile shown is an example. Planning also accounts for the head’s movement limits when using spherical bands.

<figure id="android-app-screenshot"><img src="/images/articles/software/android-app.png" alt="PanoramaControl Android app in the Plan view, showing the capture grid, start and end points and camera profile" loading="lazy"/><figcaption>Android planning view, shown without a connection to the head. Click the image for a larger view.</figcaption></figure>

### PanoramaControl for Windows

**Windows** gives the preview and camera settings more room on a notebook or Surface. Alongside grid and spherical capture, I can move to individual positions, repeat columns and plan timelapses. Both apps save capture histories and can use them to prepare the remaining photographs after an interruption. Their controls and some export options differ.

<figure id="windows-app-screenshot"><img src="/images/articles/software/windows-grid-27-5-4-fit-en.png" alt="PanoramaControl 27.5.4 in English with a fitted capture grid of seven columns and three rows" loading="lazy"/><figcaption>Windows version 27.5.4 in English. “Fit plan” adjusts the preview to the planned grid. This screenshot uses a simulated device, with no physical camera head connected.</figcaption></figure>

## Save progress and export to PTGui

The apps record captures in a SQLite database on the device being used. At the same time, they write camera positions in **Papywizard XML format**, which PTGui can read. Each backup replaces the previous file only once it has finished writing. The status display shows pending data or a failed save. After a restart, missing entries can be recovered from the archive.

XML and CSV exports can bring together several linked parts of a panorama. Archives stay on the device where they were created; Android and Windows do not synchronise them automatically.

**Image files remain on the camera.** After a column has been repeated, check the file order before import. The [PTGui workflow section](../workflow/#05--align-and-stitch-in-ptgui) covers grid alignment, recorded positions and manual placement.

## Example: continue an interrupted sequence

If a sequence stops halfway through a column, the captures already recorded remain in the archive. The original plan can then be used to create a continuation job for the remaining positions:

1. **Resolve the cause:** check the connection and the head’s reference position. Resume is enough after a normal pause; a stop or fault may need a continuation job.
2. **Choose a starting point:** continue from the interrupted column or repeat the previous whole column. Spherical captures keep their original bands.
3. **Load the plan:** transfer the continuation and wait for the head to confirm it.
4. **Start capture:** only now does the sequence continue. Both parts stay linked for export, including any repeated captures.

In Windows, open **“Läufe & Warnpunkte → Restauftrag …”** (Runs and warning points → continuation job). If the reference position has changed or the connected device cannot be identified reliably, continuation stays blocked. The [recovery manual](https://github.com/TomNaiser/PanoramaSoftware/blob/main/docs/02-bedienung-und-acquise.md#pause-stop-und-fortsetzung) explains each case. The function is available in both apps. Another complete field test after a real fault, and a check of the whole process on the Surface, are still to come.

## More precise positioning: the measurements

The encoders show how closely the head reaches each planned camera position. Tighter tolerances in the **stored motor profile** make the controller correct smaller pan errors. This setting lives in the head, so it applies whichever app is used.

The revision 40 test covered **96 capture events**. The largest pan error was **0.236°**, with a median of **0.089°**. The longer run of 72 captures still produced 13 target-missed warnings; its largest tilt error was 0.315°. These figures apply to that test setup. Other loads and wind need further testing. I check the image files afterwards to see whether every photograph is present and sharp.

The [pan correction report](https://github.com/TomNaiser/PanoramaSoftware/blob/main/docs/validation/2026-10-27-pan-positioning.md) contains the measurements, conditions and changed parameters.

## Tested reference and useful guides

**As of 27 October 2026:** this combination has been tested together on the head:

| Component | Reference |
| --- | --- |
| Arduino Nano R4 firmware | 2.4.75 |
| Android app | 0.6.27 |
| Windows application | 27.5.4 |
| Stored motor profile | Revision 40; revision 39 retained as a fallback |

The corresponding sources are kept in the [tagged GitHub reference](https://github.com/TomNaiser/PanoramaSoftware/tree/referenz-2026-10-27-gut-laufend). Changing the pan tolerances only requires the motor profile, without new firmware. The profile must be transferred separately. Firmware **2.4.76** contains a tilt-reference experiment and is not part of the tested combination above.

- **Operation:** [Short English manual](https://github.com/TomNaiser/PanoramaSoftware/blob/main/docs/en/manual.md) and [detailed German handbook](https://github.com/TomNaiser/PanoramaSoftware/blob/main/docs/README.md).
- **Functions and tests:** [Feature matrix](https://github.com/TomNaiser/PanoramaSoftware/blob/main/docs/08-funktionsstand.md) and [test report](https://github.com/TomNaiser/PanoramaSoftware/blob/main/docs/validation/2026-10-27-pan-positioning.md).
- **Apps and source:** [Android](https://github.com/TomNaiser/PanoramaSoftware/tree/main/PanoramaAndroid), [Windows](https://github.com/TomNaiser/PanoramaControl) and [firmware](https://github.com/TomNaiser/PanoDuinoControl).
- **Build and processing:** [PanoBoard electronics](../electronics/) and [stitching in PTGui](../workflow/#05--align-and-stitch-in-ptgui).
