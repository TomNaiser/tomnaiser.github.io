## 01 · Level the tripod and panorama head

The transmitter tower on the Ochsenkopf stands on the distant skyline of the Fichtel Mountains. A telephoto lens picks out the platforms on the tower but captures only a small part of the landscape. To record the entire ridge in the same detail, the panorama head moves the camera from frame to frame.

Level the tripod and head with the bubble level. Slide the camera and lens along the [mounting rail](../mechanics/) until the assembly balances throughout the planned tilt range. This reduces the load on the tilt motor.

The mount can flex slightly under a long lens. Pan across the full scene and check that the middle row stays at the same height. An undulating horizon can be difficult to correct in PTGui.

<details class="content-note"><summary>When the scene includes a nearby object</summary>

A railing or tree may appear to shift against the background as the camera pans. Line up a nearby feature with a distant one and check whether they stay aligned throughout the pan. For spherical panoramas, test the tilt axis as well.

To minimise [parallax](https://hugin.sourceforge.io/docs/manual/Parallax.html), rotate the camera about the lens’s **entrance pupil**, often referred to as the “nodal point” in panorama photography. This position may differ from the mechanical balance point. The difference usually matters little when the entire scene is distant.

</details>

## 02 · Set the camera and check test exposures

### Check focus on a distant feature

Enlarge the test exposure and see how clearly the platforms on the tower stand out against the sky. Once autofocus has acquired the subject, **switch to manual focus**. This keeps the distance fixed even when the frame contains only sky.

If the foreground also needs to be sharp, take a separate test shot. If depth of field is insufficient, try another focus distance, a smaller aperture or a different viewpoint.

### Set exposure and lock white balance

Set the camera to **RAW and manual exposure mode (M)**. Turn off Auto ISO and **lock white balance for the entire sequence**. Choose a preset that suits the light or set the colour temperature manually. Auto white balance can shift the colour of the sky from frame to frame.

At 400 mm, **f/10 to f/11** has worked well as a starting point for this setup. Stopping down increases depth of field and can reduce corner shading. At very small apertures, diffraction can soften fine detail. Check the edges of the frame as well as the centre.

<figure><img src="/images/articles/workflow/vignetting-en.webp" alt="Dark corners form a repeating pattern across the lake in the upper panorama. The corrected version below has more even brightness." width="2040" height="960" loading="lazy" decoding="async"/><figcaption>Vignetting is exaggerated here to show the pattern. Dark bands stand out most clearly across even areas of water or sky. <span class="illustration-credit">AI-generated landscape</span></figcaption></figure>

With a long lens in windy conditions or a moving subject, aim for **1/1000 s or faster**. Raise ISO if needed. DeepPRIME can reduce the extra noise during RAW processing. Camera shake is much harder to correct.

Photograph the brightest and darkest parts of the scene with the same settings. Check the histogram and highlight warnings for overexposure in bright clouds and sunlit areas. If clouds are moving, take a test shot in full sunlight as well. Adjust the exposure before starting, then keep **aperture, shutter speed and ISO** fixed.

<details class="content-note"><summary>Electronic shutter and RAW bit depth on the Sony A7R V</summary>

The fully electronic shutter reduces wear during long sequences. Sequential readout can distort moving subjects, so the head must settle before each exposure even at fast shutter speeds. Flickering artificial light can also cause banding.

The Sony A7R V records 14-bit RAW files. Continuous shooting with the “Compressed” RAW file type reduces bit depth to 12 bits.

[Earlier cameras and capture intervals in the archive](archive/#cameras-and-capture-intervals)

</details>

## 03 · Plan the grid and capture the sequence

### Plan the grid for alignment

Use an **orthogonal grid** wherever the subject and coverage allow. The camera visits the same tilt angles in every column. Each pan step advances the head by a fixed angle. The step size can differ between axes.

PTGui can then use **Align to Grid** to position the images. The row and column counts, starting corner and direction of travel must match the capture sequence. In the model, the direction reverses after each column.

<div data-panorama-model></div>

### Check horizontal alignment and exposure

Pan along the middle row from left to right. Check that the horizon stays at the same height on the left, in the centre and on the right. If it rises or falls, level the head again and recheck both ends of the sweep. Check the brightest areas across the entire grid for overexposure.

A **2 × 2 test sequence** checks both axes. **30–40% overlap** has worked well with this setup. The settling time depends on lens weight, step size and wind.

| Check | What to look for |
| --- | --- |
| Coverage | Does the grid include the edges of the scene and room for cropping? |
| Overlap | Do adjacent frames share clear features both vertically and horizontally? |
| Settling time | Do fine edges stay sharp after a pan or tilt step? |
| Focus and exposure | Are fine details sharp and highlights preserved in all four frames? |
| Available time | Is there time to move, expose and save every frame before the light changes? |

### Changing light and capture time

Fast-moving clouds cast shadows across the **Fichtel Mountains panorama** during capture. Parts of the row of trees in the foreground went from sunlight to shade between exposures. The [PTGui grid view](#ptgui-align-to-grid) shows the resulting changes in brightness.

Choose a period of steady light whenever possible. Close to sunset, the light can change considerably between the first and last columns. When clouds are moving fast, one of the most effective measures is to **capture the entire panorama as quickly as possible**. The shorter the interval between neighbouring frames, the less distance a shadow can travel.

The target for the panorama head is **one frame per second**. At that rate, a sequence of 500 frames would take about 8 minutes and 20 seconds. Within each second, the head has to reach the next position and settle before the shutter fires. The next development step is to upgrade the servo control hardware to support **cascade control**, with the aim of reducing settling time.

### Capture and check the sequence

Check the camera profile, coverage and delays in the app. Transfer the plan to the head, wait for confirmation and start the sequence. Monitor progress and warnings in the app. The Android and Windows apps record the measured angles in a **Papywizard XML file**.

Match the RAW files to the log. A recorded shutter command alone does not confirm that the camera saved an image. Identify any repeated columns before processing to keep the files in grid order.

<details class="content-note"><summary>Resuming an interrupted sequence</summary>

Check the connection and reference position first. A continuation job covers the remaining positions from the affected or preceding column. Spherical sequences keep their original bands. Transfer the job, wait for confirmation and start it separately.

The [recovery example](../software/#example-continue-an-interrupted-sequence) and the [current test results](../software/#tested-reference-and-useful-guides) describe the limits of this feature.

</details>

## 04 · Develop the RAW files

### From the RAW file to the tower on the Ochsenkopf

Start with a representative frame in **[DxO PhotoLab 9](https://www.dxo.com/dxo-photolab/)**. Look at the supports and platforms on the tower to judge how much detail survives processing. The uniform sky makes noise easier to assess. Adjust DeepPRIME noise reduction so the fine struts remain distinct.

[Jump to the PhotoLab settings for the sequence ↓](#apply-the-settings-to-the-sequence)

<figure><img data-full-size="/images/articles/workflow/dxo-before-deepprime.webp" src="/images/articles/workflow/dxo-before-deepprime-preview.webp" alt="Transmission tower comparison: RAW image on the left, DxO PhotoLab preview with ClearView Plus and contrast enhancement on the right" width="1200" height="724" loading="lazy"/><figcaption>RAW development in DxO PhotoLab 9. Left: the RAW image. Right: the PhotoLab preview with ClearView Plus, contrast enhancement and other development settings.</figcaption></figure>

<figure id="ochsenkopf-detail"><img data-full-size="/images/articles/workflow/dxo-with-deepprime.webp" src="/images/articles/workflow/dxo-with-deepprime-preview.webp" alt="Detail of the transmission tower on the Ochsenkopf from a fully developed TIFF image processed in DxO PhotoLab 9 with DeepPRIME XD3 noise reduction" width="621" height="1200" loading="lazy"/><figcaption>Detail view of a fully developed TIFF image processed in DxO PhotoLab 9 using DeepPRIME XD3 AI-powered noise reduction. The crop and magnification differ from the preceding illustration.</figcaption></figure>

### Apply the settings to the sequence

Before batch processing, select a few adjacent RAW files, ideally with both sky and landscape in each frame. Check the following settings in **DxO PhotoLab 9** on this small sample.

| PhotoLab setting | How to apply it across the sequence |
| --- | --- |
| [Optics module](https://userguides.dxo.com/photolab/en/overview/) | Verify the camera and lens combination, especially with adapted lenses. Use chromatic aberration correction to remove colour fringes if needed. |
| White balance | Apply the same colour temperature and tint from the reference frame to the entire sequence. |
| Vignetting | **Switch it off in PhotoLab.** Correct corner shading across the whole project in **PTGui Pro** during stitching. |
| ClearView Plus | For hazy ridges, increase the setting in PhotoLab until distant outlines become clearer. Use **no more than 25%** across the sequence. |
| Sensor dust | Check areas of plain sky for dark spots in the same position in several frames. Retouch them before export. |

<aside class="content-note"><strong>Limit DxO ClearView Plus to 25% in this workflow.</strong> Stronger local contrast adjustments can interfere with subsequent vignetting correction in PTGui. This limit is based on experience with these panoramas.</aside>

If the sky shows repeating brightness gradients, process the same frames again with ClearView Plus switched off. If the pattern disappears, reduce the setting or leave it off. Then apply the tested settings to the rest of the sequence.

Export **lossless 16-bit TIFF files** to preserve smooth tonal gradients. In this example a **41 MB** RAW file produced a **214 MB** TIFF. At that rate, 500 frames require about 107 GB.

Keep the RAW files for future processing. The TIFF files are now ready for stitching in capture order.

## 05 · Align and stitch in PTGui

The grid planned in step 03 determines how PTGui can position the TIFF files. Choose the first applicable method in this order of preference.

1. **Align to Grid** is the preferred method for regular sequences. Rows, columns and capture order establish an initial position even for frames of featureless sky.
2. **Papywizard XML** is the fallback for irregular capture patterns such as spherical bands with different frame counts. Match the files to the recorded angles, especially if a column was repeated.
3. **Manual positioning** is the last resort when neither a regular grid nor reliable orientation data are available. Place individual frames in the Panorama Editor.

<figure><img data-full-size="/images/articles/workflow/ptgui-before-alignment.webp" src="/images/articles/workflow/ptgui-before-alignment-preview.webp" alt="PTGui detail view with displaced buildings and trees before alignment" width="1200" height="728" loading="lazy"/><figcaption>Before alignment: displaced source images are clearly visible along buildings and trees.</figcaption></figure>

<figure id="ptgui-align-to-grid"><img data-full-size="/images/articles/workflow/ptgui-align-to-grid.webp" src="/images/articles/workflow/ptgui-align-to-grid-preview.webp" alt="PTGui grid with red frame outlines and alternating bright and dark sections in the row of trees in the foreground" width="1200" height="197" loading="lazy"/><figcaption>The red outlines show the frames after Align to Grid. The abrupt changes in brightness between adjacent frames are most visible in the row of trees in the foreground. The shadows cast by fast-moving clouds remain <a href="#reducing-brightness-differences-caused-by-cloud-shadows">difficult to correct fully</a>.</figcaption></figure>

### Overlap and control points

Check the horizontal and vertical overlap between adjacent frames before fine alignment. Repositioning can bring shared details together but cannot recover gaps in the original coverage.

Use **PTGui** to generate **Control Points** between overlapping frames. Fixed features such as building corners are more reliable than moving clouds. Review the point pairs and run the optimiser to refine image alignment.

<figure><img src="/images/articles/workflow/control-points-en.webp" alt="Two overlapping frames with three numbered pairs of control points on the church and nearby buildings. The aligned panorama appears below." width="2040" height="960" loading="lazy" decoding="async"/><figcaption>The green outlines mark the overlap. Matching numbers identify the same feature in both frames. <span class="illustration-credit">AI-generated landscape</span></figcaption></figure>

### Check alignment, horizon and exposure

After optimisation, display the image outlines. In the Fichtel Mountains example, look along the ridge where the forest meets the sky. Frames containing mostly sky often lack the distinctive features needed for automatic alignment.

<figure><img data-full-size="/images/articles/workflow/ptgui-optimized.webp" src="/images/articles/workflow/ptgui-optimized-preview.webp" alt="Optimised Fichtelgebirge panorama in PTGui with red source-image outlines and transparent edges" width="1200" height="185" loading="lazy"/><figcaption>Optimised panorama with source-image outlines displayed. Image positions can be inspected across the entire capture before checking the horizon and brightness gradients.</figcaption></figure>

If a frame includes only a narrow strip of the ridge, add control points manually on distinctive features and run the optimiser again. Use the grid to place frames of featureless sky or blurred foreground that lack reliable control points. [LooseTileAlignment.py](https://github.com/TomNaiser/Gigapixel-Tools/blob/main/LooseTileAlignment.py) can help with this. Even one misplaced sky frame can throw off automatic exposure matching.

Level the horizon using **Straighten** or about **four to eight vertical control points** on edges known to be vertical. Then match exposure and correct vignetting in **PTGui Pro**.

### Optimise exposure and vignetting separately

If the edges of individual frames are still visible in the sky, try alternating the two corrections in **Exposure/HDR**.

1. Select **Keep current** for vignetting and optimise exposure only.
2. Select **Keep current** for exposure and optimise vignetting only.
3. Inspect the transitions in both sky and landscape. Repeat the two passes only while the result continues to improve.

If dark corners persist and there is enough overlap, crop the edges of the **source images** slightly in PTGui. Check that adjacent frames still overlap sufficiently. For repeating bands, also check the [ClearView Plus setting in PhotoLab](#apply-the-settings-to-the-sequence).

### Reducing brightness differences caused by cloud shadows

In PTGui, manually adjusting the **Exposure Offset** of individual frames under **Image Parameters** can reduce the contrast across a seam. But when a cloud shades only part of the row of trees, raising the exposure also brightens the sunlit areas and the sky. Large local differences in illumination remain difficult to correct this way.

<figure><img data-full-size="/images/articles/workflow/ptgui-horizon-vignetting.webp" src="/images/articles/workflow/ptgui-horizon-vignetting-preview.webp" alt="PTGui overview after horizon and vignetting correction without red source-image outlines" width="1200" height="161" loading="lazy"/><figcaption>After horizon and vignetting correction: overview without red source-image outlines. Chequered areas at the edges contain no image data and must be considered when choosing the final crop.</figcaption></figure>

### A possible approach to local lighting correction

How precisely could a simple prompt guide the correction?

*“Remove the cloud shadow from the row of trees in the foreground. Match the brightness of the shaded trees to the sunlit trees beside them. Leave the sky and background unchanged.”*

Whether a prompt alone would be enough is an open question. A particularly promising approach would combine **AI-based lighting analysis with mathematical optimisation in the gradient domain**.

1. **Estimate the lighting.** Where overlapping frames show the same trees in different light, they provide a direct comparison of the effect of the cloud shadow. An AI model could use this evidence to estimate how much of the difference comes from the changing light and which parts of the canopy are naturally darker.
2. **Calculate the brightness across the scene.** In the gradient domain, the quantities of interest are differences in brightness between neighbouring pixels. The optimisation could reduce the estimated effect of the shadow while retaining the fine contrast along branches and leaves. Sunlit sections of the row of trees would provide a brightness reference.

The crucial test would be to compare the result with the original frames at 100% magnification. Are the fine branches still intact? Seen as a whole, the row of trees should also look evenly lit across the seams. This approach is a proposal for future panoramas.

## 06 · Inspect the finished panorama

Start with the full panorama. Check the horizon and make sure the final crop excludes the chequered areas along the edges. Repeating dark bands are particularly easy to spot in the sky.

Next, zoom to **100%**. Compare the tower with the developed frame from step 04. Check buildings and treetops for displaced or doubled edges.

| What you see | What to check in PTGui |
| --- | --- |
| An edge jumps at a seam | Check the overlap and control points for that pair, then optimise again. |
| A moving subject appears twice | Use the Mask Tool to mark the preferred image area in green and areas to exclude in red. |
| A pattern of dark corners repeats | Check vignetting, cropping and blending together. |
| The row of trees darkens abruptly at a seam | Compare the Exposure Offset of adjacent frames. Watch the sky as you adjust the trees. |

A mask can only recover detail that appears in another frame. Render the panorama at full resolution and check the corrected areas in the exported file.

## 07 · Create krpano tiles and publish

### From the stitched panorama to zoom levels

Where possible, export the finished panorama from PTGui as a flattened image with **16 bits per channel**. For very wide panoramas, check the [input format limits](#file-limits) before exporting. At 336,384 pixels wide, the Fichtel Mountains example exceeds the PSB import limit of [krpano Tools](https://krpano.com/docu/tools/). BigTIFF and KRO are options for images of this size.

Check the settings below, then drag the panorama file onto **MAKE PANO (MULTIRES)**. The viewer loads the overview first and fetches the tiles needed for the visible area as you zoom in.

| Parameter | Setting and effect |
| --- | --- |
| Template | Choose **MULTIRES** to create several resolution levels. FLAT produced many more files in an [earlier comparison](archive/#tile-sizes-and-upload-times). |
| Configuration | Before conversion, enable multiple resolutions with `multires=true` in the active template, for example `templates/multires.config`. |
| Tile size | Set `tilesize=2048` for tiles up to 2048 × 2048 pixels. Larger tiles reduce the file count but require more data per request. |

The [published pano.xml](https://d1cq0fc6qm76ez.cloudfront.net/Fichtelgebirge011126/pano.xml) for this example contains **four resolution levels**, from **41,984 × 3,838** to **336,384 × 30,738 pixels**. Check the tile size there after conversion. To change it, regenerate the tiles with the updated template.

The 2048-pixel setting is specific to this project. For rendering performance, the [krpano documentation](https://krpano.com/docu/tools/config/#tilesize) recommends **512 pixels**. For a new panorama, compare loading times on a phone with the time needed to upload the files.

<figure><img src="/images/articles/workflow/multires-en.webp" alt="Three resolution levels with the same area highlighted. Four tiles cover the view around the church at the finest level." width="2040" height="960" loading="lazy" decoding="async"/><figcaption>In this example, each level doubles the pixel count along both axes. At the finest level, the viewer needs four of the 48 tiles for the highlighted area. <span class="illustration-credit">AI-generated landscape</span></figcaption></figure>

### Publishing on Amazon S3

Upload the complete output folder to Amazon S3, keeping the HTML, XML, JavaScript and tile directories in their original structure. Open `index.html` through CloudFront. Test the published view on a computer and a phone. Make sure both the overview and the most detailed level load all the way to the edges.

### Find the tower in the panorama

[Open the Fichtel Mountains panorama ↗](https://d1cq0fc6qm76ez.cloudfront.net/Fichtelgebirge011126/index.html)

Follow the wooded ridge to the Ochsenkopf. Zoom in and compare the platforms on the tower with the [close-up in step 04](#ochsenkopf-detail). On a phone, drag with one finger and pinch with two to zoom.

<details class="content-note"><summary id="file-limits">File formats and limits for large panoramas</summary>

**There is no general 300,000-pixel limit on panorama width.** The top resolution levels in the krpano configurations measure **373,248 × 21,296 pixels** for the [Fichtel Mountains on 18 October 2025](../../panoramas/image/fichtelgebirge181025/) and **361,472 × 28,228 pixels** for [Hochstaufen](../../panoramas/image/hochstaufenv20/). These dimensions do not identify the original intermediate file format.

- **PTGui and Photoshop.** The [PTGui FAQ](https://ptgui.com/faq/) confirms that PTGui can write larger PSB files. Photoshop supports up to 300,000 pixels per dimension. A width of 310,000 pixels already exceeds that limit regardless of height.
- **krpano Tools.** The [format documentation](https://krpano.com/docu/tools/) lists the same limit for PSB input and no corresponding limit for **BigTIFF** or **KRO**. A tiled panorama can exceed the PSB input dimensions.

Format and application limits also differ for TIFF and JPEG. Classic TIFF is limited to roughly **4 GB**; PTGui can switch to **BigTIFF** for larger files. JPEG allows up to **65,535 pixels per side**, while some applications limit opening to about **30,000 pixels**. The PTGui export settings for Gigapan were **PSB**, **16 bit**, **Compression → PackBits** and **Layers → Flattened**.

</details>

<details class="content-note"><summary>Current workstation and storage</summary>

The current processing workstation uses an **Intel Core i9-13900**, **ASUS ProArt Z790-Creator**, **64 GB RAM** and an **NVIDIA GeForce RTX 3090**. The CPU handles general processing, while RAM holds large image data sets. The GPU supports suitable operations such as DeepPRIME and GPU-accelerated stitching.

RAM capacity, SSD throughput and GPU support all affect processing time. Once the finished panorama has been checked, intermediate TIFF files can be removed if the RAW files have been retained.

[Processing times for earlier projects in the archive](archive/#workstation-and-documented-processing-times)

</details>

<details class="content-note"><summary>Software, scripts and references</summary>

- [PTGui](https://ptgui.com/) and its [user forum](https://groups.google.com/g/ptgui) for alignment and stitching.
- [Seamless Image Stitching in the Gradient Domain](https://people.csail.mit.edu/alevin/papers/eccv04-blending.pdf) by Levin et al. on optimising transitions between frames in the gradient domain (PDF).
- [Hugin](https://hugin.sourceforge.io/) as an alternative stitching application.
- [LooseTileAlignment.py](https://github.com/TomNaiser/Gigapixel-Tools/blob/main/LooseTileAlignment.py) for grid images without control points.
- [VignettingCorrection.py](https://github.com/TomNaiser/Gigapixel-Tools/blob/main/VignettingCorrection.py) for calibrating 16-bit TIFF sequences.
- [krpano Viewer](https://krpano.com/) for interactive display and [Gigapan](https://gigapan.com/) for more panoramas.
- [Three zoom levels from Herzogstand](../panorama-system/#herzogstand-zoom) for another example.

</details>

[Earlier cameras, software versions and processing times in the workflow archive →](archive/)
