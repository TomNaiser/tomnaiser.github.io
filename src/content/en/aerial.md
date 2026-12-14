## A winter panorama from the air

The **winter 2010** panorama was captured with a **GoPro HD Hero** mounted on a custom hexacopter. The camera supported 1080p video and five-megapixel stills at two-second intervals. The edges of the roughly 170° frames were cropped before stitching in PTGui.

<figure><img src="/images/articles/aerial/00.webp" alt="Wide snow-covered landscape viewed from a drone" loading="lazy"/><figcaption>Winter panorama from 2010, photographed with a GoPro HD Hero and stitched in PTGui.</figcaption></figure>

## Hexacopter design

The build is based on the [MikroKopter HexaKopter](https://wiki.mikrokopter.de/HexaKopter). The original wiki describes the system and provides technical documentation.

<figure><img src="/images/articles/aerial/01.webp" alt="Home-built six-propeller hexacopter in the sky" loading="lazy"/><figcaption>My home-built MikroKopter hexacopter in flight, 2010.</figcaption></figure>

The build combined photography with technical experimentation. The camera hung beneath the frame. A useful viewpoint was only part of the challenge: motor vibration could visibly distort the images.

## Vibration and the jello effect

A CMOS sensor reads the image sequentially. If vibration changes the camera’s orientation during readout, the result can have wave-like distortion: the **jello effect**. I isolated the camera from the frame using a soft, viscously damping sponge. Tape limited swinging, while well-balanced propellers reduced vibration at its source.

<figure><img src="/images/articles/aerial/02.webp" alt="GoPro below the copter frame with a soft foam isolator" loading="lazy"/><figcaption>Camera beneath the frame, softly isolated from motor vibration.</figcaption></figure>
<div class="article-photo-pair"><figure><img src="/images/articles/aerial/03.webp" alt="Detail of the GoPro mount with damping sponge and tape" loading="lazy"/><figcaption>GoPro mounting and damping.</figcaption></figure><figure><img src="/images/articles/aerial/04.webp" alt="Another view of the camera mounted on the hexacopter" loading="lazy"/><figcaption>Another view of the camera assembly.</figcaption></figure></div>

Distortion appeared less pronounced in low light. Neutral-density filters can extend exposure times and reduce the visible effect of high-frequency vibration. They do not change the sequential sensor readout, and longer exposures can increase motion blur. The observations were not part of a controlled filter comparison.

## Vibration isolation

Reducing vibration at its source and isolating the camera mechanically helped more than simply hoping to fix everything in software. Camera balance, vibration and settling before exposure also matter on my [panorama head](../../projects/mechanics/).
