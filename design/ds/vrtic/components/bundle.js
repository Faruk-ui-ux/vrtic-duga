/* @ds-bundle: {"format":4,"namespace":"Vrtic","components":[{"name":"Button"},{"name":"AgeBadge"},{"name":"Highlight"},{"name":"SectionHeading"},{"name":"Icon"},{"name":"Photo"},{"name":"FeatureCard"},{"name":"ProgramCard"},{"name":"Checklist"},{"name":"Schedule"},{"name":"MenuCard"},{"name":"ContactCard"},{"name":"StickerBadge"},{"name":"SiteHeader"},{"name":"Field"},{"name":"Reveal"}]} */
(function () {
  var R = window.React;
  var h = R.createElement;

  function cx() {
    return Array.prototype.slice.call(arguments).filter(Boolean).join(' ');
  }
  function rest(props, skip) {
    var out = {};
    for (var k in props) if (skip.indexOf(k) === -1) out[k] = props[k];
    return out;
  }

  /* ---------- Icon (Phosphor Icons, MIT, 256 grid) ---------- */
  var ICONS = {"sun":{"bold":"M116,36V20a12,12,0,0,1,24,0V36a12,12,0,0,1-24,0Zm80,92a68,68,0,1,1-68-68A68.07,68.07,0,0,1,196,128Zm-24,0a44,44,0,1,0-44,44A44.05,44.05,0,0,0,172,128ZM51.51,68.49a12,12,0,1,0,17-17l-12-12a12,12,0,0,0-17,17Zm0,119-12,12a12,12,0,0,0,17,17l12-12a12,12,0,1,0-17-17ZM196,72a12,12,0,0,0,8.49-3.51l12-12a12,12,0,0,0-17-17l-12,12A12,12,0,0,0,196,72Zm8.49,115.51a12,12,0,0,0-17,17l12,12a12,12,0,0,0,17-17ZM48,128a12,12,0,0,0-12-12H20a12,12,0,0,0,0,24H36A12,12,0,0,0,48,128Zm80,80a12,12,0,0,0-12,12v16a12,12,0,0,0,24,0V220A12,12,0,0,0,128,208Zm108-92H220a12,12,0,0,0,0,24h16a12,12,0,0,0,0-24Z"},"heart":{"bold":"M178,36c-20.09,0-37.92,7.93-50,21.56C115.92,43.93,98.09,36,78,36a66.08,66.08,0,0,0-66,66c0,72.34,105.81,130.14,110.31,132.57a12,12,0,0,0,11.38,0C138.19,232.14,244,174.34,244,102A66.08,66.08,0,0,0,178,36Zm-5.49,142.36A328.69,328.69,0,0,1,128,210.16a328.69,328.69,0,0,1-44.51-31.8C61.82,159.77,36,131.42,36,102A42,42,0,0,1,78,60c17.8,0,32.7,9.4,38.89,24.54a12,12,0,0,0,22.22,0C145.3,69.4,160.2,60,178,60a42,42,0,0,1,42,42C220,131.42,194.18,159.77,172.51,178.36Z","fill":"M240,102c0,70-103.79,126.66-108.21,129a8,8,0,0,1-7.58,0C119.79,228.66,16,172,16,102A62.07,62.07,0,0,1,78,40c20.65,0,38.73,8.88,50,23.89C139.27,48.88,157.35,40,178,40A62.07,62.07,0,0,1,240,102Z","regular":"M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z"},"chat":{"bold":"M120,128a16,16,0,1,1-16-16A16,16,0,0,1,120,128Zm32-16a16,16,0,1,0,16,16A16,16,0,0,0,152,112Zm84,16A108,108,0,0,1,78.77,224.15L46.34,235A20,20,0,0,1,21,209.66l10.81-32.43A108,108,0,1,1,236,128Zm-24,0A84,84,0,1,0,55.27,170.06a12,12,0,0,1,1,9.81l-9.93,29.79,29.79-9.93a12.1,12.1,0,0,1,3.8-.62,12,12,0,0,1,6,1.62A84,84,0,0,0,212,128Z"},"pencil":{"bold":"M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z"},"blocks":{"bold":"M71.49,60.55a12,12,0,0,0-23,0l-36,120A12,12,0,0,0,24,196H96a12,12,0,0,0,11.49-15.45ZM40.13,172,60,105.76,79.87,172ZM212,74a54,54,0,1,0-54,54A54.06,54.06,0,0,0,212,74Zm-84,0a30,30,0,1,1,30,30A30,30,0,0,1,128,74Zm96,70H136a12,12,0,0,0-12,12v52a12,12,0,0,0,12,12h88a12,12,0,0,0,12-12V156A12,12,0,0,0,224,144Zm-12,52H148V168h64Z"},"book":{"bold":"M232,44H160a43.86,43.86,0,0,0-32,13.85A43.86,43.86,0,0,0,96,44H24A12,12,0,0,0,12,56V200a12,12,0,0,0,12,12H96a20,20,0,0,1,20,20,12,12,0,0,0,24,0,20,20,0,0,1,20-20h72a12,12,0,0,0,12-12V56A12,12,0,0,0,232,44ZM96,188H36V68H96a20,20,0,0,1,20,20V192.81A43.79,43.79,0,0,0,96,188Zm124,0H160a43.71,43.71,0,0,0-20,4.83V88a20,20,0,0,1,20-20h60Z"},"music":{"bold":"M215.38,14.54a12,12,0,0,0-10.29-2.18l-128,32A12,12,0,0,0,68,56V159.35A40,40,0,1,0,92,196V113.37l104-26v40A40,40,0,1,0,220,164V24A12,12,0,0,0,215.38,14.54ZM52,212a16,16,0,1,1,16-16A16,16,0,0,1,52,212ZM92,88.63V65.37l104-26V62.63ZM180,180a16,16,0,1,1,16-16A16,16,0,0,1,180,180Z"},"plate":{"bold":"M68,88V40a12,12,0,0,1,24,0V88a12,12,0,0,1-24,0ZM220,40V224a12,12,0,0,1-24,0V180H152a12,12,0,0,1-12-12,273.23,273.23,0,0,1,7.33-57.82C157.42,68.42,176.76,40.33,203.27,29A12,12,0,0,1,220,40ZM196,62.92C182.6,77,175,98,170.77,115.38A254.41,254.41,0,0,0,164.55,156H196ZM128,39A12,12,0,0,0,104,41l4,47.46a28,28,0,0,1-56,0L56,41A12,12,0,1,0,32,39L28,87c0,.34,0,.67,0,1a52.1,52.1,0,0,0,40,50.59V224a12,12,0,0,0,24,0V138.59A52.1,52.1,0,0,0,132,88c0-.33,0-.66,0-1Z"},"clock":{"bold":"M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm68-84a12,12,0,0,1-12,12H128a12,12,0,0,1-12-12V72a12,12,0,0,1,24,0v44h44A12,12,0,0,1,196,128Z"},"phone":{"bold":"M224,154.8l-47.09-21.11-.18-.08a19.94,19.94,0,0,0-19,1.75,13.08,13.08,0,0,0-1.12.84l-22.31,19c-13-7.05-26.43-20.37-33.49-33.21l19.06-22.66a11.76,11.76,0,0,0,.85-1.15,20,20,0,0,0,1.66-18.83,1.42,1.42,0,0,1-.08-.18L101.2,32A20.06,20.06,0,0,0,80.42,20.15,60.27,60.27,0,0,0,28,80c0,81.61,66.39,148,148,148a60.27,60.27,0,0,0,59.85-52.42A20.06,20.06,0,0,0,224,154.8ZM176,204A124.15,124.15,0,0,1,52,80,36.29,36.29,0,0,1,80.48,44.46l18.82,42L80.14,109.28a12,12,0,0,0-.86,1.16A20,20,0,0,0,78,130.08c9.42,19.28,28.83,38.56,48.31,48A20,20,0,0,0,146,176.63a11.63,11.63,0,0,0,1.11-.85l22.43-19.07,42,18.81A36.29,36.29,0,0,1,176,204Z"},"pin":{"bold":"M128,60a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,60Zm0,64a20,20,0,1,1,20-20A20,20,0,0,1,128,124Zm0-112a92.1,92.1,0,0,0-92,92c0,77.36,81.64,135.4,85.12,137.83a12,12,0,0,0,13.76,0,259,259,0,0,0,42.18-39C205.15,170.57,220,136.37,220,104A92.1,92.1,0,0,0,128,12Zm31.3,174.71A249.35,249.35,0,0,1,128,216.89a249.35,249.35,0,0,1-31.3-30.18C80,167.37,60,137.31,60,104a68,68,0,0,1,136,0C196,137.31,176,167.37,159.3,186.71Z"},"mail":{"bold":"M224,44H32A12,12,0,0,0,20,56V192a20,20,0,0,0,20,20H216a20,20,0,0,0,20-20V56A12,12,0,0,0,224,44ZM193.15,68,128,127.72,62.85,68ZM44,188V83.28l75.89,69.57a12,12,0,0,0,16.22,0L212,83.28V188Z"},"check":{"bold":"M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z"},"arrow":{"bold":"M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z"},"shield":{"bold":"M208,36H48A20,20,0,0,0,28,56v56c0,54.29,26.32,87.22,48.4,105.29,23.71,19.39,47.44,26,48.44,26.29a12.1,12.1,0,0,0,6.32,0c1-.28,24.73-6.9,48.44-26.29,22.08-18.07,48.4-51,48.4-105.29V56A20,20,0,0,0,208,36Zm-4,76c0,35.71-13.09,64.69-38.91,86.15A126.28,126.28,0,0,1,128,219.38a126.14,126.14,0,0,1-37.09-21.23C65.09,176.69,52,147.71,52,112V60H204ZM79.51,144.49a12,12,0,1,1,17-17L112,143l47.51-47.52a12,12,0,0,1,17,17l-56,56a12,12,0,0,1-17,0Z"},"users":{"bold":"M125.18,156.94a64,64,0,1,0-82.36,0,100.23,100.23,0,0,0-39.49,32,12,12,0,0,0,19.35,14.2,76,76,0,0,1,122.64,0,12,12,0,0,0,19.36-14.2A100.33,100.33,0,0,0,125.18,156.94ZM44,108a40,40,0,1,1,40,40A40,40,0,0,1,44,108Zm206.1,97.67a12,12,0,0,1-16.78-2.57A76.31,76.31,0,0,0,172,172a12,12,0,0,1,0-24,40,40,0,1,0-10.3-78.67,12,12,0,1,1-6.16-23.19,64,64,0,0,1,57.64,110.8,100.23,100.23,0,0,1,39.49,32A12,12,0,0,1,250.1,205.67Z"},"menu":{"bold":"M228,128a12,12,0,0,1-12,12H40a12,12,0,0,1,0-24H216A12,12,0,0,1,228,128ZM40,76H216a12,12,0,0,0,0-24H40a12,12,0,0,0,0,24ZM216,180H40a12,12,0,0,0,0,24H216a12,12,0,0,0,0-24Z"},"close":{"bold":"M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z"},"alert":{"bold":"M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z"},"star":{"bold":"M243,96a20.33,20.33,0,0,0-17.74-14l-56.59-4.57L146.83,24.62a20.36,20.36,0,0,0-37.66,0L87.35,77.44,30.76,82A20.45,20.45,0,0,0,19.1,117.88l43.18,37.24-13.2,55.7A20.37,20.37,0,0,0,79.57,233L128,203.19,176.43,233a20.39,20.39,0,0,0,30.49-22.15l-13.2-55.7,43.18-37.24A20.43,20.43,0,0,0,243,96ZM172.53,141.7a12,12,0,0,0-3.84,11.86L181.58,208l-47.29-29.08a12,12,0,0,0-12.58,0L74.42,208l12.89-54.4a12,12,0,0,0-3.84-11.86L41.2,105.24l55.4-4.47a12,12,0,0,0,10.13-7.38L128,41.89l21.27,51.5a12,12,0,0,0,10.13,7.38l55.4,4.47Z","fill":"M234.29,114.85l-45,38.83L203,211.75a16.4,16.4,0,0,1-24.5,17.82L128,198.49,77.47,229.57A16.4,16.4,0,0,1,53,211.75l13.76-58.07-45-38.83A16.46,16.46,0,0,1,31.08,86l59-4.76,22.76-55.08a16.36,16.36,0,0,1,30.27,0l22.75,55.08,59,4.76a16.46,16.46,0,0,1,9.37,28.86Z","regular":"M239.18,97.26A16.38,16.38,0,0,0,224.92,86l-59-4.76L143.14,26.15a16.36,16.36,0,0,0-30.27,0L90.11,81.23,31.08,86a16.46,16.46,0,0,0-9.37,28.86l45,38.83L53,211.75a16.38,16.38,0,0,0,24.5,17.82L128,198.49l50.53,31.08A16.4,16.4,0,0,0,203,211.75l-13.76-58.07,45-38.83A16.43,16.43,0,0,0,239.18,97.26Zm-15.34,5.47-48.7,42a8,8,0,0,0-2.56,7.91l14.88,62.8a.37.37,0,0,1-.17.48c-.18.14-.23.11-.38,0l-54.72-33.65a8,8,0,0,0-8.38,0L69.09,215.94c-.15.09-.19.12-.38,0a.37.37,0,0,1-.17-.48l14.88-62.8a8,8,0,0,0-2.56-7.91l-48.7-42c-.12-.1-.23-.19-.13-.5s.18-.27.33-.29l63.92-5.16A8,8,0,0,0,103,91.86l24.62-59.61c.08-.17.11-.25.35-.25s.27.08.35.25L153,91.86a8,8,0,0,0,6.75,4.92l63.92,5.16c.15,0,.24,0,.33.29S224,102.63,223.84,102.73Z"}};
  function Icon(props) {
    var def = ICONS[props.name];
    var size = props.size || 24;
    var weight = props.weight || (props.name === 'star' ? 'fill' : 'bold');
    var d = def ? (def[weight] || def.bold) : '';
    return h('svg', {
      className: cx('vr-icon', props.className),
      width: size, height: size, viewBox: '0 0 256 256',
      fill: 'currentColor', stroke: 'none',
      'aria-hidden': props.title ? undefined : 'true',
      role: props.title ? 'img' : undefined,
      'aria-label': props.title
    }, d ? h('path', { d: d }) : null);
  }

  /* ---------- Brush (internal): ragged marker stroke and torn panel ---------- */
  var STROKE_D = 'M6 20C10 10 30 12 60 9C100 6 150 10 190 8C196 14 199 20 196 26C199 32 197 40 192 46C170 52 120 50 80 53C50 55 25 52 8 50C3 44 6 38 4 32C7 28 3 24 6 20Z';
  var PANEL_D = 'M0 0H100V91L97 93L99.4 95.6L95 97.5L89 95.4L83 98.2L76 96L69 98.8L62 96.2L55 98.6L47 96.2L40 98.8L33 96L26 98.4L19 96.2L12 98.2L6 95.8L1.6 97L3.4 93.4L0 91Z';
  function Brush(props) {
    var isPanel = props.kind === 'panel';
    return h('svg', Object.assign({
      className: cx('vr-brush', 'vr-brush--' + (props.kind || 'stroke'), 'vr-tone-' + (props.tone || 'sun')),
      viewBox: isPanel ? '0 0 100 100' : '0 0 200 60',
      preserveAspectRatio: 'none', 'aria-hidden': 'true', focusable: 'false'
    }, props.attrs || {}), h('path', { d: isPanel ? PANEL_D : STROKE_D }));
  }

  /* ---------- Button ---------- */
  function Button(props) {
    var variant = props.variant || 'primary';
    var size = props.size || 'md';
    var cls = cx('vr-btn', 'vr-btn--' + variant, 'vr-btn--' + size, props.className);
    var inner = [props.children, props.icon ? h(Icon, { key: 'i', name: props.icon, size: 20 }) : null];
    var other = rest(props, ['variant', 'size', 'className', 'children', 'icon', 'href']);
    if (props.href) return h('a', Object.assign({ className: cls, href: props.href }, other), inner);
    return h('button', Object.assign({ className: cls, type: props.type || 'button' }, other), inner);
  }

  /* ---------- AgeBadge ---------- */
  function AgeBadge(props) {
    return h('span', {
      className: cx('vr-age', 'vr-tone-' + (props.tone || 'berry'), props.className),
      style: { transform: 'rotate(' + (props.tilt == null ? -4 : props.tilt) + 'deg)' }
    }, props.children);
  }

  /* ---------- Highlight ---------- */
  function Highlight(props) {
    return h('span', { className: cx('vr-hl', props.className) },
      h(Brush, { kind: 'stroke', tone: props.tone || 'sun', attrs: { 'data-vr-brush': '' } }),
      h('span', { className: 'vr-hl__text' }, props.children));
  }

  /* ---------- SectionHeading ---------- */
  function SectionHeading(props) {
    var Tag = props.as || 'h2';
    return h('header', { className: cx('vr-sh', 'vr-sh--' + (props.align || 'center'), props.className) },
      props.eyebrow ? h('p', { className: 'vr-sh__eyebrow' }, props.eyebrow) : null,
      h(Tag, { className: cx('vr-sh__title', props.level === 'display' && 'vr-sh__title--display') }, props.title),
      props.children ? h('p', { className: 'vr-sh__sub' }, props.children) : null);
  }

  /* ---------- Photo ---------- */
  function Scene(props) {
    return h('svg', { className: 'vr-photo__scene', viewBox: '0 0 400 300', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': 'true' },
      h('rect', { width: 400, height: 300, className: 'vr-sc-sky' }),
      h('circle', { cx: 300, cy: 84, r: 44, className: 'vr-sc-sun' }),
      h('path', { d: 'M300 24v14M300 130v14M240 84h14M346 84h14M258 42l10 10M332 116l10 10M258 126l10-10M332 52l10-10', className: 'vr-sc-ray' }),
      h('path', { d: 'M0 214C60 170 120 168 190 204C250 234 330 196 400 176V300H0Z', className: 'vr-sc-hill2' }),
      h('path', { d: 'M0 250C70 214 150 222 230 252C290 272 350 250 400 232V300H0Z', className: 'vr-sc-hill1' }),
      h('rect', { x: 62, y: 190, width: 34, height: 34, rx: 6, className: 'vr-sc-b1', transform: 'rotate(-8 79 207)' }),
      h('rect', { x: 100, y: 200, width: 34, height: 34, rx: 6, className: 'vr-sc-b2', transform: 'rotate(6 117 217)' }),
      h('rect', { x: 82, y: 160, width: 34, height: 34, rx: 6, className: 'vr-sc-b3', transform: 'rotate(-3 99 177)' }));
  }
  function Photo(props) {
    return h('figure', {
      className: cx('vr-photo', 'vr-tone-' + (props.tone || 'sun'), props.className),
      style: { aspectRatio: props.ratio || '4 / 3' }
    },
      props.src ? h('img', { src: props.src, alt: props.alt || '', loading: 'lazy' }) : h(Scene),
      props.caption ? h('figcaption', { className: 'vr-photo__cap' }, props.caption) : null);
  }

  /* ---------- FeatureCard ---------- */
  function FeatureCard(props) {
    return h('article', {
      className: cx('vr-fc', 'vr-tone-' + (props.tone || 'berry'), props.className),
      style: props.tilt ? { transform: 'rotate(' + props.tilt + 'deg)' } : undefined
    },
      props.icon ? h('span', { className: 'vr-fc__icon' }, h(Icon, { name: props.icon, size: 28 })) : null,
      h('h3', { className: 'vr-fc__title' }, props.title),
      props.children ? h('p', { className: 'vr-fc__text' }, props.children) : null,
      props.items ? h('ul', { className: 'vr-fc__list' }, props.items.map(function (t, i) { return h('li', { key: i }, t); })) : null);
  }

  /* ---------- ProgramCard ---------- */
  function ProgramCard(props) {
    var tone = props.tone || 'berry';
    return h('article', { className: cx('vr-pc', 'vr-tone-' + tone, props.className) },
      h('div', { className: 'vr-pc__head' },
        h('h3', { className: 'vr-pc__title' }, props.title),
        h(AgeBadge, { tone: tone, tilt: props.tilt == null ? -4 : props.tilt }, props.age)),
      h(Photo, { src: props.photo, alt: props.alt, tone: tone, ratio: props.ratio || '4 / 3', className: 'vr-pc__photo' }),
      h('div', { className: 'vr-pc__body' },
        h(Brush, { kind: 'panel', tone: tone }),
        h('p', { className: 'vr-pc__text' }, props.children),
        h(Button, { variant: 'outline', size: 'md', href: props.href || '#', icon: 'arrow' }, props.ctaLabel || 'Saznajte više')));
  }

  /* ---------- Checklist ---------- */
  function Checklist(props) {
    return h('ul', { className: cx('vr-cl', 'vr-tone-' + (props.tone || 'berry'), props.className) },
      props.items.map(function (t, i) {
        return h('li', { key: i }, h('span', { className: 'vr-cl__mark' }, h(Icon, { name: 'check', size: 16, strokeWidth: 3.5 })), h('span', null, t));
      }));
  }

  /* ---------- Schedule ---------- */
  function Schedule(props) {
    return h('ol', { className: cx('vr-sch', 'vr-tone-' + (props.tone || 'sun'), props.className) },
      props.rows.map(function (r, i) {
        return h('li', { key: i },
          h('span', { className: 'vr-sch__time' }, r.time),
          h('span', { className: 'vr-sch__what' }, r.label));
      }));
  }

  /* ---------- MenuCard ---------- */
  function MenuCard(props) {
    return h('article', { className: cx('vr-mc', 'vr-tone-' + (props.tone || 'sun'), props.className) },
      h('header', { className: 'vr-mc__head' }, h(Icon, { name: 'plate', size: 24 }), h('h3', { className: 'vr-mc__day' }, props.day)),
      h('dl', { className: 'vr-mc__meals' },
        props.meals.map(function (m, i) {
          return h(R.Fragment, { key: i }, h('dt', null, m.kind), h('dd', null, m.text));
        })));
  }

  /* ---------- ContactCard ---------- */
  function ContactCard(props) {
    function row(icon, content) {
      return h('li', { key: icon }, h('span', { className: 'vr-cc__ic' }, h(Icon, { name: icon, size: 22 })), h('span', { className: 'vr-cc__val' }, content));
    }
    var rows = [];
    if (props.hours) rows.push(row('clock', props.hours));
    if (props.phone) rows.push(row('phone', h('a', { href: 'tel:' + String(props.phone).replace(/[^+\d]/g, '') }, props.phone)));
    if (props.email) rows.push(row('mail', h('a', { href: 'mailto:' + props.email }, props.email)));
    if (props.address) rows.push(row('pin', props.address));
    return h('article', { className: cx('vr-cc', 'vr-tone-' + (props.tone || 'sky'), props.className) },
      h('h3', { className: 'vr-cc__title' }, props.title || 'Kontakt'),
      h('ul', { className: 'vr-cc__list' }, rows),
      props.ctaLabel ? h(Button, { variant: 'primary', href: props.href || '#' }, props.ctaLabel) : null);
  }

  /* ---------- StickerBadge ---------- */
  function StickerBadge(props) {
    var id = 'vr-sb-' + R.useId().replace(/[^a-zA-Z0-9]/g, '');
    var size = props.size || 168;
    var text = (props.text || 'Dođite da se upoznamo').toUpperCase() + ' · ';
    return h('span', { className: cx('vr-sb', props.className), style: { width: size, height: size } },
      h('svg', { viewBox: '0 0 200 200', width: size, height: size, role: 'img', 'aria-label': props.text || 'Dođite da se upoznamo' },
        h('defs', null, h('path', { id: id, d: 'M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1-156 0' })),
        h('circle', { cx: 100, cy: 100, r: 96, className: 'vr-sb__bg' }),
        h('circle', { cx: 100, cy: 100, r: 50, className: 'vr-sb__face' }),
        h('path', { d: 'M82 92v8M118 92v8', className: 'vr-sb__eyes' }),
        h('path', { d: 'M78 112c6 14 38 14 44 0', className: 'vr-sb__smile' }),
        h('text', { className: 'vr-sb__text' }, h('textPath', { href: '#' + id, startOffset: 0, textLength: 480 }, text))));
  }

  /* ---------- SiteHeader ---------- */
  function SiteHeader(props) {
    var st = R.useState(!!props.defaultOpen), open = st[0], setOpen = st[1];
    var links = props.links || [];
    return h('header', { className: cx('vr-hd', open && 'is-open', props.className) },
      (props.address || props.hours || props.phone) ? h('div', { className: 'vr-hd__top' },
        props.address ? h('span', null, props.address) : null,
        props.hours ? h('span', null, props.hours) : null,
        props.phone ? h('a', { href: 'tel:' + String(props.phone).replace(/[^+\d]/g, '') }, props.phone) : null) : null,
      h('div', { className: 'vr-hd__bar' },
        h('a', { className: 'vr-hd__name', href: props.homeHref || '#' }, props.name),
        h('button', {
          className: 'vr-hd__toggle', type: 'button', 'aria-expanded': open, 'aria-controls': 'vr-hd-nav',
          onClick: function () { setOpen(!open); }
        }, h(Icon, { name: open ? 'close' : 'menu', size: 22 }), h('span', null, open ? 'Zatvori' : 'Meni')),
        h('nav', { className: 'vr-hd__nav', id: 'vr-hd-nav', 'aria-label': 'Glavni meni' },
          h('ul', null, links.map(function (l, i) {
            return h('li', { key: i }, h('a', { href: l.href || '#', 'aria-current': l.label === props.current ? 'page' : undefined }, l.label));
          })),
          props.ctaLabel ? h(Button, { variant: 'primary', size: 'sm', href: props.ctaHref || '#' }, props.ctaLabel) : null)));
  }

  /* ---------- Field ---------- */
  function Field(props) {
    var autoId = R.useId();
    var id = props.id || ('vr-f-' + autoId.replace(/[^a-zA-Z0-9]/g, ''));
    var as = props.as || 'input';
    var other = rest(props, ['label', 'hint', 'error', 'as', 'id', 'className', 'children']);
    var describedBy = [props.hint ? id + '-h' : null, props.error ? id + '-e' : null].filter(Boolean).join(' ') || undefined;
    var control = h(as, Object.assign({ id: id, className: 'vr-field__ctl', 'aria-invalid': props.error ? 'true' : undefined, 'aria-describedby': describedBy }, other), props.children);
    return h('div', { className: cx('vr-field', props.error && 'has-error', props.className) },
      h('label', { htmlFor: id, className: 'vr-field__label' }, props.label),
      props.hint ? h('p', { id: id + '-h', className: 'vr-field__hint' }, props.hint) : null,
      as === 'select' ? h('span', { className: 'vr-field__sel' }, control, h(Icon, { name: 'arrow', size: 18, className: 'vr-field__caret' })) : control,
      props.error ? h('p', { id: id + '-e', className: 'vr-field__err' }, h(Icon, { name: 'alert', size: 18 }), h('span', null, props.error)) : null);
  }


  /* ---------- Pokret: GSAP + Lenis (učitavaju se na stranici; bez njih sve ostaje vidljivo) ---------- */
  var MOTION = {
    duration: { fast: 0.15, base: 0.3, slow: 0.7 },
    ease: { out: 'power3.out', pop: 'back.out(1.6)', soft: 'power2.inOut' },
    distance: 32,
    stagger: 0.08,
    start: 'top 88%',
    lenis: { duration: 1.1, smoothWheel: true, syncTouch: false }
  };
  function prefersReduced() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function fromVars(kind) {
    var d = MOTION.distance, slow = MOTION.duration.slow, ease = MOTION.ease.out;
    if (kind === 'pop') return { opacity: 0, scale: 0.8, duration: 0.6, ease: MOTION.ease.pop };
    if (kind === 'left') return { opacity: 0, x: -d, duration: slow, ease: ease };
    if (kind === 'right') return { opacity: 0, x: d, duration: slow, ease: ease };
    return { opacity: 0, y: d, duration: slow, ease: ease };
  }
  function initMotion(opts) {
    opts = opts || {};
    var g = window.gsap;
    var noop = { lenis: null, destroy: function () {} };
    if (!g || prefersReduced()) return noop;
    var ST = window.ScrollTrigger;
    var useST = !!ST && !opts.immediate;
    if (useST) g.registerPlugin(ST);
    var root = opts.root || document;
    var lenis = null, tick = null, onClick = null;
    if (!opts.immediate && opts.smooth !== false && window.Lenis) {
      lenis = new window.Lenis({ duration: MOTION.lenis.duration, smoothWheel: MOTION.lenis.smoothWheel, syncTouch: MOTION.lenis.syncTouch });
      if (useST) lenis.on('scroll', ST.update);
      tick = function (t) { lenis.raf(t * 1000); };
      g.ticker.add(tick);
      g.ticker.lagSmoothing(0);
      onClick = function (e) {
        var a = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
        var id = a && a.getAttribute('href');
        if (!id || id === '#') return;
        try {
          var t = document.querySelector(id);
          if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -16 }); }
        } catch (err) {}
      };
      document.addEventListener('click', onClick);
    }
    function trig(el, start) { return useST ? { trigger: el, start: start || MOTION.start, once: true } : undefined; }
    var ctx = g.context(function () {
      root.querySelectorAll('[data-vr-stagger]').forEach(function (grp) {
        var v = fromVars('up'); v.stagger = MOTION.stagger;
        if (useST) v.scrollTrigger = trig(grp);
        g.from(grp.children, v);
      });
      root.querySelectorAll('[data-vr-reveal]').forEach(function (el) {
        if (el.closest('[data-vr-stagger]')) return;
        var v = fromVars(el.getAttribute('data-vr-reveal') || 'up');
        var delay = parseFloat(el.getAttribute('data-vr-delay'));
        if (delay) v.delay = delay;
        if (useST) v.scrollTrigger = trig(el);
        g.from(el, v);
      });
      root.querySelectorAll('[data-vr-brush]').forEach(function (el) {
        var v = { clipPath: 'inset(0% 100% 0% 0%)', duration: 0.6, ease: 'power2.out', delay: 0.15 };
        if (useST) v.scrollTrigger = trig(el.closest('.vr-hl') || el, 'top 90%');
        g.from(el, v);
      });
      root.querySelectorAll('[data-vr-float]').forEach(function (el) {
        g.to(el, { y: -8, rotation: '+=3', duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      });
    }, root.nodeType === 1 ? root : undefined);
    return {
      lenis: lenis,
      destroy: function () {
        ctx.revert();
        if (tick) g.ticker.remove(tick);
        if (lenis) lenis.destroy();
        if (onClick) document.removeEventListener('click', onClick);
      }
    };
  }

  /* ---------- Reveal ---------- */
  function Reveal(props) {
    var Tag = props.as || 'div';
    var attrs = { className: props.className };
    if (props.stagger) attrs['data-vr-stagger'] = '';
    else if (props.float) attrs['data-vr-float'] = '';
    else attrs['data-vr-reveal'] = props.variant || 'up';
    if (props.delay) attrs['data-vr-delay'] = props.delay;
    return h(Tag, attrs, props.children);
  }

  var API = { Button: Button, AgeBadge: AgeBadge, Highlight: Highlight, SectionHeading: SectionHeading, Icon: Icon, Photo: Photo, FeatureCard: FeatureCard, ProgramCard: ProgramCard, Checklist: Checklist, Schedule: Schedule, MenuCard: MenuCard, ContactCard: ContactCard, StickerBadge: StickerBadge, SiteHeader: SiteHeader, Field: Field, Reveal: Reveal };
  window.Vrtic = window.Vrtic || {};
  Object.assign(window.Vrtic, API);
  window.Vrtic.motion = { init: initMotion, tokens: MOTION };
})();
