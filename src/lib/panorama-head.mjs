import { createHeadRenderer } from './panorama-head-renderer.mjs';

export function activateHead(root) {
  const canvas = root.querySelector('canvas');
  const render = createHeadRenderer(canvas);
  if (!render) return; // Native video and numbered grid remain available.

  const video = root.querySelector('video');
  const orbit = root.querySelector('input');
  const run = root.querySelector('.run');
  const startLabel = run.textContent;
  const status = root.querySelector('.position');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const positions = Array.from(root.querySelectorAll('.scan button'), button => ({
    button,
    pan: (3 - Number(button.style.gridColumn)) * 0.21,
    tilt: (2 - Number(button.style.gridRow)) * 0.22,
  }));
  const last = positions.length - 1;
  let index = 0, playing = false, animation, timer;
  let { pan, tilt } = positions[0];
  const draw = () => render(pan, tilt, Number(orbit.value) * Math.PI / 180);

  function pause() {
    clearTimeout(timer);
    playing = false;
    run.textContent = index === last ? run.dataset.replay : index ? run.dataset.resume : startLabel;
  }

  function select(next, instant = false) {
    cancelAnimationFrame(animation);
    clearTimeout(timer);
    index = next;
    const target = positions[index];
    const fromPan = pan, fromTilt = tilt, start = performance.now();
    const distance = Math.hypot(target.pan - pan, target.tilt - tilt);
    const duration = instant || reduced.matches || !distance ? 0 : Math.min(850, 420 + distance * 500);
    positions.forEach(({button}, i) => {
      button.setAttribute('aria-pressed', String(i === index));
      button.classList.toggle('taken', i < index);
    });
    status.textContent = target.button.getAttribute('aria-label');
    if (!playing) pause();
    function move(now) {
      const t = duration ? Math.min(1, Math.max(0, (now - start) / duration)) : 1;
      const eased = t * t * (3 - 2 * t);
      pan = fromPan + (target.pan - fromPan) * eased;
      tilt = fromTilt + (target.tilt - fromTilt) * eased;
      draw();
      if (t < 1) animation = requestAnimationFrame(move);
      else if (playing) {
        if (index === last) pause();
        else timer = setTimeout(() => select(index + 1), reduced.matches ? 1100 : 480);
      }
    }
    move(start);
  }

  const resize = new ResizeObserver(() => {
    const scale = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale));
    draw();
  });
  const visibility = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) pause();
  });
  const onHide = () => { if (document.hidden) pause(); };
  document.addEventListener('visibilitychange', onHide);
  canvas.addEventListener('webglcontextlost', () => {
    pause();
    cancelAnimationFrame(animation);
    resize.disconnect();
    visibility.disconnect();
    document.removeEventListener('visibilitychange', onHide);
    root.querySelector('.orbit').hidden = root.querySelector('.playback').hidden = canvas.hidden = true;
    video.hidden = false;
    for (const {button} of positions) {
      button.disabled = true;
      button.classList.remove('taken');
      button.removeAttribute('aria-pressed');
    }
  });
  positions.forEach(({button}, i) => {
    button.disabled = false;
    button.onclick = () => { pause(); select(i); };
  });
  run.onclick = () => {
    if (playing) return pause();
    playing = true;
    run.textContent = 'Pause';
    select(index === last ? 0 : index);
  };
  root.querySelector('.step').onclick = () => { pause(); select((index + 1) % positions.length); };
  root.querySelector('.reset').onclick = () => { pause(); orbit.value = orbit.defaultValue; select(0, true); };
  orbit.oninput = draw;
  let drag;
  canvas.onpointerdown = event => {
    if (!event.isPrimary) return;
    drag = { x: event.clientX, angle: Number(orbit.value) };
    canvas.setPointerCapture(event.pointerId);
  };
  canvas.onpointermove = event => {
    if (!drag || !event.isPrimary) return;
    orbit.value = ((drag.angle + (event.clientX - drag.x) * .58 + 540) % 360) - 180;
    draw();
  };
  canvas.onlostpointercapture = () => { drag = null; };
  video.pause();
  video.hidden = true;
  root.querySelector('.orbit').hidden = root.querySelector('.playback').hidden = canvas.hidden = false;
  resize.observe(canvas);
  visibility.observe(canvas);
  select(0, true);
}
