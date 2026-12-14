## Cameras and capture intervals

The early sequences used **Lumix FZ28 and FZ200** bridge cameras for their low weight and long zoom range. At the same physical focal length, a full-frame sensor covers a wider angle, so fewer frames may be needed for the same scene. The full-frame images also gave more latitude for noise reduction.

### Sony A7R II with a Minolta telephoto lens in 2023

The Minolta AF 100–400 mm F4.5–6.7 APO was used at **400 mm, f/11, 1/400 s and ISO 100–200**. With DeepPRIME, ISO 500 also produced usable results. Brightness gradients appeared in those tests, so shutter speeds faster than about **1/600 s** were avoided for that series. In windy conditions, shutter speeds of 1/500 s or faster were also used.

The **electronic first curtain shutter (EFCS)** was considered a possible source of brightness gradients at fast shutter speeds. Barely visible in a single frame, these gradients could appear as vertical bands in the panorama. To check for this effect, photograph an evenly lit surface with EFCS on and off.

An earlier setup took **2–3 seconds per RAW image**. This included moving the head, waiting for it to settle, releasing the shutter and saving the file.

[Current camera settings for the A7R V](../#02--set-the-camera-and-check-test-exposures)

## Lens tests and RAW processing

At 400 mm, tests at f/8 still showed visible brightness patterns. On the Sigma 100–400 mm, brightness was nearly constant in the centre and fell off sharply towards the corners. Some shading remained even at f/13, amounting to a few percent.

In this trial, vignetting correction with the Sigma lens profile in **DxO PhotoLab 7** produced better results than correction in PTGui. Overlap also increased from **25% to 35%**, so the effects of the two changes cannot be isolated. In the current workflow PTGui Pro handles all vignetting correction.

In a separate test, local contrast enhancement introduced brightness gradients in the sky. Increasing overlap to about 40% and cropping the edges only partly reduced the repeating patterns.

### Calibration using images of the sky

Calibration can use a sequence of featureless sky images captured with **identical settings and focus**. Averaging them gives a two-dimensional brightness profile for the 16-bit TIFF sequence. The script [**VignettingCorrection.py**](https://github.com/TomNaiser/Gigapixel-Tools/blob/main/VignettingCorrection.py) implements this approach. It worked in some cases and not others. It cannot reliably undo an unsuitable aperture choice after capture.

In the earlier [Capture One](https://www.captureone.com/) trials, both vignetting correction and other lens corrections were switched off. Correcting chromatic aberration made little visible difference with that setup. Other RAW processors include Adobe Lightroom, Camera Raw, [darktable](https://www.darktable.org/) and [RawTherapee](https://rawtherapee.com/). Results vary with the camera, lens and available profiles.

[Current RAW processing in PhotoLab 9](../#04--develop-the-raw-files)

## Alignment in PTGui Pro 12

The usual method for levelling the horizon was to set **four to eight vertical control points** or use Straighten. Accurate geometry also helped with exposure matching.

The exposure and HDR settings included Exposure Fusion and Tone Mapping. During fine-tuning, **Keep current** held vignetting fixed in the first pass and exposure in the next. The **Exposure Offset** in **Image Parameters** allowed manual adjustments to individual frames.

Moving cars and people can produce ghosts or double edges. An object cut at a source-image edge or stitching seam can also often be corrected using the **Mask tool in PTGui Pro**: red excludes areas, while green marks wanted image content. Another photograph must contain suitable object or replacement information. [PTGui’s masking tutorial includes a person cut by a seam.](https://www.ptgui.com/examples/masktutorial.html)

Masks cannot restore parts missing from every source photograph. A different final crop may be useful in that case. Masks select information that was actually captured.

[Current alignment procedure in PTGui Pro](../#05--align-and-stitch-in-ptgui)

## Tile sizes and upload times

In a previous comparison, FLAT produced approximately ten times as many files as MULTIRES. File count affects upload time as well as hosting requirements.

One earlier export contained **around 30,000 files**. Small **512-pixel tiles of about 64 kB** caused substantial overhead. Upload speeds sometimes dropped to about **30 kB/s**. Switching to **2048-pixel tiles**, configured through `multires.config` / `tilesize`, reduced file count and improved uploads.

Earlier krpano versions produced Flash files alongside HTML, XML and JavaScript. The current web viewer no longer needs those files. In the earlier comparison the tiled output was smaller than the large PSB file. The full panoramas are hosted on AWS/CloudFront, with additional images on Gigapan.

[Publishing with krpano Tools today](../#07--create-krpano-tiles-and-publish)

## Workstation and documented processing times

**Earlier workstation for the following observations:** eight-core 9th-generation Intel i7, Gigabyte Z390, **RTX 3090**, 64 GB DDR4-3000 and a **1 TB Samsung 970 Evo M.2 SSD**. Loading hundreds of TIFF files of about 200 MB each took less than a minute; subsequent editing was also noticeably smoother.

The projects used different image counts, output dimensions and software versions. These figures cannot be used to benchmark the graphics cards directly or to estimate performance on the current Core i9 workstation.

- **GTX 980:** 650 images, 10 × 65, each 5304 × 7952 pixels; around two hours. Output: 237,875 × 54,107 pixels, PSB about 31 GB.
- **RTX 3090 and PTGui 12.13:** 395 images, each 5304 × 7952 pixels; output 227,230 × 23,426 pixels in under 20 minutes.

[Back to the current workflow](../)
