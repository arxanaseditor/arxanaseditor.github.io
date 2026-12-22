/* Builds the page from projects.js and runs the showreel player.
   To add or change a video, edit projects.js, not this file. */
(() => {
'use strict';

const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CHAPTERS = [['long', 'Long-form video', ''], ['short', 'Shorts & ads', 'v'], ['hl', 'Highlights', '']];

/* ---------- ticker, process, copy button (work even if projects.js is broken) ---------- */
const name = Array(8).fill('<span>KUBA ARXANAS</span><i>◆</i>').join('');
$('tick').innerHTML = name + name;

const TOC = [['#reel', 'Showreel'], ...CHAPTERS.map(c => ['#ch-' + c[0], c[1]]), ['#process', 'Process & services']];
$('toc').innerHTML = TOC.map((c, i) => `<li><a href="${c[0]}">${i + 1}. ${esc(c[1])}</a></li>`).join('');
$('pn').textContent = TOC.length;

/* name, text, start day, length in days */
const STEPS = [
  ['Footage in', 'You send the files and any notes. I log it and pull the transcript.', 0, .5],
  ['Rough cut', 'Story order from the transcript. Pauses and filler out, your points kept.', .5, 1.5],
  ['Visuals and captions', 'On-screen visuals, B-roll and captions, timed to the words.', 2, 1.3],
  ['Sound and colour', 'Dialogue cleaned, effects on every cut, music per chapter, one grade.', 3.3, .9],
  ['Your notes', 'Frame.io link with timecoded comments. Two rounds included.', 4.2, .5],
  ['Delivery', 'Final export, captions file, thumbnail frames.', 4.7, .3]
];
$('proc').innerHTML = `<div class="days" aria-hidden="true"><span></span><div>${['Day 0', '1', '2', '3', '4', '5'].map(d => `<span>${d}</span>`).join('')}</div></div>`
  + STEPS.map(s => `<div class="prow"><div><h3>${s[0]}</h3><p>${s[1]}</p></div><div class="track" aria-hidden="true"><div style="left:${s[2] / 5 * 100}%;width:${s[3] / 5 * 100}%"></div></div></div>`).join('');

$('copym').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText($('mail').textContent);
    $('copym').textContent = 'Copied';
    setTimeout(() => { $('copym').textContent = 'Copy address'; }, 2500);
  } catch (_) {
    $('copym').textContent = 'Copy blocked here, select the address instead';
  }
});

/* ---------- projects ---------- */
const ytId = v => {
  const m = String(v || '').match(/(?:youtu\.be\/|[?&]v=|\/(?:embed|shorts|live)\/)([\w-]{11})/) || String(v || '').match(/^([\w-]{11})$/);
  return m ? m[1] : '';
};
const P = (window.PROJECTS || []).map(p => ({...p, scope: [].concat(p.scope || []), yt: ytId(p.youtube)})).filter(p => {
  const ok = p.title && (p.yt || p.file) && CHAPTERS.some(c => c[0] === p.category);
  if (!ok) console.warn('projects.js: this entry needs a title, a valid category (long, short, hl) and a youtube link or file:', p);
  return ok;
});
if (!P.length) return;

const ytUrl = p => 'https://youtu.be/' + p.yt;
const poster = p => p.poster || (p.yt ? `https://i.ytimg.com/vi/${p.yt}/hqdefault.jpg` : '');
const img = p => poster(p) ? `<img src="${esc(poster(p))}" alt="" loading="lazy" decoding="async">` : '';
const secs = r => String(r || '').split(':').reduce((a, b) => a * 60 + (+b || 0), 0);

$('chapters').innerHTML = CHAPTERS.map((c, k) => `<div id="ch-${c[0]}"><div class="chap"><h2>${esc(c[1])}</h2><span>${k + 2}</span></div><div class="grid ${c[2]}">${
  P.map((p, i) => p.category !== c[0] ? '' : `<article class="card" data-i="${i}"><button class="th2" type="button" aria-label="Play ${esc(p.title)} (${esc(p.format)}) in the showreel">${img(p)}</button><div class="info"><h3>${esc(p.title)}</h3><span><b>Category:</b> ${esc(p.format)}${p.client && p.client !== 'Highlight' ? ', ' + esc(p.client) : ''}</span><span><b>S.O.W:</b> ${esc(p.scope.join(', '))}</span>${p.runtime ? `<span><b>Runtime:</b> ${esc(p.runtime)}</span>` : ''}${p.yt ? `<a class="yt" href="${ytUrl(p)}" target="_blank" rel="noopener">Watch in full quality on YouTube ↗</a>` : ''}</div><p>${esc(p.description)}</p></article>`).join('')
}</div></div>`).join('');

$('lane').innerHTML = P.map((p, i) => `<button class="clip" type="button" data-i="${i}" style="flex:${Math.sqrt(secs(p.runtime) || 30).toFixed(2)} 1 0" aria-label="Load ${esc(p.title)} (${esc(p.format)})"><i></i><b>${esc(p.title)}</b></button>`).join('');
const clips = [...document.querySelectorAll('.clip')];
clips.forEach((c, i) => { if (poster(P[i])) c.style.backgroundImage = `url("${poster(P[i])}")`; });

/* ---------- showreel player: one set of buttons for MP4 files and YouTube ---------- */
const vid = $('vid'), cover = $('cover'), bar = $('bar'), lane = $('lane');
let cur = 0, muted = false, playing = false;
let yt = null;       // YouTube player once it is ready
let ytBox = null;    // element holding the YouTube iframe
let started = false; // the current video has been started
let timer = 0;

let apiPromise;
const ytApi = () => apiPromise ||= new Promise((resolve, reject) => {
  if (window.YT && YT.Player) return resolve(YT);
  window.onYouTubeIframeAPIReady = () => resolve(YT);
  const s = document.createElement('script');
  s.src = 'https://www.youtube.com/iframe_api';
  s.onerror = () => { apiPromise = null; s.remove(); reject(new Error('YouTube API blocked')); };
  document.head.append(s);
});

const fmt = x => { x = Math.max(0, Math.floor(x || 0)); return String(Math.floor(x / 60)).padStart(2, '0') + ':' + String(x % 60).padStart(2, '0'); };
const now = () => P[cur].yt ? (yt ? yt.getCurrentTime() || 0 : 0) : vid.currentTime || 0;
const total = () => (P[cur].yt ? yt && yt.getDuration() : vid.duration) || secs(P[cur].runtime);

const tick = () => {
  const t = now(), d = total(), f = d ? Math.min(100, t / d * 100) : 0;
  $('tc').textContent = fmt(t) + ' / ' + fmt(d);
  $('fill').style.width = f + '%';
  bar.setAttribute('aria-valuenow', Math.round(f));
  bar.setAttribute('aria-valuetext', fmt(t) + ' of ' + fmt(d));
  clips[cur].querySelector('i').style.width = f + '%';
};
const setPlaying = on => {
  playing = on;
  $('play').textContent = on ? 'Pause' : 'Play';
  clearInterval(timer);
  if (on && P[cur].yt) timer = setInterval(tick, 250);
};
const showMuted = () => { $('snd').textContent = muted ? 'Unmute' : 'Mute'; };

const stop = () => {
  started = false;
  setPlaying(false);
  if (yt) { try { yt.destroy(); } catch (_) {} yt = null; }
  if (ytBox) { ytBox.remove(); ytBox = null; }
  if (vid.hasAttribute('src')) { vid.pause(); vid.removeAttribute('src'); vid.load(); }
};

const load = (i, go) => {
  stop();
  cur = (i + P.length) % P.length;
  const p = P[cur];
  cover.hidden = false;
  cover.setAttribute('aria-label', `Play ${p.title}`);
  $('coverimg').hidden = !poster(p);
  if (poster(p)) $('coverimg').src = poster(p);
  $('coverimg').classList.toggle('fill', !p.poster);
  $('it').textContent = p.title;
  $('cn').textContent = `${cur + 1} of ${P.length}`;
  $('im').innerHTML = [['Client', p.client], ['Category', p.format], ['Runtime', p.runtime], ['S.O.W', p.scope.join(', ')]]
    .filter(r => r[1]).map(r => `<dt>${r[0]}</dt><dd>${esc(r[1])}</dd>`).join('');
  $('ib').textContent = p.description || '';
  $('iy').hidden = !p.yt;
  if (p.yt) $('iy').href = ytUrl(p);
  clips.forEach((c, k) => {
    c.classList.toggle('on', k === cur);
    c.setAttribute('aria-pressed', k === cur);
    c.querySelector('i').style.width = '0';
  });
  const c = clips[cur];
  if (lane.scrollWidth > lane.clientWidth) lane.scrollLeft = c.offsetLeft - lane.offsetLeft - (lane.clientWidth - c.offsetWidth) / 2;
  tick();
  if (go) play();
};

const startYouTube = async p => {
  const box = ytBox = document.createElement('div');
  const slot = document.createElement('div');
  box.append(slot);
  $('mon').append(box);
  try {
    const YT = await ytApi();
    if (box !== ytBox) return; // another video was picked while loading
    const player = new YT.Player(slot, {
      host: 'https://www.youtube-nocookie.com',
      videoId: p.yt,
      playerVars: {autoplay: 1, playsinline: 1, rel: 0, mute: muted ? 1 : 0},
      events: {
        onReady: () => {
          if (box !== ytBox) return;
          yt = player;
          muted ? yt.mute() : yt.unMute();
          yt.playVideo();
        },
        onStateChange: e => {
          if (box !== ytBox) return;
          if (e.data === YT.PlayerState.ENDED) return load(cur + 1, true);
          if (e.data === YT.PlayerState.PLAYING) setPlaying(true);
          if (e.data === YT.PlayerState.PAUSED) setPlaying(false);
          if (yt) tick();
        }
      }
    });
    const frame = player.getIframe();
    if (frame) frame.title = p.title;
  } catch (_) {
    if (box !== ytBox) return;
    // the control script was blocked: a plain embed still plays, with YouTube's own buttons
    box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${p.yt}?autoplay=1&playsinline=1&rel=0" title="${esc(p.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  }
};

const play = () => {
  const p = P[cur];
  if (!started) {
    started = true;
    const hadFocus = document.activeElement === cover;
    cover.hidden = true;
    if (hadFocus) $('play').focus({preventScroll: true});
    if (p.yt) return startYouTube(p);
    vid.src = p.file;
    vid.muted = muted;
  }
  if (p.yt) { if (yt) yt.playVideo(); }
  else vid.play().catch(() => {});
};
const pause = () => { if (P[cur].yt) { if (yt) yt.pauseVideo(); } else vid.pause(); };
const toggle = () => playing ? pause() : play();
const seekTo = t => {
  const d = total();
  if (!started || !d) return;
  t = Math.max(0, Math.min(d * .999, t));
  if (P[cur].yt) { if (yt) yt.seekTo(t, true); } else vid.currentTime = t;
  tick();
};

vid.addEventListener('timeupdate', tick);
vid.addEventListener('loadedmetadata', tick);
vid.addEventListener('play', () => setPlaying(true));
vid.addEventListener('pause', () => setPlaying(false));
vid.addEventListener('ended', () => load(cur + 1, true));
vid.addEventListener('click', toggle);

cover.addEventListener('click', play);
$('play').addEventListener('click', toggle);
$('snd').addEventListener('click', () => {
  muted = !muted;
  vid.muted = muted;
  if (yt) muted ? yt.mute() : yt.unMute();
  showMuted();
});
$('prev').addEventListener('click', () => load(cur - 1, true));
$('next').addEventListener('click', () => load(cur + 1, true));
lane.addEventListener('click', e => { const c = e.target.closest('.clip'); if (c) load(+c.dataset.i, true); });
$('chapters').addEventListener('click', e => {
  if (!e.target.closest('.th2, h3')) return;
  const c = e.target.closest('.card');
  if (!c) return;
  load(+c.dataset.i, true);
  $('reel').scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
  $('play').focus({preventScroll: true});
});

let drag = false;
const seek = e => { const r = bar.getBoundingClientRect(); seekTo((e.clientX - r.left) / r.width * total()); };
bar.addEventListener('pointerdown', e => { drag = true; bar.setPointerCapture(e.pointerId); seek(e); });
bar.addEventListener('pointermove', e => { if (drag) seek(e); });
bar.addEventListener('pointerup', () => { drag = false; });
bar.addEventListener('pointercancel', () => { drag = false; });
bar.addEventListener('keydown', e => {
  if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
  seekTo(now() + (e.key === 'ArrowRight' ? 5 : -5));
  e.preventDefault();
  e.stopPropagation();
});

/* arrow keys and space control the showreel, but only while it is on screen */
let reelVisible = false;
new IntersectionObserver(es => { reelVisible = es[es.length - 1].isIntersecting; }, {threshold: .4}).observe($('mon'));
document.addEventListener('keydown', e => {
  if (!reelVisible || e.ctrlKey || e.altKey || e.metaKey || e.shiftKey) return;
  if (e.target.closest('input,textarea,select,button,a,[role=slider]')) return;
  if (e.key === 'ArrowRight') load(cur + 1, playing);
  else if (e.key === 'ArrowLeft') load(cur - 1, playing);
  else if (e.key === ' ') toggle();
  else return;
  e.preventDefault();
});

load(0, false);
})();
