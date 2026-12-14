// Enhance the site's own recordings only. External references stay ordinary links.
const de = document.documentElement.lang === 'de';
for (const card of document.querySelectorAll('.head-video-card, .video-callout')) {
  const link = card.querySelector('a[href^="https://www.youtube.com/"]');
  if (!link) continue;
  const url = new URL(link.href);
  const portrait = url.pathname.startsWith('/shorts/');
  const id = portrait ? url.pathname.split('/')[2] : url.searchParams.get('v');
  if (!/^[\w-]{11}$/.test(id || '')) continue;

  const title = card.querySelector('h3').textContent;
  const notice = document.createElement('p');
  notice.className = 'video-notice';
  notice.textContent = de
    ? 'Erst beim Laden des Players erhält YouTube Verbindungsdaten wie die IP-Adresse.'
    : 'Loading the player shares connection data, including your IP address, with YouTube.';
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'button primary';
  const load = de ? 'YouTube-Video laden' : 'Load YouTube video';
  const close = de ? 'Player schließen' : 'Close player';
  const slot = document.createElement('div');
  slot.className = portrait ? 'embedded-video portrait' : 'embedded-video';
  slot.id = 'player-' + id;
  toggle.setAttribute('aria-controls', slot.id);
  function setOpen(open) {
    toggle.textContent = open ? close : load;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', toggle.textContent + ' – ' + title);
    slot.hidden = !open;
    slot.replaceChildren();
    if (!open) return;
    const frame = document.createElement('iframe');
    frame.title = title;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allow = 'fullscreen; picture-in-picture; encrypted-media';
    frame.allowFullscreen = true;
    frame.src = 'https://www.youtube-nocookie.com/embed/' + id;
    slot.append(frame);
  }
  setOpen(false);
  toggle.addEventListener('click', () => setOpen(slot.hidden));
  link.before(notice, toggle, slot);
}
