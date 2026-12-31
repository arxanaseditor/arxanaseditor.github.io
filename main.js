/* Builds the video sections from projects.js. To change a video, edit projects.js. */
(() => {
'use strict';
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clock = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const ytId = v => (String(v || '').match(/(?:youtu\.be\/|[?&]v=|\/(?:embed|shorts|live)\/)([\w-]{11})/) || String(v || '').match(/^([\w-]{11})$/) || [])[1] || '';

$('copym').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText($('mail').textContent);
    $('copym').textContent = 'Copied';
    setTimeout(() => { $('copym').textContent = 'Copy address'; }, 2500);
  } catch (_) {
    $('copym').textContent = 'Copy blocked here, select the address instead';
  }
});

const P = (window.PROJECTS || []).map(p => ({...p, yt: ytId(p.youtube)})).filter(p => {
  const ok = p.id && p.title && (p.file || p.yt);
  if (!ok) console.warn('projects.js: this entry needs an id, a title and a file or youtube link:', p);
  return ok;
});
const poster = p => p.poster || (p.yt ? `https://i.ytimg.com/vi/${p.yt}/hqdefault.jpg` : '');

$('projects').innerHTML = P.map((p, i) => `
<article class="proj" id="${esc(p.id)}" aria-labelledby="t-${esc(p.id)}">
  <div class="player">
    <button class="cover" type="button" aria-label="Play ${esc(p.title)}">
      ${poster(p) ? `<img src="${esc(poster(p))}" alt="" width="1920" height="1080" ${i ? 'loading="lazy"' : ''} decoding="async">` : ''}
      <span class="go" aria-hidden="true"><i></i>Play${p.runtime ? ` <small>${esc(p.runtime)}</small>` : ''}</span>
    </button>
  </div>
  <div class="pinfo">
    <div><h3 id="t-${esc(p.id)}">${esc(p.title)}</h3><p>${esc(p.description)}</p></div>
    <dl>${[['On camera', p.speaker], ['Runtime', p.runtime], ['My work', [].concat(p.scope || []).join(', ')]].filter(r => r[1]).map(r => `<div><dt>${r[0]}</dt><dd>${esc(r[1])}</dd></div>`).join('')}</dl>
  </div>
  ${(p.moments || []).length ? `<ul class="moments" aria-label="Jump to a moment in ${esc(p.title)}">${p.moments.map(m => `<li><button type="button" data-at="${+m.at}" aria-label="Play from ${clock(m.at)}: ${esc(m.label)}"><img src="${esc(m.image)}" alt="" width="960" height="540" loading="lazy" decoding="async"><span>${esc(m.label)}<small>${clock(m.at)}</small></span></button></li>`).join('')}</ul>` : ''}
</article>`).join('');

const reset = box => { // back to the still image
  box.querySelector('video,iframe')?.remove();
  box.querySelector('.cover').hidden = false;
};
const play = (p, art, at) => {
  const box = art.querySelector('.player');
  document.querySelectorAll('.player').forEach(b => {
    if (b === box) return;
    b.querySelector('video')?.pause();
    if (b.querySelector('iframe')) reset(b);
  });
  let v = box.querySelector('video');
  if (p.yt) {
    box.querySelector('iframe')?.remove();
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${p.yt}?autoplay=1&playsinline=1&rel=0&start=${Math.floor(at || 0)}`;
    f.title = p.title;
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    box.append(f);
    box.querySelector('.cover').hidden = true;
    f.focus({preventScroll: true});
    return;
  }
  if (!v) {
    v = document.createElement('video');
    v.controls = true;
    v.playsInline = true;
    v.preload = 'auto';
    v.poster = poster(p);
    v.setAttribute('aria-label', p.title);
    v.src = p.file + (at ? '#t=' + at : '');
    v.addEventListener('play', () => document.querySelectorAll('.player video').forEach(o => { if (o !== v) o.pause(); }));
    v.addEventListener('ended', () => { if (document.fullscreenElement) document.exitFullscreen(); reset(box); });
    box.append(v);
    box.querySelector('.cover').hidden = true;
  } else if (at != null) {
    v.currentTime = at;
  }
  v.play().catch(() => {});
  v.focus({preventScroll: true});
};

$('projects').addEventListener('click', e => {
  const b = e.target.closest('.cover, .moments button');
  if (!b) return;
  const art = b.closest('.proj'), p = P.find(x => x.id === art.id);
  if (b.classList.contains('cover')) return play(p, art);
  play(p, art, +b.dataset.at);
  art.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start'});
});
})();
