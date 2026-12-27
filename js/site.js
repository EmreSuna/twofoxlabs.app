/* twofoxlabs.app ana sayfası. Ölçüm ve çerez yok, çizilen resim tarayıcıdan çıkmaz. */
(() => {
  const $ = (i) => document.getElementById(i), sakin = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* ── mağaza bağlantıları: telefona göre sıra, reklam etiketi Play'e taşınır ── */
  const ua = navigator.userAgent, cihaz = /android/i.test(ua) ? 'android' : /iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1) ? 'ios' : '';
  const gelen = new URLSearchParams(location.search), etiket = new URLSearchParams();
  for (const a of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content']) if (gelen.get(a)) etiket.set(a, gelen.get(a));
  if (!etiket.has('utm_source')) { etiket.set('utm_source', 'site'); etiket.set('utm_campaign', 'ana-sayfa'); }
  document.querySelectorAll('a[data-m=android]').forEach((a) => { a.href += '&referrer=' + encodeURIComponent(etiket); });
  if (cihaz) document.querySelectorAll('.magaza').forEach((m) => {
    const bir = m.querySelector(`[data-m=${cihaz}]`), iki = m.querySelector(`a:not([data-m=${cihaz}])`);
    m.classList.add('sec'); iki.classList.add('iki'); iki.textContent = cihaz === 'ios' ? 'Android’de Google Play' : 'iPhone’da App Store'; m.prepend(bir);
  });
  const y = $('yapis').firstElementChild;
  y.href = cihaz ? document.querySelector(`a[data-m=${cihaz}]`).href : 'indir/?' + etiket; y.lastElementChild.textContent = cihaz === 'ios' ? 'App Store' : cihaz ? 'Google Play' : '';
  $('gercek').href = $('deneIndir').href = y.href;
  const gorunen = new Set(), goz = new IntersectionObserver((l) => { l.forEach((e) => gorunen[e.isIntersecting ? 'add' : 'delete'](e.target)); $('yapis').classList.toggle('var', !gorunen.size); });
  [document.querySelector('.giris'), document.querySelector('.son'), $('oyun')].forEach((e) => goz.observe(e));

  const K = window.Kukla; if (!K) return;
  const { poz, k, kis } = K, sin = Math.sin;
  $('cift').innerHTML = K.svg('ada', 'ada') + K.svg('can', 'can');
  $('can2').innerHTML = K.svg('canb', 'can'); $('can3').innerHTML = K.svg('canc', 'can'); $('ada2').innerHTML = K.svg('adab', 'ada');

  /* ── girişteki çift: martıya bakar, dokununca güler ── */
  let fare = null, gul = { ada: -9, can: -9 }, bak = 0;
  addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { fare = [e.clientX, e.clientY]; bak = performance.now(); } }, { passive: true });
  const kirp = (t, a) => { const u = (t + a) % 4.3; return u < .16 ? Math.max(.05, Math.abs(u - .08) / .08) : 1; };
  const SOZ = { ada: ['simidimi kaptı!', 'gülme ya', 'yardım etsene'], can: ['ben çağırmış\nolabilirim', 'çok hızlıydı ama', 'yarısını veririm'] }, sira = { ada: 0, can: 0 }, son = {};
  const konustur = (kim) => { const b = $('b-' + kim); b.textContent = SOZ[kim][sira[kim]++ % 3]; b.classList.add('var'); gul[kim] = performance.now() / 1000; clearTimeout(son[kim]); son[kim] = setTimeout(() => { b.classList.remove('var'); if (sakin) ciz(9e6); }, 2400); if (sakin) ciz(0); };
  ['ada', 'can'].forEach((kim) => $(kim).addEventListener('click', () => konustur(kim)));
  function ciz(ms) {
    const t = ms / 1000; let bx = [1.6, -1.6], by = [-1.6, -1.5];
    if (fare && ms - bak < 4000) { const r = $('cift').getBoundingClientRect(); [290, 914].forEach((x, i) => { bx[i] = kis((fare[0] - (r.left + r.width * x / 1206)) / 90, -2.4, 2.4); by[i] = kis((fare[1] - (r.top + r.height * .32)) / 90, -2.2, 2); }); }
    const ga = t - gul.ada < 2.2, gc = t - gul.can < 2.2, kah = Math.abs(sin(t * 11));
    poz('ada', { x: 290, y: 2587 + sin(t * 1.7) * 3, s: 6.25, don: -3 + sin(t * .9) * .8, kafa: ga ? -4 + kah * 3 : sin(t * .7) * 2.4, bakX: bx[0], bakY: by[0], goz: ga ? 'mutlu' : 'acik', ac: kirp(t, 0), buyuk: 1.12, kasY: ga ? 0 : -1.6, mc: ga ? 1 : .3, mw: ga ? 1.25 : .62, mo: ga ? .55 + kah * .4 : .62, yanak: .5 });
    poz('can', { x: 914, y: 2567 + sin(t * 1.5 + 1) * 3, s: 6.25, don: 4 + sin(t * .8 + 2) * .8, kafa: gc ? 5 - kah * 4 : 1 + sin(t * .8 + 1) * 2.2, bakX: bx[1], bakY: by[1], goz: gc ? 'mutlu' : 'acik', ac: kirp(t, 1.9), mc: 1, mw: gc ? 1.4 : 1.1, mo: gc ? .6 + kah * .5 : .28, dis: 1, yanak: .4 });
  }
  let acik = true; ciz(1000);
  if (!sakin) { new IntersectionObserver((l) => { acik = l[0].isIntersecting; if (acik) requestAnimationFrame(don); }).observe($('cift')); let calis = false; var don = (ms) => { if (calis) return; calis = true; const f = (z) => { if (!acik || document.hidden) { calis = false; return; } ciz(z); requestAnimationFrame(f); }; f(ms); }; document.addEventListener('visibilitychange', () => { if (!document.hidden && acik) requestAnimationFrame(don); }); setTimeout(() => konustur('ada'), 1500); setTimeout(() => konustur('can'), 3100); }
  poz('canc', { x: 48, y: 104, s: 1, bakX: -1, mc: 1, mw: .9 });
  poz('adab', { x: 48, y: 104, s: 1, bakX: -1.6, bakY: -.4, kafa: -4, mc: 1, mw: 1.1, mo: .3, dis: 1, kolR: [80, 52, 1, 17], yanak: .5 });

  /* ── çizim ── */
  const T = $('tuval'), g = T.getContext('2d'), RENK = [['#1F2A44', 'Lacivert'], ['#E03131', 'Kırmızı'], ['#E64980', 'Pembe'], ['#2F9BD8', 'Mavi']];
  let renk = RENK[0][0], n = null, dolu = false, kac = 0, hazir = 0, ilk = false;
  const kagit = () => { clearTimeout(hazir); g.fillStyle = '#FFE3EC'; g.fillRect(0, 0, 720, 720); dolu = false; $('oyun').classList.remove('basladi'); $('benim').hidden = false; $('sil').hidden = true; };
  const basla = () => { dolu = true; $('oyun').classList.add('basladi'); $('benim').hidden = true; $('sil').hidden = false; };
  RENK.forEach(([c, ad], i) => { const b = document.createElement('button'); b.className = 'renk'; b.style.setProperty('--c', c); b.setAttribute('aria-label', ad); b.setAttribute('aria-pressed', !i); b.onclick = () => { renk = c; [...$('renkler').children].forEach((x) => x.setAttribute('aria-pressed', x === b)); }; $('renkler').append(b); });
  const yer = (e) => { const r = T.getBoundingClientRect(); return [(e.clientX - r.left) * 720 / r.width, (e.clientY - r.top) * 720 / r.height]; };
  const cizgi = (a, b, c = renk, w = 17) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); };
  /* Kâğıdın üstünden ilk yukarı aşağı hareket sayfayı kaydırır, ondan sonra kâğıt hep çizer. */
  const isle = (e) => { if (!dolu) { basla(); cizgi(n, [n[0] + .1, n[1]]); } for (const z of e.getCoalescedEvents?.() ?? [e]) { const m = yer(z); cizgi(n, m); n = m; } };
  T.addEventListener('pointerdown', (e) => { ilk = !dolu; if (dolu) { e.preventDefault(); n = yer(e); cizgi(n, [n[0] + .1, n[1]]); } else n = yer(e); T.setPointerCapture(e.pointerId); });
  T.addEventListener('pointermove', (e) => { if (n) isle(e); });
  T.addEventListener('pointerup', (e) => { if (n) isle(e); n = null; }); T.addEventListener('pointercancel', () => { n = null; if (ilk) kagit(); $('oyun').classList.add('uyandi'); });
  $('sil').onclick = () => { kagit(); $('benim').focus({ preventScroll: true }); };
  /* hazır çizim: Can, domuz burnuyla */
  const daire = (x, y, a, b, c, w) => { let p = null; for (let i = 0; i <= 40; i++) { const u = i / 40 * 6.5 - 1.8, q = [x + Math.cos(u) * a * (1 + sin(i) * .02), y + sin(u) * b * (1 + Math.cos(i * 1.3) * .02)]; if (p) cizgi(p, q, c, w); p = q; } };
  const CIZ = [['d', 360, 390, 190, 210, '#1F2A44'], ['d', 150, 370, 42, 62, '#1F2A44'], ['d', 572, 366, 44, 64, '#1F2A44'], ['c', '#1F2A44', 210, 240, 224, 158, 268, 222, 296, 128, 336, 204, 370, 112, 404, 204, 452, 130, 470, 226, 520, 166, 520, 250], ['d', 282, 340, 56, 54, '#1F2A44'], ['d', 442, 340, 56, 54, '#1F2A44'], ['c', '#1F2A44', 338, 334, 386, 334], ['d', 286, 344, 9, 11, '#1F2A44'], ['d', 438, 344, 9, 11, '#1F2A44'], ['d', 362, 444, 66, 46, '#E64980'], ['d', 340, 444, 7, 13, '#E64980'], ['d', 386, 444, 7, 13, '#E64980'], ['c', '#1F2A44', 296, 536, 328, 520, 356, 542, 390, 522, 430, 538]];
  $('benim').onclick = () => { basla(); $('sil').focus({ preventScroll: true }); let i = 0; const f = () => { const c = CIZ[i++]; if (!c) return; if (c[0] === 'd') daire(...c.slice(1), 15); else for (let j = 2; j + 3 < c.length; j += 2) cizgi([c[j], c[j + 1]], [c[j + 2], c[j + 3]], c[1], 15); if (sakin) f(); else hazir = setTimeout(f, 75); }; f(); };
  const TEPKI = [['bu ben miyim', { goz: 'acik', buyuk: 1.2, mc: -.2, mw: .7, mo: .4, kasY: -2.4 }, { goz: 'mutlu', mw: 1.4, mo: .9, dis: 1 }], ['ekranımdan\nsilmem bunu', { goz: 'acik', buyuk: 1.15, mo: .5, mw: .7, kasY: -2 }, { goz: 'mutlu', mw: 1.2, mo: .3, yanak: .9 }], ['al sana\nben de çiziyorum', { goz: 'acik', kas: -14, mc: -.6, mw: .9 }, { goz: 'acik', kas: -10, mc: 1, mw: 1.2, mo: .4, dis: 1 }]];
  const BOS = ['boş kâğıt\nyollamışsın', { goz: 'acik', mc: 0, mw: .7, kasY: -1.5 }, { goz: 'acik', mc: -.5, mw: .8, kas: 10 }];
  const canPoz = (p, t = 0) => poz('canb', { x: 48, y: 104, s: 1, bakX: -.4, bakY: -1.8, mc: 1, ...p, kafa: (p.mo > .6 ? sin(t * 16) * 3 : sin(t * 2) * 1.5) });
  $('gonder').onclick = () => { clearTimeout(hazir);
    const [soz, ilk, sonra] = dolu ? TEPKI[kac++ % 3] : BOS, s = new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
    $('widget').src = T.toDataURL(); $('saat').textContent = $('saat2').textContent = s; $('oyun').classList.add('gitti'); canPoz(ilk); $('b-can2').classList.remove('var');
    setTimeout(() => { $('b-can2').textContent = soz; $('b-can2').classList.add('var'); $('tekrar').focus({ preventScroll: true }); if (sakin) return canPoz(sonra); const b = performance.now(); const f = (z) => { const t = (z - b) / 1000; canPoz(sonra, t); if (t < 6 && $('oyun').classList.contains('gitti')) requestAnimationFrame(f); }; requestAnimationFrame(f); }, 1150);
  };
  $('tekrar').onclick = () => { $('oyun').classList.remove('gitti'); $('b-can2').classList.remove('var'); kagit(); $('gonder').focus({ preventScroll: true }); };
  kagit(); canPoz({});

  /* ── harita ── */
  const ANI = [[56, 75.5, 'Moda Sahili · 26 Mayıs 2026', 'Martı simidimi kaptı', 'Can gülmekten yardım edemedi.', 'can', 'Martıyı ben çağırmış olabilirim.'], [49, 56, 'Kadıköy İskelesi · 21 Eylül 2024', 'Vapurda ilk öpücük', 'Çaylar soğudu, kimse fark etmedi.', 'ada', 'Ben fark ettim, söylemedim.'], [15, 27, 'Karaköy · 24 Nisan 2026', 'Yağmurda yürüyüş', 'Şemsiyeyi evde unuttuk.', 'can', 'Unutmadık, sen “yağmaz” dedin.']];
  const sec = (i) => { const [, , yr, ad, not, kim, ek] = ANI[i]; [...$('igneler').querySelectorAll('.igne')].forEach((b, j) => b.setAttribute('aria-pressed', i === j)); $('ani').innerHTML = `<p class="yer">${yr}</p><h3>${ad}</h3><p>${not}</p><div class="ek"><svg class="yuz" viewBox="18 14 60 60" aria-hidden="true">${K.svg('ek', kim)}</svg><span><b>${kim === 'can' ? 'Can' : 'Ada'} ekledi</b>${ek}</span></div>`; ekPoz(kim); };
  const ekPoz = () => { const e = $('ek'); e.id = 'ek' + ++ekPoz.n; e.innerHTML = e.innerHTML.replaceAll('ekag', e.id + 'ag'); poz(e.id, { x: 48, y: 104, s: 1, mc: 1 }); }; ekPoz.n = 0;
  ANI.forEach(([x, yy, yr, ad], i) => { const b = document.createElement('button'); b.className = 'igne'; b.style.left = x + '%'; b.style.top = yy + '%'; b.setAttribute('aria-label', ad + ', ' + yr); b.innerHTML = '<svg viewBox="0 0 40 50"><path d="M20 49C20 49 37 31 37 18.500A17 17 0 0 0 3 18.500C3 31 20 49 20 49Z" fill="#1A6A9E" stroke="#fff" stroke-width="3"/><path transform="translate(20 19) scale(8)" fill="#fff" d="M0 .95C-.35 .7-1 .25-1-.3-1-.65-.75-.9-.45-.9-.25-.9-.08-.8 0-.62.08-.8.25-.9.45-.9.75-.9 1-.65 1-.3 1 .25.35.7 0 .95Z"/></svg>'; b.onclick = () => sec(i); $('igneler').append(b); });
  sec(1);

  /* ── soru ── */
  document.querySelectorAll('.secenek button').forEach((b, _, hepsi) => { b.onclick = () => { hepsi.forEach((x) => x.setAttribute('aria-pressed', x === b)); if ($('soru').classList.contains('acildi')) return; $('soru').classList.add('acildi'); $('cevap').innerHTML = '<b>Can</b>Gerilim. “Neyin var” diyorum, “bir şey yok” diyorsun.'; poz('canc', { x: 48, y: 104, s: 1, bakX: -1.8, kas: 9, kasY: -1.5, mc: -.2, mw: .8, ter: .3 }); }; });

  /* ── 14 Şubat sayacı ── */
  const say = () => { const s = new Date(); let h = new Date(s.getFullYear(), 1, 14, 9); if (h <= s) h = new Date(s.getFullYear() + 1, 1, 14, 9); const d = Math.floor((h - s) / 6e4);
    if (d > 90 * 1440) { $('mektup').textContent = 'Mektubunu yaz, yıldönümü sabahı açılsın'; $('sayim').hidden = $('kala').hidden = true; return; }
    [Math.floor(d / 1440), Math.floor(d / 60) % 24, d % 60].forEach((v, i) => { $('sayim').children[i].firstChild.textContent = v; }); }; say(); setInterval(say, 15e3);

  /* ── çark ve kronometre ── */
  const YEMEK = ['Lahmacun', 'Pizza', 'Mantı', 'Köfte', 'Sushi', 'Makarna'], CR = ['#C2410C', '#9A6700', '#1F7A54', '#1A6A9E', '#6741C4', '#C2255C']; let aci = 0;
  $('cark').innerHTML = `<svg viewBox="-50 -50 100 100">${YEMEK.map((_, i) => { const a = (i * 60 - 120) * Math.PI / 180, b = a + Math.PI / 3; return `<path d="M0 0L${46 * Math.cos(a)} ${46 * sin(a)}A46 46 0 0 1 ${46 * Math.cos(b)} ${46 * sin(b)}Z" fill="${CR[i]}"/><text transform="rotate(${i * 60 - 90}) translate(42 2.8)" text-anchor="end">${YEMEK[i]}</text>`; }).join('')}<circle r="46" fill="none" stroke="#fff" stroke-width="5"/><circle r="7" fill="#fff"/></svg>`;
  let doner = false; $('cark').onclick = () => { if (doner) return; doner = true; const i = Math.floor(Math.random() * 6); aci = Math.ceil(aci / 360) * 360 + 1440 - i * 60 + (Math.random() * 40 - 20); $('cark').firstElementChild.style.transform = `rotate(${aci}deg)`; $('carkSonuc').textContent = '…'; setTimeout(() => { $('carkSonuc').textContent = YEMEK[i] + ' yiyorsunuz'; doner = false; }, sakin ? 0 : 2500); };
  if (!sakin) { let s = 6492; setInterval(() => { if (document.hidden) return; s++; $('krono').textContent = `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }, 1000); }
})();
