/* Vrtić Bonum: ponašanje stranice */
(function () {
'use strict';
/* Bonum: zaglavlje (meni na telefonu) i prozor "Zakažite posjetu". Ostalo je u dijelu ispod, preuzeto iz dizajna. */
var FORM_ENDPOINT = ''; // npr. 'https://formspree.io/f/xxxxxxxx'; prazno = otvara se e-mail s pripremljenom porukom
var FORM_TO = 'info@vrticbonum.org';
var FORM_TEL = '033 565 255';
var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
var pageLogic = null; // instanca iz dizajna (ima lenis)

(function header() {
  var hd = $('.vr-hd'), tg = $('.vr-hd__toggle');
  if (!hd || !tg) return;
  var ico = { menu: tg.querySelector('svg') ? tg.querySelector('svg').outerHTML : '', close: tg.getAttribute('data-ico-close') || '' };
  var set = function (open) {
    hd.classList.toggle('is-open', open);
    tg.setAttribute('aria-expanded', open ? 'true' : 'false');
    tg.innerHTML = (open ? ico.close : ico.menu) + '<span>' + (open ? 'Zatvori' : 'Meni') + '</span>';
  };
  tg.addEventListener('click', function () { set(!hd.classList.contains('is-open')); });
  $$('.vr-hd__nav a').forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && hd.classList.contains('is-open')) { set(false); tg.focus(); } });
})();

(function booking() {
  var ov = $('#posjeta'), dlg = $('.vz-dlg'), form = $('#vz-form'), okBox = $('#vz-ok');
  if (!ov || !form) return;
  var LONG = ['nedjelja', 'ponedjeljak', 'utorak', 'srijeda', 'četvrtak', 'petak', 'subota'];
  var ACC = ['nedjelju', 'ponedjeljak', 'utorak', 'srijedu', 'četvrtak', 'petak', 'subotu'];
  var SHORT = ['Ned', 'Pon', 'Uto', 'Sri', 'Čet', 'Pet', 'Sub'];
  var TIMES = ['09:00', '11:00', '15:00', '16:30'];
  var SITES = [
    { key: 'bonum', label: 'Bonum', area: 'Ciglane', long: 'Vrtić Bonum, Alipašina 22a, Ciglane' },
    { key: 'blago', label: 'Skriveno Blago', area: 'Stup', long: 'Vrtić Skriveno Blago, Ismeta Alajbegovića Šerbe 51, Stup' },
    { key: 'vrtuljak', label: 'Vrtuljak', area: 'Novi Grad', long: 'Vrtić Vrtuljak, Semira Frašte bb, Novi Grad' }
  ];
  var AGES = [
    { key: '0', label: 'do 1 g.', long: 'do godinu dana' }, { key: '1', label: '1–2 g.', long: 'jedna do dvije godine' },
    { key: '2', label: '2–3 g.', long: 'dvije do tri godine' }, { key: '3', label: '3–4 g.', long: 'tri do četiri godine' },
    { key: '4', label: '4–5 g.', long: 'četiri do pet godina' }, { key: '5', label: '5–6 g.', long: 'pet do šest godina' }
  ];
  var st, days = [], opener = null;
  var fresh = function () { return { kind: 'upis', site: '', dan: '', vrijeme: '', dob: '', tried: false }; };
  st = fresh();

  function buildDays() {
    days = [];
    var d0 = new Date(); d0.setHours(12, 0, 0, 0);
    var last = new Date(d0.getTime()); last.setDate(last.getDate() + 15);
    for (;;) {
      d0.setDate(d0.getDate() + 1);
      if (d0.getTime() > last.getTime()) break;
      var w = d0.getDay();
      if (w > 0 && w < 6) {
        var date = d0.getDate() + '.' + (d0.getMonth() + 1) + '.';
        days.push({ key: d0.getFullYear() + '-' + (d0.getMonth() + 1) + '-' + d0.getDate(), short: SHORT[w], date: date, long: LONG[w] + ', ' + date, acc: ACC[w] + ', ' + date });
      }
    }
  }
  function chip(html, label, pressed, onclick) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'chip';
    b.setAttribute('aria-pressed', pressed ? 'true' : 'false');
    if (label) b.setAttribute('aria-label', label);
    b.innerHTML = html;
    b.addEventListener('click', onclick);
    return b;
  }
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  function renderChips() {
    var v = $('.chips--v', form), d = $('.chips--d', form), t = $('.chips--t', form), a = $('.chips--a', form);
    [v, d, t, a].forEach(function (x) { x.innerHTML = ''; });
    SITES.forEach(function (x) { v.appendChild(chip('<span>' + esc(x.label) + '</span><span class="chip-d">' + esc(x.area) + '</span>', x.long, x.key === st.site, function () { st.site = x.key; renderChips(); validate(); })); });
    days.forEach(function (x) { d.appendChild(chip('<span class="chip-d">' + x.short + '</span><span>' + x.date + '</span>', x.long, x.key === st.dan, function () { st.dan = x.key; renderChips(); validate(); })); });
    TIMES.forEach(function (x) { t.appendChild(chip(x, '', x === st.vrijeme, function () { st.vrijeme = x; renderChips(); validate(); })); });
    AGES.forEach(function (x) { a.appendChild(chip(esc(x.label), x.long, x.key === st.dob, function () { st.dob = x.key; renderChips(); validate(); })); });
  }
  function setKind(k) {
    st.kind = k;
    $$('.kind', form).forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-kind') === k ? 'true' : 'false'); });
    var kid = $('.vz-kid', form); kid.hidden = k !== 'upis';
    $('#vz-cta').textContent = k === 'upis' ? 'Zakažite posjetu' : 'Zakažite razgovor';
    if (st.tried) validate();
  }
  var val = function (id) { return (document.getElementById(id).value || '').trim(); };
  var okName = function (v) { return v.length >= 2; };
  var okPhone = function (v) { return v.replace(/\D/g, '').length >= 8; };
  var okMail = function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); };
  function mark(id, bad) {
    var el = document.getElementById(id), wrap = el.closest('.vr-field'), err = wrap.querySelector('.vr-field__err');
    wrap.classList.toggle('has-error', bad);
    if (el.tagName === 'INPUT') el.setAttribute('aria-invalid', bad ? 'true' : 'false');
    if (err) err.hidden = !bad;
  }
  function showErr(sel, bad) { var e = $(sel, form); if (e) e.hidden = !bad; }
  function validate() {
    var kid = st.kind === 'upis';
    var r = { ime: okName(val('vz-ime')), tel: okPhone(val('vz-tel')), mail: okMail(val('vz-mail')), dijete: !kid || okName(val('vz-dijete')), dob: !kid || !!st.dob, site: !!st.site, dan: !!st.dan, vrijeme: !!st.vrijeme, cb: document.getElementById('vz-cb').checked };
    var all = r.ime && r.tel && r.mail && r.dijete && r.dob && r.site && r.dan && r.vrijeme && r.cb;
    if (st.tried) {
      mark('vz-ime', !r.ime); mark('vz-tel', !r.tel); mark('vz-mail', !r.mail);
      if (kid) mark('vz-dijete', !r.dijete);
      showErr('.err-dob', kid && !r.dob); showErr('.err-site', !r.site); showErr('.err-dan', !r.dan); showErr('.err-vrijeme', !r.vrijeme);
      var cb = document.getElementById('vz-cb');
      cb.closest('.vr-field').classList.toggle('has-error', !r.cb);
      cb.setAttribute('aria-invalid', r.cb ? 'false' : 'true');
      showErr('.err-cb', !r.cb);
      $('.vz-sum', form).hidden = all;
    }
    return all;
  }
  function lenisStop() { if (pageLogic && pageLogic.lenis) pageLogic.lenis.stop(); }
  function lenisGo() { if (pageLogic && pageLogic.lenis && !document.querySelector('dialog[open]')) pageLogic.lenis.start(); }
  function openDialog(from) {
    opener = from || document.activeElement;
    buildDays(); renderChips(); setKind(st.kind);
    ov.classList.add('is-open'); ov.setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('vz-lock');
    lenisStop();
    ov.scrollTop = 0;
    var g = window.gsap;
    if (g && !reduceMotion) {
      g.fromTo(dlg, { y: 32, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: 'power3.out', clearProps: 'transform,opacity' });
      g.fromTo('.vz-sc', { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power1.out', clearProps: 'opacity' });
      var f = $$('.vz-dlg .fm > *');
      if (f.length && okBox.hidden) g.fromTo(f, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out', stagger: 0.035, delay: 0.12, clearProps: 'transform,opacity' });
    }
    setTimeout(function () { var el = document.getElementById(okBox.hidden ? 'vz-ime' : 'vz-ok-btn'); if (el && el.focus) el.focus({ preventScroll: true }); }, 80);
  }
  function closeDialog() {
    if (!ov.classList.contains('is-open')) return;
    ov.classList.remove('is-open'); ov.setAttribute('aria-hidden', 'true');
    document.documentElement.classList.remove('vz-lock');
    lenisGo();
    if (opener && opener.focus) opener.focus({ preventScroll: true });
    if (!okBox.hidden) resetForm();
  }
  function resetForm() {
    form.reset(); st = fresh();
    $$('.vr-field__err', form).forEach(function (e) { e.hidden = true; });
    $$('.has-error', form).forEach(function (e) { e.classList.remove('has-error'); });
    $('.vz-sum', form).hidden = true;
    okBox.hidden = true; form.hidden = false; dlg.classList.remove('is-sent');
    buildDays(); renderChips(); setKind('upis');
  }
  function showThanks(mode) {
    var chosen = days.filter(function (x) { return x.key === st.dan; })[0];
    var site = SITES.filter(function (x) { return x.key === st.site; })[0];
    var age = AGES.filter(function (x) { return x.key === st.dob; })[0];
    var name = val('vz-ime').split(/\s+/)[0];
    var when = (chosen ? chosen.acc : '') + ' u ' + st.vrijeme + ', vrtić ' + (site ? site.label : '');
    if (mode === 'mailto') {
      $('#vz-th').textContent = 'Skoro gotovo, ' + name + '!';
      $('#vz-when').textContent = 'Otvorio se vaš e-mail program s pripremljenom porukom. Pošaljite je da zaprimimo termin: ' + when + '.';
      $('#vz-sub').textContent = 'Ako se ništa nije otvorilo, pišite nam na ' + FORM_TO + ' ili nazovite ' + FORM_TEL + '.';
    } else {
      $('#vz-th').textContent = 'Hvala, ' + name + '!';
      $('#vz-when').textContent = 'Čekamo vas u ' + when + '.';
      $('#vz-sub').textContent = st.kind === 'upis'
        ? 'Nazvat ćemo vas na ' + val('vz-tel') + ' da potvrdimo termin. Dolazite s djetetom: ' + val('vz-dijete') + ' (' + (age ? age.label : '') + ').'
        : 'Nazvat ćemo vas na ' + val('vz-tel') + ' da potvrdimo termin. Dijete ne mora doći na informativni razgovor.';
    }
    form.hidden = true; okBox.hidden = false; dlg.classList.add('is-sent');
    var g = window.gsap;
    if (g && !reduceMotion) {
      g.fromTo('.ok-ic', { scale: 0, rotate: -25 }, { scale: 1, rotate: 0, duration: 0.7, ease: 'back.out(2)', clearProps: 'transform' });
      g.fromTo('.vz-dlg .ok > *:not(.ok-ic)', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', stagger: 0.08, delay: 0.2, clearProps: 'transform,opacity' });
    }
    var b = document.getElementById('vz-ok-btn'); if (b) b.focus({ preventScroll: true });
  }
  function submitForm(e) {
    e.preventDefault();
    st.tried = true;
    if (!validate()) { var bad = $('.has-error input, .has-error textarea', form); if (bad) bad.focus(); return; }
    var chosen = days.filter(function (x) { return x.key === st.dan; })[0];
    var site = SITES.filter(function (x) { return x.key === st.site; })[0];
    var age = AGES.filter(function (x) { return x.key === st.dob; })[0];
    var kid = st.kind === 'upis';
    var data = { vrsta: kid ? 'Upis djeteta' : 'Informativni razgovor', vrtic: site.long, ime: val('vz-ime'), telefon: val('vz-tel'), email: val('vz-mail'), dijete: kid ? val('vz-dijete') + ' (' + age.label + ')' : '', dan: chosen.long, vrijeme: st.vrijeme, pitanje: val('vz-nap') };
    if (FORM_ENDPOINT) {
      var btn = $('button[type=submit]', form); btn.disabled = true;
      var fd = new FormData(); Object.keys(data).forEach(function (k) { fd.append(k, data[k]); });
      fetch(FORM_ENDPOINT, { method: 'POST', body: fd, headers: { Accept: 'application/json' } })
        .then(function (r) { btn.disabled = false; if (r.ok) showThanks('sent'); else throw new Error('x'); })
        .catch(function () { btn.disabled = false; var s = $('.vz-sum', form); s.hidden = false; s.textContent = 'Slanje nije uspjelo. Pokušajte ponovo ili nas nazovite na ' + FORM_TEL + '.'; });
      return;
    }
    var body = 'Dogovor posjete vrtiću Bonum\r\n\r\n' + 'Vrsta: ' + data.vrsta + '\r\nVrtić: ' + data.vrtic + '\r\n' +
      'Roditelj: ' + data.ime + '\r\nTelefon: ' + data.telefon + '\r\nE-mail: ' + data.email + '\r\n' +
      (data.dijete ? 'Dijete: ' + data.dijete + '\r\n' : '') + 'Termin: ' + data.dan + ' u ' + data.vrijeme + '\r\n' +
      (data.pitanje ? 'Pitanje: ' + data.pitanje + '\r\n' : '') + '\r\nSlažem se da me vrtić nazove radi potvrde termina.';
    window.location.href = 'mailto:' + FORM_TO + '?subject=' + encodeURIComponent('Dogovor posjete: ' + (data.dijete || data.ime)) + '&body=' + encodeURIComponent(body);
    showThanks('mailto');
  }
  form.addEventListener('submit', submitForm);
  form.addEventListener('input', function () { if (st.tried) validate(); });
  form.addEventListener('change', function () { if (st.tried) validate(); });
  $$('.kind', form).forEach(function (b) { b.addEventListener('click', function () { setKind(b.getAttribute('data-kind')); }); });
  $('.vz-sc').addEventListener('click', closeDialog);
  $('.vz-x').addEventListener('click', closeDialog);
  $('#vz-ok-btn').addEventListener('click', function () { resetForm(); document.getElementById('vz-ime').focus(); });
  document.addEventListener('keydown', function (e) {
    if (!ov.classList.contains('is-open')) return;
    if (e.key === 'Escape') { e.preventDefault(); closeDialog(); return; }
    if (e.key === 'Tab') {
      var f = $$('button:not([disabled]), input, textarea, a[href]', dlg).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  window.__openBooking = openDialog;
  if (location.hash === '#posjeta') setTimeout(function () { openDialog(null); }, 300);
})();

/* ---- preuzeto iz dizajna (design/Main.dc.html): animacije, jelovnik, lokacije, obavijest ---- */
class DCLogic { constructor() { this.state = {}; this.props = {}; } setState(o) { Object.assign(this.state, o); } }
class Component extends DCLogic {
  componentDidMount() {
    this._click = (e) => {
      const path = (e.composedPath && e.composedPath()) || [];
      let hit = false;
      for (let i = 0; i < path.length; i++) {
        const n = path[i];
        if (n && n.tagName === 'A' && n.getAttribute && n.getAttribute('href') === '#posjeta') { hit = true; break; }
      }
      if (!hit) {
        if (!this.lenis) return;
        for (let j = 0; j < path.length; j++) {
          const a = path[j];
          const h = a && a.tagName === 'A' && a.getAttribute ? a.getAttribute('href') : '';
          if (h && h.length > 1 && h.charAt(0) === '#') {
            const el = document.getElementById(h.slice(1));
            if (el) { e.preventDefault(); this.lenis.scrollTo(el, { offset: -72, duration: 1.2 }); }
            return;
          }
        }
        return;
      }
      e.preventDefault();
      this.openAt(e);
    };
    this._key = (e) => {
      if (e.key === 'Escape' && this.state && this.state.bkOpenDlg) this.setState({ bkOpenDlg: false });
    };
    document.addEventListener('click', this._click);
    this.initMotion();
    this.initFood();
    this.initLocs();
    this.initNotice('combo');
    this.initNm('scroll');
    document.addEventListener('keydown', this._key);
  }
  componentWillUnmount() {
    document.removeEventListener('click', this._click);
    document.removeEventListener('keydown', this._key);
    document.documentElement.classList.remove('vz-lock');
    if (this._fd) { this._fd.call(this); this._fd = null; }
    if (this._lc) { this._lc.call(this); this._lc = null; }
    if (this._nm) { this._nm.call(this); this._nm = null; }
    if (this._nt) { this._nt.call(this); this._nt = null; }
    if (this.lenis) { this.lenis.destroy(); this.lenis = null; }
    if (window.gsap && this._tick) window.gsap.ticker.remove(this._tick);
    if (window.gsap && this._mq) window.gsap.ticker.remove(this._mq);
    if (this._arm && this._armEv) this._armEv.forEach((n) => window.removeEventListener(n, this._arm));
    if (window.ScrollTrigger) window.ScrollTrigger.getAll().forEach((t) => t.kill());
    if (this._bar2 && this._bar2.parentNode) this._bar2.parentNode.removeChild(this._bar2);
  }

  initFood() {
    var d = document, w = window;
    if (!d.querySelector('.fl')) return;
    var $ = function (s) { return d.querySelector(s); };
    var $$ = function (s) { return [].slice.call(d.querySelectorAll('.fl ' + s)); };
    var reduce = !!(w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var wants = !reduce, cur = 0, DUR = 4500, timer = null, ro = null;
    var sync = function () {
      var root = $('.fl'), b = $('.fl-play');
      if (root) root.classList.toggle('is-on-play', wants);
      if (b) b.setAttribute('aria-label', wants ? 'Zaustavite listanje slika' : 'Pokrenite listanje slika');
    };
    var show = function (i) {
      var im = $$('.fl-img');
      if (!im.length) return;
      cur = (i + im.length) % im.length;
      im.forEach(function (el, k) {
        var on = k === cur;
        el.classList.toggle('is-on', on);
        el.setAttribute('aria-hidden', on ? 'false' : 'true');
      });
    };
    var loop = function () {
      timer = setTimeout(function () {
        var root = $('.fl');
        if (root && wants) {
          var r = root.getBoundingClientRect();
          if (r.bottom > 0 && r.top < (w.innerHeight || 900)) show(cur + 1);
        }
        loop();
      }, DUR);
    };
    var eq = function () {
      var m = $$('.fl-ml'), mx = 0;
      m.forEach(function (x) { x.style.minHeight = '0'; });
      m.forEach(function (x) { mx = Math.max(mx, x.offsetHeight); });
      m.forEach(function (x) { x.style.minHeight = mx + 'px'; });
    };
    this._fdClick = function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      if (t.closest('.fl-play')) { wants = !wants; sync(); return; }
      var h = t.closest('.fl-dh');
      if (!h) return;
      var li = h.closest('.fl-day'), was = li.classList.contains('is-open');
      $$('.fl-day').forEach(function (dy) {
        dy.classList.remove('is-open');
        var b = dy.querySelector('.fl-dh');
        if (b) b.setAttribute('aria-expanded', 'false');
      });
      if (!was) { li.classList.add('is-open'); h.setAttribute('aria-expanded', 'true'); }
    };
    d.addEventListener('click', this._fdClick);
    this._fdRes = function () { eq(); };
    w.addEventListener('resize', this._fdRes);
    eq();
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(eq);
    if (w.ResizeObserver) {
      var root = $('.fl'), lw = 0;
      ro = new ResizeObserver(function (es) {
        var nw = Math.round(es[0].contentRect.width);
        if (nw !== lw) { lw = nw; eq(); }
      });
      ro.observe(root);
    }
    sync();
    loop();
    this._fd = function () {
      clearTimeout(timer);
      d.removeEventListener('click', this._fdClick);
      w.removeEventListener('resize', this._fdRes);
      if (ro) ro.disconnect();
    };
  }

  initLocs() {
    var d = document;
    var pick = function (t) {
      var tabs = [].slice.call(d.querySelectorAll('.lcc-tab')), i = tabs.indexOf(t);
      if (i < 0) return;
      tabs.forEach(function (b, k) {
        b.setAttribute('aria-selected', k === i ? 'true' : 'false');
        b.setAttribute('tabindex', k === i ? '0' : '-1');
      });
      var a = d.getElementById('lcc-addr'); if (a) a.textContent = t.getAttribute('data-addr');
      var c = d.getElementById('lcc-cta'); if (c) c.setAttribute('href', t.getAttribute('data-href'));
      var b2 = d.getElementById('lcc-body'); if (b2) b2.setAttribute('aria-labelledby', t.id);
      [].slice.call(d.querySelectorAll('.lcm-img')).forEach(function (im, k) {
        im.classList.toggle('is-on', k === i);
        im.setAttribute('aria-hidden', k === i ? 'false' : 'true');
      });
      var p = d.querySelector('.mapp');
      if (p) { p.style.left = t.getAttribute('data-px') + '%'; p.style.top = t.getAttribute('data-py') + '%'; }
    };
    this._lcClick = function (e) {
      var t = e.target && e.target.closest ? e.target.closest('.lcc-tab') : null;
      if (t) pick(t);
    };
    this._lcKey = function (e) {
      var t = e.target && e.target.closest ? e.target.closest('.lcc-tab') : null;
      if (!t) return;
      var all = [].slice.call(d.querySelectorAll('.lcc-tab')), i = all.indexOf(t), n = -1;
      if (e.key === 'ArrowRight') n = (i + 1) % all.length;
      else if (e.key === 'ArrowLeft') n = (i - 1 + all.length) % all.length;
      if (n < 0) return;
      e.preventDefault(); all[n].focus(); pick(all[n]);
    };
    d.addEventListener('click', this._lcClick);
    d.addEventListener('keydown', this._lcKey);
    this._lc = function () {
      d.removeEventListener('click', this._lcClick);
      d.removeEventListener('keydown', this._lcKey);
    };
  }



  initNotice(mode) {
    mode = mode || 'bell';
    const dlg = document.getElementById('nt-dlg');
    if (!dlg || typeof dlg.showModal !== 'function') return;
    const pg = document.querySelector('.pg');
    const ICON = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 9a6 6 0 0112 0c0 5 2 6.5 2 6.5H4S6 14 6 9z"></path><path d="M10 19a2 2 0 004 0"></path></svg>';
    const mk = (cls) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'nt-open ' + cls;
      b.setAttribute('aria-haspopup', 'dialog');
      b.setAttribute('aria-label', 'Obavijest za roditelje: Novogodišnja smicalica');
      b.innerHTML = ICON + '<span class="nt-lb">Obavijest</span><span class="nt-dot" aria-hidden="true"></span>';
      return b;
    };
    let tries = 0, raf = 0, placed = false, timer = 0, ro = null;
    const place = () => {
      if (placed) return true;
      const bar = document.querySelector('.vr-hd__bar');
      const tg = bar && bar.querySelector('.vr-hd__toggle');
      const nav = bar && bar.querySelector('.vr-hd__nav');
      if (!tg || !nav) return false;
      tg.insertAdjacentElement('beforebegin', mk('nt-ph'));
      const cta = nav.querySelector('.vr-btn');
      const d = mk('nt-dk');
      if (cta) nav.insertBefore(d, cta); else nav.appendChild(d);
      placed = true;
      return true;
    };
    if (mode === 'bell' || mode === 'combo') {
      const poll = () => { if (place() || ++tries > 180) return; raf = requestAnimationFrame(poll); };
      poll();
    }
    const banner = document.querySelector('.nb');
    const setH = () => { if (pg) pg.style.setProperty('--nbh', ((banner && banner.isConnected) ? banner.offsetHeight : 0) + 'px'); };
    if (banner) {
      setH();
      if (window.ResizeObserver) { ro = new ResizeObserver(setH); ro.observe(banner); }
    }
    const pop = document.getElementById('np');
    let popShown = false, popDone = false;
    const hidePop = () => { popDone = true; try { if (pop && pop.matches(':popover-open')) pop.hidePopover(); } catch (_) {} };
    const openIt = () => { if (!dlg.open) { hidePop(); dlg.showModal(); dlg.scrollTop = 0; dlg.focus({ preventScroll: true }); if (this.lenis) this.lenis.stop(); } };
    const onScroll = () => {
      if (!pop || popShown || popDone || dlg.open || typeof pop.showPopover !== 'function') return;
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      if (y > window.innerHeight * 0.8) { popShown = true; try { pop.showPopover(); } catch (_) {} }
    };
    if (pop) window.addEventListener('scroll', onScroll, { passive: true });
    if (mode === 'auto') timer = setTimeout(openIt, 1200);
    const onClick = (e) => {
      const t = e.target;
      if (!t || !t.closest) return;
      if (t.closest('.nt-open, .nt-go, .np-go')) { e.preventDefault(); openIt(); return; }
      if (t.closest('[data-np-close]')) { hidePop(); return; }
      if (banner && t.closest('[data-nb-close]')) { banner.remove(); setH(); return; }
      if (dlg.open && (t === dlg || t.closest('[data-nt-close]'))) dlg.close();
    };
    const onClose = () => { if (this.lenis) this.lenis.start(); };
    document.addEventListener('click', onClick);
    dlg.addEventListener('close', onClose);
    this._nt = () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      if (ro) ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('click', onClick);
      dlg.removeEventListener('close', onClose);
      document.querySelectorAll('.nt-open').forEach((b) => b.remove());
    };
  }

  initNm(mode) {
    const dlg = document.getElementById('nm');
    const paper = document.getElementById('nt-dlg');
    if (!dlg) return;
    let done = false;
    const lenisOn = () => { if (this.lenis && !(paper && paper.open)) this.lenis.start(); };
    const open = () => {
      if (done || dlg.open || (paper && paper.open) || typeof dlg.showModal !== 'function') return;
      done = true;
      try { dlg.showModal(); dlg.scrollTop = 0; dlg.focus({ preventScroll: true }); if (this.lenis) this.lenis.stop(); } catch (_) {}
    };
    const close = () => { if (dlg.open) dlg.close(); };
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      if (y > window.innerHeight * 0.8) open();
    };
    const onClick = (e) => {
      const t = e.target;
      if (!t || !t.closest) return;
      if (t.closest('.nm-go')) {
        e.preventDefault(); close();
        if (paper && !paper.open) { try { paper.showModal(); paper.scrollTop = 0; paper.focus({ preventScroll: true }); if (this.lenis) this.lenis.stop(); } catch (_) {} }
        return;
      }
      if (t.closest('[data-nm-close]') || t === dlg) close();
    };
    const onClose = () => lenisOn();
    document.addEventListener('click', onClick);
    dlg.addEventListener('close', onClose);
    let tm = 0;
    if (mode === 'scroll') window.addEventListener('scroll', onScroll, { passive: true });
    else tm = setTimeout(open, 300);
    this._nm = () => {
      clearTimeout(tm);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('click', onClick);
      dlg.removeEventListener('close', onClose);
    };
  }

  loadScript(src) {
    return new Promise((res) => {
      const s = document.createElement('script');
      s.src = src;
      s.onload = () => res(true);
      s.onerror = () => res(false);
      document.head.appendChild(s);
    });
  }
  initMotion() {
    this._reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (this._reduce || this._motion) return;
    this._motion = true;
    const h1 = document.querySelector('.hro-copy .h1');
    this._h1 = h1;
    this._h1w = this.splitMask(h1);
    if (this._h1w.length) { h1.classList.add('mk-pre'); setTimeout(() => { if (h1.classList.contains('mk-pre')) h1.classList.remove('mk-pre'); }, 4000); }
    const libs = [['gsap', 'assets/js/vendor/gsap.min.js'], ['ScrollTrigger', 'assets/js/vendor/ScrollTrigger.min.js'], ['Lenis', 'assets/js/vendor/lenis.min.js']];
    const next = (i) => {
      if (i >= libs.length) return Promise.resolve();
      if (window[libs[i][0]]) return next(i + 1);
      return this.loadScript(libs[i][1]).then(() => next(i + 1));
    };
    next(0).then(() => {
      if (window.gsap && window.ScrollTrigger) this.runMotion();
    });
  }
  splitMask(h) {
    if (!h || h.getAttribute('data-mk')) return [];
    const label = (h.textContent || '').replace(/\s+/g, ' ').trim();
    if (!label) return [];
    const doc = document, out = [], nodes = [];
    const walker = doc.createTreeWalker(h, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach((t) => {
      if (!t.nodeValue.trim()) return;
      const frag = doc.createDocumentFragment();
      t.nodeValue.split(/(\s+)/).forEach((p) => {
        if (!p) return;
        if (/^\s+$/.test(p)) { frag.appendChild(doc.createTextNode(p)); return; }
        const w = doc.createElement('span');
        w.className = 'mk-w';
        w.setAttribute('aria-hidden', 'true');
        const i = doc.createElement('span');
        i.className = 'mk-i';
        i.textContent = p;
        w.appendChild(i);
        frag.appendChild(w);
        out.push(i);
      });
      t.parentNode.replaceChild(frag, t);
    });
    h.setAttribute('aria-label', label);
    h.setAttribute('data-mk', '1');
    return out;
  }
  runMotion() {
    const gsap = window.gsap;
    const ST = window.ScrollTrigger;
    gsap.registerPlugin(ST);
    const q = (s) => Array.prototype.slice.call(document.querySelectorAll(s));
    const done = (els) => () => els.forEach((e) => { e.style.transition = ''; e.style.transform = ''; e.style.opacity = ''; });
    const lift = (els, o) => {
      els.forEach((e) => { e.style.transition = 'none'; });
      return gsap.fromTo(els, { y: o.y, opacity: 0, scale: o.scale || 1 }, { y: 0, opacity: 1, scale: 1, duration: o.d || 0.8, ease: 'power3.out', stagger: o.s || 0, delay: o.delay || 0, overwrite: true, onComplete: done(els) });
    };

    // 1) Pri učitavanju: samo hero (uvijek u vidnom polju). Ništa drugo se ne skriva unaprijed.
    const hero = [].concat(q('.hro-eb'), this._h1w && this._h1w.length ? [] : q('.hro-copy .h1'), q('.hro-copy .lead'), q('.hro-copy .btns > *'));
    if (hero.length) lift(hero, { y: 28, s: 0.09, delay: 0.1 });
    if (this._h1w && this._h1w.length) {
      gsap.set(this._h1w, { yPercent: 110 });
      this._h1.classList.remove('mk-pre');
      gsap.to(this._h1w, { yPercent: 0, duration: 1, ease: 'power4.out', stagger: 0.07, delay: 0.1, clearProps: 'transform' });
    }
    const media = q('.hro-media img');
    const mediaIn = media.length ? gsap.fromTo(media, { scale: 1.08 }, { scale: 1, duration: 1.6, ease: 'power2.out', clearProps: 'transform' }) : null;
    const bar = q('.vr-hd__bar');
    if (bar.length) gsap.fromTo(bar, { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.1, clearProps: 'transform,opacity' });

    // 2) Sve vezano uz skrol se uključuje tek kad se stranica stvarno skrola (kotačić, dodir, tipke).
    //    U visokom okviru bez skrola (canvas) ništa se ne skriva, pa nikad ne ostane prazan dio.
    const EV = ['wheel', 'touchmove', 'scroll', 'keydown'];
    const arm = () => {
      if (this._armed) return;
      const H = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
      if (window.innerHeight >= H - 8) return;
      this._armed = true;
      EV.forEach((n) => window.removeEventListener(n, this._arm));
      const below = (e) => e.getBoundingClientRect().top > window.innerHeight * 0.92;

      // mekani skrol
      if (window.Lenis) {
        this.lenis = new window.Lenis({ duration: 1.1, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
        this.lenis.on('scroll', ST.update);
        this._tick = (time) => this.lenis.raf(time * 1000);
        gsap.ticker.add(this._tick);
        gsap.ticker.lagSmoothing(0);
      }

      // Osmo: naslovi se otkrivaju riječ po riječ iz maske
      q('h2').filter((h) => !h.closest('dialog') && below(h)).forEach((h) => {
        const words = this.splitMask(h);
        if (!words.length) return;
        gsap.set(words, { yPercent: 110 });
        ST.create({ trigger: h, start: 'top 90%', once: true, onEnter: () => gsap.to(words, { yPercent: 0, duration: 0.9, ease: 'power4.out', stagger: 0.06, clearProps: 'transform' }) });
      });

      // Osmo: marquee ide u smjeru skrola i ubrzava s brzinom skrola
      const tracks = q('.rv-track, .tm-track');
      if (tracks.length && this.lenis) {
        let vel = 0, rate = 1, last = 1;
        const vis = new Set();
        if (window.IntersectionObserver) {
          const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) vis.add(e.target); else vis.delete(e.target); }));
          tracks.forEach((t) => io.observe(t));
        } else tracks.forEach((t) => vis.add(t));
        this.lenis.on('scroll', (e) => { vel = Math.abs(e.velocity || 0); });
        this._mq = () => {
          vel *= 0.92;
          rate += (1 + Math.min(vel * 0.5, 4) - rate) * 0.07;
          if (!vis.size || Math.abs(rate - last) < 0.003) return;
          last = rate;
          vis.forEach((t) => t.getAnimations().forEach((a) => { a.playbackRate = rate; }));
        };
        gsap.ticker.add(this._mq);
      }

      // Osmo: dugmad se lagano povlače prema kursoru (samo miš)
      if (window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        q('.vr-btn').filter((b) => !b.closest('dialog, .vr-hd, form')).forEach((b) => {
          gsap.set(b, { '--mx': '0px', '--my': '0px' });
          const cl = (v, m) => Math.max(-m, Math.min(m, v));
          b.addEventListener('pointermove', (e) => {
            const r = b.getBoundingClientRect();
            gsap.to(b, { '--mx': cl((e.clientX - r.left - r.width / 2) * 0.14, 8).toFixed(1) + 'px', '--my': cl((e.clientY - r.top - r.height / 2) * 0.2, 6).toFixed(1) + 'px', duration: 0.35, ease: 'power3.out', overwrite: 'auto' });
          });
          b.addEventListener('pointerleave', () => gsap.to(b, { '--mx': '0px', '--my': '0px', duration: 0.6, ease: 'elastic.out(1, 0.5)', overwrite: 'auto' }));
        });
      }

      // ulaz sekcija: skriva se samo ono što je ispod vidnog polja
      const groups = [
        ['.head, .aj-head, .bd-head, .tt-copy, .bd-year, .contact, .f3-in', { y: 14 }],
        ['.bd-chips li', { y: 16, scale: 0.85, s: 0.05 }],
        ['.ug-c, .aj-c, .bd-c, .z3-i', { y: 36, s: 0.09 }],
        ['.tt-ph, .bd-ph, .z3-ph, .contact-media, .aj-phs, .ug-cta, .aj-cta, .bd-cta, .z3-cta', { y: 32, scale: 0.97 }]
      ];
      groups.forEach((g) => {
        const els = q(g[0]).filter(below);
        if (!els.length) return;
        els.forEach((e) => { e.style.transition = 'none'; });
        gsap.set(els, { opacity: 0, y: g[1].y, scale: g[1].scale || 1 });
        ST.batch(els, { start: 'top 92%', once: true, onEnter: (b) => lift(b, g[1]) });
      });

      // žuta crta ispod naslova se "ucrta"
      q('.bd-bar').filter(below).forEach((b) => {
        gsap.fromTo(b, { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, duration: 0.9, ease: 'power3.out', delay: 0.25, scrollTrigger: { trigger: b, start: 'top 92%', once: true } });
      });

      // hero: slika lagano raste i sporije se pomiče, tekst odlazi gore i blijedi
      const himg = q('.hro-media img');
      const heroPar = () => gsap.fromTo(himg, { scale: 1, yPercent: 0 }, { scale: 1.12, yPercent: 5, ease: 'none', scrollTrigger: { trigger: '.hro', start: 'top top', end: 'bottom top', scrub: true } });
      if (himg.length) { if (mediaIn && mediaIn.isActive()) mediaIn.eventCallback('onComplete', heroPar); else heroPar(); }
      const hcopy = q('.hro-copy');
      if (hcopy.length) gsap.to(hcopy, { y: -56, opacity: 0.15, ease: 'none', scrollTrigger: { trigger: '.hro', start: '30% top', end: 'bottom top', scrub: true } });

      // fotografije: lagani paralaks unutar okvira (samo one koje tek dolaze)
      q('.frame img, .bd-ph img, .ug-ph img, .z3-big img, .z3-sm img').forEach((im) => {
        const p = im.parentElement;
        if (!p || getComputedStyle(p).overflow !== 'hidden' || !below(p)) return;
        gsap.fromTo(im, { yPercent: -7, scale: 1.16 }, { yPercent: 7, scale: 1.16, ease: 'none', scrollTrigger: { trigger: p, start: 'top bottom', end: 'bottom top', scrub: true } });
      });

      // sunce i avion lebde dok se sekcija skrola
      q('.aj-sun, .aj-plane').forEach((e) => {
        if (!e.offsetParent) return;
        gsap.fromTo(e, { y: 48 }, { y: -48, ease: 'none', scrollTrigger: { trigger: '.aj', start: 'top bottom', end: 'bottom top', scrub: true } });
      });

      // traka napretka skrola na vrhu ekrana
      try {
        const bar2 = document.createElement('div');
        bar2.setAttribute('aria-hidden', 'true');
        bar2.style.cssText = 'position:fixed;top:0;left:0;right:0;height:5px;z-index:400;background:#FF8F45;transform-origin:0 50%;transform:scaleX(0);pointer-events:none';
        document.body.appendChild(bar2);
        this._bar2 = bar2;
        gsap.to(bar2, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });
      } catch (e) {}
      ST.refresh();
    };
    this._arm = arm;
    this._armEv = EV;
    EV.forEach((n) => window.addEventListener(n, arm, { passive: true }));
  }
  componentDidUpdate() {
    const s = this.state || {};
    const g = window.gsap;
    const ok = g && !this._reduce;
    if (s.bkOpenDlg && !this._wasOpen) {
      this._wasOpen = true;
      if (ok) {
        const dlg = document.querySelector('.vz-dlg');
        const sc = document.querySelector('.vz-sc');
        if (dlg) g.fromTo(dlg, { y: 32, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: 'power3.out', clearProps: 'transform,opacity' });
        if (sc) g.fromTo(sc, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power1.out', clearProps: 'opacity' });
        const f = Array.prototype.slice.call(document.querySelectorAll('.vz-dlg .fm > *'));
        if (f.length) g.fromTo(f, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out', stagger: 0.035, delay: 0.12, clearProps: 'transform,opacity' });
      }
    }
    if (!s.bkOpenDlg) this._wasOpen = false;
    {
      const want = !!s.bkOpenDlg;
      if (want !== !!this._vzLock) {
        this._vzLock = want;
        document.documentElement.classList.toggle('vz-lock', want);
        if (this.lenis) {
          if (want) this.lenis.stop();
          else if (!document.querySelector('dialog[open]')) this.lenis.start();
        }
      }
    }
    if (s.bkSent && !this._wasSent) {
      this._wasSent = true;
      if (ok) {
        g.fromTo('.vz-dlg .ok-ic', { scale: 0, rotate: -25 }, { scale: 1, rotate: 0, duration: 0.7, ease: 'back.out(2)', clearProps: 'transform' });
        const r = Array.prototype.slice.call(document.querySelectorAll('.vz-dlg .ok > *:not(.ok-ic)'));
        if (r.length) g.fromTo(r, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', stagger: 0.08, delay: 0.2, clearProps: 'transform,opacity' });
      }
    }
    if (!s.bkSent) this._wasSent = false;
  }
  openAt(e) {
    const H = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
    // iframe visok kao cijela stranica (canvas): prozor ide uz mjesto klika; inace na vrh vidljivog dijela
    const tall = window.innerHeight >= H - 8;
    const est = window.innerWidth < 720 ? 1550 : 1050;
    let top = tall ? (e.pageY - 120) : (window.scrollY + 16);
    if (tall) top = Math.min(top, H - est - 16);
    top = Math.max(16, Math.round(top));
    this.setState({ bkOpenDlg: true, bkTop: top });
    setTimeout(() => {
      const el = document.getElementById('vz-ime');
      if (el && el.focus) el.focus({ preventScroll: true });
    }, 80);
  }
  renderVals() {
    const s = this.state || {};
    const set = (o) => this.setState(o);
    const trim = (v) => String(v || '').trim();
    const okName = (v) => trim(v).length >= 2;
    const okPhone = (v) => String(v || '').replace(/\D/g, '').length >= 8;
    const okMail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trim(v));
    const first = (v) => trim(v).split(/\s+/)[0];
    const cls = (bad) => (bad ? 'vr-field has-error' : 'vr-field');
    const inv = (bad) => (bad ? 'true' : 'false');

    // radni dani u sljedećih 15 dana, od sutra
    const LONG = ['nedjelja', 'ponedjeljak', 'utorak', 'srijeda', 'četvrtak', 'petak', 'subota'];
    const ACC = ['nedjelju', 'ponedjeljak', 'utorak', 'srijedu', 'četvrtak', 'petak', 'subotu'];
    const SHORT = ['Ned', 'Pon', 'Uto', 'Sri', 'Čet', 'Pet', 'Sub'];
    const dayList = [];
    const d0 = new Date();
    d0.setHours(12, 0, 0, 0);
    const last = new Date(d0.getTime());
    last.setDate(last.getDate() + 15);
    while (true) {
      d0.setDate(d0.getDate() + 1);
      if (d0.getTime() > last.getTime()) break;
      const w = d0.getDay();
      if (w > 0 && w < 6) {
        const date = d0.getDate() + '.' + (d0.getMonth() + 1) + '.';
        dayList.push({ key: d0.getFullYear() + '-' + (d0.getMonth() + 1) + '-' + d0.getDate(), short: SHORT[w], date: date, long: LONG[w] + ', ' + date, acc: ACC[w] + ', ' + date });
      }
    }
    const timeList = ['09:00', '11:00', '15:00', '16:30'];
    const siteList = [
      { key: 'bonum', label: 'Bonum', area: 'Ciglane', long: 'Vrtić Bonum, Alipašina 22a, Ciglane' },
      { key: 'blago', label: 'Skriveno Blago', area: 'Stup', long: 'Vrtić Skriveno Blago, Ismeta Alajbegovića Šerbe 51, Stup' },
      { key: 'vrtuljak', label: 'Vrtuljak', area: 'Novi Grad', long: 'Vrtić Vrtuljak, Semira Frašte bb, Novi Grad' }
    ];
    const ageList = [
      { key: '0', label: 'do 1 g.', long: 'do godinu dana' },
      { key: '1', label: '1–2 g.', long: 'jedna do dvije godine' },
      { key: '2', label: '2–3 g.', long: 'dvije do tri godine' },
      { key: '3', label: '3–4 g.', long: 'tri do četiri godine' },
      { key: '4', label: '4–5 g.', long: 'četiri do pet godina' },
      { key: '5', label: '5–6 g.', long: 'pet do šest godina' }
    ];

    const kind = s.bkKind || 'upis';
    const needKid = kind === 'upis';
    const name = s.bkName || '';
    const phone = s.bkPhone || '';
    const mail = s.bkMail || '';
    const kid = s.bkKid || '';
    const age = s.bkAge || '';
    const site = s.bkSite || '';
    const day = s.bkDay || '';
    const time = s.bkTime || '';
    const note = s.bkNote || '';
    const consent = !!s.bkConsent;
    const tried = !!s.bkTried;

    const nameBad = tried && !okName(name);
    const phoneBad = tried && !okPhone(phone);
    const mailBad = tried && !okMail(mail);
    const kidBad = tried && needKid && !okName(kid);
    const ageBad = tried && needKid && !age;
    const siteBad = tried && !site;
    const dayBad = tried && !day;
    const timeBad = tried && !time;
    const consentBad = tried && !consent;
    const anyBad = nameBad || phoneBad || mailBad || kidBad || ageBad || siteBad || dayBad || timeBad || consentBad;

    const chosen = dayList.find((x) => x.key === day);
    const chosenSite = siteList.find((x) => x.key === site);
    const chosenAge = ageList.find((x) => x.key === age);
    const blank = { bkSent: false, bkTried: false, bkDay: '', bkTime: '', bkNote: '', bkConsent: false };
    const bk = {
      ovCls: s.bkOpenDlg ? 'is-open' : '',
      top: (s.bkTop || 16) + 'px',
      close: () => set(s.bkSent ? Object.assign({ bkOpenDlg: false }, blank) : { bkOpenDlg: false }),
      sent: !!s.bkSent,
      open: !s.bkSent,
      name: name, phone: phone, mail: mail, kid: kid, age: age, note: note, consent: consent,
      needKid: needKid,
      kUpis: needKid ? 'true' : 'false',
      kInfo: needKid ? 'false' : 'true',
      pickUpis: () => set({ bkKind: 'upis' }),
      pickInfo: () => set({ bkKind: 'info' }),
      cta: needKid ? 'Zakažite posjetu' : 'Zakažite razgovor',
      onName: (e) => set({ bkName: e.target.value }),
      onPhone: (e) => set({ bkPhone: e.target.value }),
      onMail: (e) => set({ bkMail: e.target.value }),
      onKid: (e) => set({ bkKid: e.target.value }),
      onNote: (e) => set({ bkNote: e.target.value }),
      onConsent: (e) => set({ bkConsent: !!e.target.checked }),
      nameCls: cls(nameBad), nameErr: nameBad, nameInv: inv(nameBad),
      phoneCls: cls(phoneBad), phoneErr: phoneBad, phoneInv: inv(phoneBad),
      mailCls: cls(mailBad), mailErr: mailBad, mailInv: inv(mailBad),
      kidCls: cls(kidBad), kidErr: kidBad, kidInv: inv(kidBad),
      ageErr: ageBad, siteErr: siteBad, dayErr: dayBad, timeErr: timeBad,
      consentCls: cls(consentBad), consentErr: consentBad, consentInv: inv(consentBad),
      summaryErr: tried && anyBad,
      sites: siteList.map((x) => ({ label: x.label, area: x.area, long: x.long, pressed: x.key === site ? 'true' : 'false', pick: () => set({ bkSite: x.key }) })),
      days: dayList.map((x) => ({ short: x.short, date: x.date, long: x.long, pressed: x.key === day ? 'true' : 'false', pick: () => set({ bkDay: x.key }) })),
      ages: ageList.map((x) => ({ label: x.label, long: x.long, pressed: x.key === age ? 'true' : 'false', pick: () => set({ bkAge: x.key }) })),
      times: timeList.map((t) => ({ label: t, pressed: t === time ? 'true' : 'false', pick: () => set({ bkTime: t }) })),
      thanks: 'Hvala, ' + first(name) + '!',
      when: 'Čekamo vas u ' + (chosen ? chosen.acc : '') + ' u ' + time + ', vrtić ' + (chosenSite ? chosenSite.label : '') + '.',
      sub: needKid
        ? ('Nazvat ćemo vas na ' + trim(phone) + ' da potvrdimo termin. Dolazite s djetetom: ' + trim(kid) + ' (' + (chosenAge ? chosenAge.label : '') + ').')
        : ('Nazvat ćemo vas na ' + trim(phone) + ' da potvrdimo termin. Dijete ne mora doći na informativni razgovor.'),
      submit: (e) => {
        if (e && e.preventDefault) e.preventDefault();
        const kidOk = !needKid || (okName(kid) && age);
        if (okName(name) && okPhone(phone) && okMail(mail) && kidOk && site && day && time && consent) set({ bkSent: true, bkTried: false });
        else set({ bkTried: true });
      },
      reset: () => set(blank)
    };

    return {
      bk: bk,
      links: [
        { label: 'Uzrasti', href: '#grupe' },
        { label: 'Dan u vrtiću', href: '#dan' },
        { label: 'Ishrana', href: '#ishrana' },
        { label: 'Gdje smo', href: '#kontakt' }
      ]
    };
  }
}

Component.prototype.openAt = function (e) { if (window.__openBooking) window.__openBooking(e && e.target && e.target.closest ? e.target.closest('a') : null); };
(function () {
  var c = new Component();
  pageLogic = c;
  window.__page = c;
  var go = function () { c.componentDidMount(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();

})();
