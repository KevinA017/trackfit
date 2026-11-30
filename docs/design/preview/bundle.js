/* @ds-bundle: {"format":4,"namespace":"TrackFit","components":[{"name":"Wordmark"},{"name":"Icons"},{"name":"Button"},{"name":"TextField"},{"name":"Checkbox"},{"name":"ActivityTypeSelector"},{"name":"SegmentedControl"},{"name":"ActivityCard"},{"name":"MetricCard"},{"name":"TabBar"},{"name":"ConfirmSheet"},{"name":"Skeleton"},{"name":"ErrorBanner"},{"name":"EmptyState"},{"name":"GpsIndicator"},{"name":"MapPlaceholder"}]} */
(function () {
  'use strict';

  /* ---------- Iconos de trazo (estilo Ionicons outline, 24 × 24) ---------- */
  var P = {
    play: '<path d="M8 5.5v13l10.5-6.5z"/>',
    pause: '<path d="M8.5 5.5v13M15.5 5.5v13" stroke-width="2.6"/>',
    stop: '<rect x="6.5" y="6.5" width="11" height="11" rx="2"/>',
    flag: '<path d="M5 21V4M5 4h11.5l-2.5 4 2.5 4H5"/>',
    history: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    stats: '<path d="M4 20h16M7 16.5v-5M12 16.5v-9M17 16.5v-7"/>',
    person: '<circle cx="12" cy="8" r="3.8"/><path d="M4.5 20.5c1.4-3.8 4.2-5.6 7.5-5.6s6.1 1.8 7.5 5.6"/>',
    rec: '<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="3.2" fill="currentColor" stroke="none"/>',
    run: '<circle cx="15.5" cy="4.5" r="1.9"/><path d="M9.5 9h4l2.5 3h3M9.5 9 6.5 12M13.5 9 11 14.5l3 2.8V21M11 14.5 9 18.5H5"/>',
    walk: '<path d="M8 3.2c-1.9 0-3 2.4-3 4.9s1 4 2.9 4 2.6-1.9 2.6-4.4S9.9 3.2 8 3.2ZM5.8 14.8h4.4v1.8a2.2 2.2 0 0 1-4.4 0ZM16 7.2c1.9 0 3 2.4 3 4.9s-1 4-2.9 4-2.6-1.9-2.6-4.4S14.1 7.2 16 7.2ZM13.8 18.8h4.4v.4a2.2 2.2 0 0 1-4.4 0Z"/>',
    bike: '<circle cx="5.5" cy="16" r="3.5"/><circle cx="18.5" cy="16" r="3.5"/><path d="M5.5 16 9 9.5h6.5L18.5 16M9 9.5l3 6.5 3.5-6.5M7.5 6.5h3M14.5 6.5h2l1 3"/>',
    pin: '<path d="M12 21s-6.8-6-6.8-11.3a6.8 6.8 0 0 1 13.6 0C18.8 15 12 21 12 21Z"/><circle cx="12" cy="9.6" r="2.4"/>',
    pinoff: '<path d="M8 4.3A6.8 6.8 0 0 1 18.8 9.7c0 1.9-.9 3.9-2 5.6M14.6 18.2C13.2 19.9 12 21 12 21s-6.8-6-6.8-11.3c0-.9.2-1.8.5-2.6M3 3l18 18"/>',
    locate: '<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.6"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22"/>',
    back: '<path d="M15 5 8 12l7 7"/>',
    chev: '<path d="m9.5 5.5 6.5 6.5-6.5 6.5"/>',
    more: '<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3.2"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',
    eyeoff: '<path d="M10 5.8a9 9 0 0 1 2-.3c6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-2.6 3.4M6.6 7.2A16 16 0 0 0 2.5 12S6 18.5 12 18.5a9 9 0 0 0 4.6-1.3M9.9 9.9a3 3 0 0 0 4.2 4.2M3 3l18 18"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    circle: '<circle cx="12" cy="12" r="7"/>',
    alert: '<path d="M10.3 4.2 2.6 17.6A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-2.9L13.7 4.2a2 2 0 0 0-3.4 0Z"/><path d="M12 9.5v4M12 17h.01"/>',
    alertc: '<circle cx="12" cy="12" r="8.5"/><path d="M12 8v4.5M12 16h.01"/>',
    wifioff: '<path d="M2.5 8.8a14.5 14.5 0 0 1 4.6-2.9M10.8 5a14.5 14.5 0 0 1 10.7 3.8M5.5 12.2a9.6 9.6 0 0 1 3.8-2.2M14.8 10.2a9.6 9.6 0 0 1 3.7 2M8.8 15.6a4.6 4.6 0 0 1 6.4 0M12 19h.01M3 3l18 18"/>',
    refresh: '<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3M19.5 4.5v4.5H15"/>',
    trash: '<path d="M4.5 7h15M10 11v6M14 11v6M6.5 7l.9 12.2a1 1 0 0 0 1 .8h7.2a1 1 0 0 0 1-.8L17.5 7M9 7V4.5h6V7"/>',
    logout: '<path d="M14.5 4.5h4v15h-4M10 8l-4 4 4 4M6 12h10"/>',
    edit: '<path d="M4.5 19.5h3.8L19 8.8l-3.8-3.8L4.5 15.7Z"/><path d="m13 7.2 3.8 3.8"/>',
    camera: '<path d="M4 8.5h3.2L9 6h6l1.8 2.5H20v10.5H4Z"/><circle cx="12" cy="13.5" r="3.3"/>',
    mountain: '<path d="m3 19 6-10 4 6.2 2.2-3.2L21 19Z"/>',
    speed: '<path d="M4.2 17a7.8 7.8 0 1 1 15.6 0"/><path d="m12 17 4-5"/>',
    timer: '<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.5 2M9.5 2.5h5"/>',
    route: '<circle cx="6" cy="18" r="2.3"/><circle cx="18" cy="6" r="2.3"/><path d="M8.3 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.7"/>',
    shield: '<path d="M12 3.2 19.5 6v5.7c0 4.6-3.2 7.7-7.5 9.1-4.3-1.4-7.5-4.5-7.5-9.1V6Z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
    doc: '<path d="M7 3.5h6.8l4.7 4.7v12.3H7Z"/><path d="M13.5 3.5v5h5M9.8 13h5.5M9.8 16.5h5.5"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.2"/><path d="M8.2 10.5V7.8a3.8 3.8 0 0 1 7.6 0v2.7"/>',
    mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2.2"/><path d="m4 7.5 8 5.5 8-5.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    trophy: '<path d="M8 4h8v5.2a4 4 0 0 1-8 0Z"/><path d="M8 6H5.2a3 3 0 0 0 2.9 4M16 6h2.8a3 3 0 0 1-2.9 4M12 13.2V17M8.5 20h7"/>',
    hash: '<path d="M5 9h14M5 15h14M10 4 8 20M16 4l-2 16"/>',
    close: '<path d="M6.5 6.5 17.5 17.5M17.5 6.5 6.5 17.5"/>',
    settings: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
    calendar: '<rect x="4" y="5.5" width="16" height="14.5" rx="2.2"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
    moon: '<path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10Z"/>'
  };
  function icon(name, size, label) {
    size = size || 24;
    var a = label ? ' role="img" aria-label="' + label + '"' : ' aria-hidden="true"';
    return '<svg class="tf-ic" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"' + a + '>' + (P[name] || '') + '</svg>';
  }

  /* ---------- Datos de ejemplo (sección "Datos de ejemplo" del brief) ---------- */
  var TYPES = {
    run: { label: 'Correr', icon: 'run', noun: 'Carrera', paceLabel: 'Ritmo medio', paceNow: 'Ritmo', paceU: '/km' },
    walk: { label: 'Caminar', icon: 'walk', noun: 'Caminata', paceLabel: 'Ritmo medio', paceNow: 'Ritmo', paceU: '/km' },
    bike: { label: 'Bici', icon: 'bike', noun: 'Paseo en bici', paceLabel: 'Velocidad media', paceNow: 'Velocidad', paceU: 'km/h' }
  };
  var ACTS = [
    { id: 'a1', type: 'run', title: 'Carrera de la mañana', date: 'sáb 28 nov 2026, 7:15 a. m.', dist: '5.12', dur: '31:12', pace: '6:06', elev: 34, month: 'Noviembre 2026' },
    { id: 'a2', type: 'bike', title: 'Paseo en bici de la tarde', date: 'jue 26 nov 2026, 5:40 p. m.', dist: '18.40', dur: '52:40', pace: '21.0', elev: 96, month: 'Noviembre 2026' },
    { id: 'a3', type: 'walk', title: 'Caminata por el parque', date: 'mar 24 nov 2026, 8:05 p. m.', dist: '3.20', dur: '38:40', pace: '12:05', elev: 12, month: 'Noviembre 2026' },
    { id: 'a4', type: 'run', title: 'Carrera de la tarde', date: 'vie 30 oct 2026, 6:20 p. m.', dist: '4.80', dur: '29:36', pace: '6:10', elev: 27, month: 'Octubre 2026' },
    { id: 'a5', type: 'bike', title: 'Paseo en bici de la mañana', date: 'dom 25 oct 2026, 8:10 a. m.', dist: '22.15', dur: '1:04:12', pace: '20.7', elev: 118, month: 'Octubre 2026' }
  ];

  /* ---------- Componentes ---------- */
  function Button(o) {
    o = o || {};
    var v = o.variant || 'primary';
    var cls = 'tf-btn tf-btn--' + (v === 'danger-text' ? 'text tf-btn--danger-text' : v) + (o.xl ? ' tf-btn--xl' : '') + (o.cls ? ' ' + o.cls : '');
    var inner = o.loading ? '<span class="tf-spinner" aria-hidden="true"></span>' + (o.label || '') : (o.icon ? icon(o.icon, 22) : '') + (o.label || '');
    return '<button class="' + cls + '"' + (o.disabled ? ' disabled aria-disabled="true"' : '') + (o.loading ? ' aria-busy="true"' : '') + (o.go ? ' data-go="' + o.go + '"' : '') + (o.style ? ' style="' + o.style + '"' : '') + '>' + inner + '</button>';
  }
  function TextField(o) {
    o = o || {};
    var st = o.error ? ' is-error' : o.focus ? ' is-focus' : '';
    var input = '<input type="' + (o.password && !o.reveal ? 'password' : 'text') + '" value="' + (o.value || '') + '" placeholder="' + (o.placeholder || '') + '"' + (o.live ? '' : ' readonly') + ' aria-label="' + o.label + '">';
    var eye = o.password ? '<span class="tf-field__eye" role="button" aria-label="' + (o.reveal ? 'Ocultar contraseña' : 'Mostrar contraseña') + '">' + icon(o.reveal ? 'eyeoff' : 'eye', 22) + '</span>' : '';
    var help = o.error ? '<div class="tf-field__help" role="alert">' + icon('alertc', 18) + '<span>' + o.error + '</span></div>' : o.help ? '<div class="tf-field__help">' + o.help + '</div>' : '';
    return '<label class="tf-field' + st + '"><span class="tf-field__label">' + o.label + (o.optional ? ' <span class="tf-muted" style="font-weight:400">(opcional)</span>' : '') + '</span><span class="tf-field__box">' + input + eye + '</span>' + (o.extra || '') + help + '</label>';
  }
  function Checkbox(o) {
    return '<label class="tf-check' + (o.on ? ' is-on' : '') + '"' + (o.toggle ? ' data-toggle="' + o.toggle + '"' : '') + ' role="checkbox" aria-checked="' + (o.on ? 'true' : 'false') + '"><span class="tf-box">' + icon('check', 18) + '</span><span>' + o.label + '</span></label>';
  }
  function TypeTag(t) { var T = TYPES[t]; return '<span class="tf-type-tag tf-type--' + t + '">' + icon(T.icon, 18) + T.label + '</span>'; }
  function ActivityTypeSelector(sel, opts) {
    opts = opts || {};
    var keys = opts.all ? ['all', 'run', 'walk', 'bike'] : ['run', 'walk', 'bike'];
    return '<div class="tf-chips' + (opts.all ? ' tf-chips--nowrap' : '') + '" role="radiogroup" aria-label="Tipo de actividad">' + keys.map(function (k) {
      var on = k === sel;
      if (k === 'all') return '<button class="tf-chip tf-chip--plain' + (on ? ' is-on' : '') + '" role="radio" aria-checked="' + on + '" data-' + (opts.attr || 'type') + '="all">Todas</button>';
      return '<button class="tf-chip' + (on ? ' is-on' : '') + '" role="radio" aria-checked="' + on + '" data-' + (opts.attr || 'type') + '="' + k + '">' + (on ? icon('check', 18) : (opts.all ? '<span class="tf-type--' + k + '" style="background:none;display:inline-flex">' + icon(TYPES[k].icon, 18) + '</span>' : '<span class="tf-type-dot tf-type--' + k + '" style="width:24px;height:24px">' + icon(TYPES[k].icon, 16) + '</span>')) + TYPES[k].label + '</button>';
    }).join('') + '</div>';
  }
  function SegmentedControl(items, sel) {
    return '<div class="tf-seg" role="tablist">' + items.map(function (it) { return '<button role="tab" aria-selected="' + (it === sel) + '" class="' + (it === sel ? 'is-on' : '') + '" data-seg="' + it + '">' + it + '</button>'; }).join('') + '</div>';
  }
  function thumb(a) {
    return '<div class="tf-acard__thumb tf-map" aria-hidden="true"><svg viewBox="40 110 300 380" preserveAspectRatio="xMidYMid meet">' + mapBase() + '<path class="route" style="stroke-width:16" d="' + ROUTE_FULL + '"/></svg></div>';
  }
  function ActivityCard(a, o) {
    o = o || {};
    var T = TYPES[a.type];
    return '<article class="tf-acard" data-go="08" aria-label="' + T.label + ', ' + a.title + ', ' + a.dist + ' kilómetros">' +
      '<div class="tf-acard__head"><div class="tf-acard__icon tf-type--' + a.type + '">' + icon(T.icon, 24, T.label) + '</div>' +
      '<div style="min-width:0"><div class="tf-acard__title">' + a.title + '</div><div class="tf-acard__date">' + a.date + '</div></div>' + (o.thumb ? thumb(a) : '') + '</div>' +
      '<div class="tf-acard__stats tf-tnum"><div><b>' + a.dist + ' km</b><span>Distancia</span></div><div><b>' + a.dur + '</b><span>Tiempo</span></div><div><b>' + a.pace + ' ' + T.paceU + '</b><span>' + T.paceLabel + '</span></div></div></article>';
  }
  function MetricCard(label, value, unit, ic) {
    return '<div class="tf-mcard"><div class="tf-mcard__label">' + (ic ? icon(ic, 16) : '') + label + '</div><div class="tf-mcard__value tf-tnum">' + value + (unit ? '<small>' + unit + '</small>' : '') + '</div></div>';
  }
  function TabBar(active) {
    var tabs = [['rec', 'Grabar', 'rec', 'tab-rec'], ['hist', 'Historial', 'history', 'tab-hist'], ['stats', 'Estadísticas', 'stats', 'tab-stats'], ['prof', 'Perfil', 'person', 'tab-prof']];
    return '<nav class="tf-tabbar" role="tablist">' + tabs.map(function (t) {
      var on = t[0] === active;
      return '<button class="tf-tab' + (t[0] === 'rec' ? ' tf-tab--rec' : '') + (on ? ' is-on' : '') + '" role="tab" aria-selected="' + on + '" data-go="' + t[3] + '"><span class="tf-tab__pill">' + icon(t[2], 22) + '</span>' + t[1] + '</button>';
    }).join('') + '</nav>';
  }
  var SHEETS = {
    finish: { t: '¿Finalizar actividad?', d: 'Podrás revisarla antes de guardarla.', ok: 'Finalizar', no: 'Seguir grabando', ic: 'flag', danger: true, go: '06' },
    discard: { t: '¿Descartar actividad?', d: 'Se perderá la ruta grabada.', ok: 'Descartar', no: 'Cancelar', ic: 'trash', danger: true, go: '04' },
    delete: { t: '¿Eliminar actividad?', d: 'Se borrará también su ruta. No se puede deshacer.', ok: 'Eliminar', no: 'Cancelar', ic: 'trash', danger: true, go: '07' },
    logout: { t: '¿Cerrar sesión?', d: 'Tendrás que iniciar sesión de nuevo.', ok: 'Cerrar sesión', no: 'Cancelar', ic: 'logout', danger: false, go: '01' },
    account: { t: '¿Eliminar tu cuenta?', d: 'Se borrarán para siempre tu perfil, tus actividades y tus rutas. Escribe tu contraseña para confirmar.', ok: 'Eliminar cuenta', no: 'Cancelar', ic: 'alert', danger: true, go: '01', pass: true }
  };
  function ConfirmSheet(kind, o) {
    o = o || {};
    var S = SHEETS[kind];
    return '<div class="tf-sheet" role="dialog" aria-modal="true" aria-label="' + S.t + '"><div class="tf-sheet__grab"></div>' +
      '<div class="tf-sheet__icon' + (S.danger ? '' : ' neutral') + '">' + icon(S.ic, 24) + '</div>' +
      '<div class="tf-col" style="gap:6px"><h2 class="tf-t-subtitle">' + S.t + '</h2><p class="tf-t-body tf-muted">' + S.d + '</p></div>' +
      (S.pass ? TextField({ label: 'Contraseña', password: true, value: o.filled ? '••••••••••' : '', placeholder: 'Tu contraseña', live: o.live }) : '') +
      '<div class="tf-btns">' + Button({ variant: S.danger ? 'danger' : 'primary', label: S.ok, go: 'sheet-ok:' + kind, disabled: S.pass && !o.filled }) + Button({ variant: 'secondary', label: S.no, go: 'sheet-close' }) + '</div></div>';
  }
  function Skeleton() {
    return '<div class="tf-acard" aria-hidden="true" style="cursor:default"><div class="tf-acard__head"><div class="tf-skel" style="width:44px;height:44px;border-radius:14px"></div><div class="tf-col" style="gap:8px;flex:1"><div class="tf-skel" style="height:14px;width:60%"></div><div class="tf-skel" style="height:12px;width:80%"></div></div></div><div class="tf-acard__stats"><div class="tf-skel" style="height:34px"></div><div class="tf-skel" style="height:34px"></div><div class="tf-skel" style="height:34px"></div></div></div>';
  }
  var BANNERS = {
    offline: ['error', 'wifioff', 'Sin conexión. Revisa tu internet e inténtalo de nuevo.', 'Reintentar'],
    error: ['error', 'alertc', 'Algo salió mal. Inténtalo de nuevo.', 'Reintentar'],
    save: ['error', 'alertc', 'No pudimos guardar la actividad. Tu ruta sigue aquí.', 'Reintentar'],
    gps: ['warn', 'alert', 'Señal GPS débil. Seguimos intentando.', ''],
    paused: ['info', 'pause', 'Pausada', '']
  };
  function ErrorBanner(kind) {
    var B = BANNERS[kind];
    return '<div class="tf-banner tf-banner--' + B[0] + '" role="' + (B[0] === 'info' ? 'status' : 'alert') + '">' + icon(B[1], 22) + '<span class="tf-banner__txt">' + B[2] + '</span>' + (B[3] ? '<button class="tf-btn tf-btn--text">' + B[3] + '</button>' : '') + '</div>';
  }
  function EmptyState(o) {
    return '<div class="tf-empty">' + (o.art || emptyArt()) + '<h2 class="tf-t-subtitle">' + o.title + '</h2><p class="tf-t-body tf-muted" style="max-width:290px">' + o.text + '</p>' + (o.action ? '<div style="width:100%;max-width:290px;margin-top:8px">' + Button({ label: o.action, icon: 'rec', go: 'tab-rec' }) + '</div>' : '') + '</div>';
  }
  function GpsIndicator(state) {
    var m = { good: ['good', 'GPS bueno'], weak: ['weak', 'GPS débil'], search: ['search', 'Buscando GPS…'] }[state];
    return '<span class="tf-gps tf-gps--' + m[0] + '" role="status"><span class="tf-gps__dot"></span>' + m[1] + '</span>';
  }
  function Wordmark(size) {
    var s = size || 30;
    return '<span class="tf-wordmark" style="font-size:' + s + 'px" aria-label="TrackFit"><span class="tf-wordmark__mark" style="width:' + (s * 1.33) + 'px;height:' + (s * 1.33) + 'px;border-radius:' + (s * 0.4) + 'px">' +
      '<svg width="' + s * 0.9 + '" height="' + s * 0.9 + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 18c3 0 4-4 6.5-4S13 17 16 13s2-7 4-7"/><circle cx="4" cy="18" r=".6" fill="currentColor"/></svg></span><span>Track<i>Fit</i></span></span>';
  }

  /* ---------- Mapa (marcador de posición para react-native-maps) ---------- */
  var ROUTE_LIVE = 'M70 470V380H150V300C150 262 178 240 216 240';
  var ROUTE_FULL = ROUTE_LIVE + 'H300V140H210';
  function mapBase() {
    return '<rect class="land" x="-400" y="-400" width="1200" height="1400"/>' +
      '<path class="water" d="M-400 590C-100 540 60 640 220 610S520 540 800 590V1000H-400Z"/>' +
      '<rect class="park" x="230" y="268" width="140" height="112" rx="18"/><rect class="park" x="-60" y="118" width="170" height="104" rx="18"/><rect class="park" x="330" y="-40" width="160" height="120" rx="18"/>' +
      '<g class="road" stroke-width="7"><path d="M-400 470H800M-400 310H800M-400 60H800M10 -400V1000M360 -400V1000M240 -400V240M-400 525H800"/></g>' +
      '<g class="road" stroke-width="14"><path d="M-400 380H800M-400 240H800M-400 140H800M70 -400V1000M150 -400V1000M300 -400V1000M150 300C150 262 178 240 216 240"/><path d="M-200 900 520 -200" stroke-width="10"/></g>';
  }
  function MapPlaceholder(o) {
    o = o || {};
    var vb = o.view || '40 100 300 400';
    var s = '<svg viewBox="' + vb + '" preserveAspectRatio="xMidYMid ' + (o.slice ? 'slice' : 'meet') + '">' + mapBase();
    if (o.route) { var d = o.route === 'live' ? ROUTE_LIVE : ROUTE_FULL; s += '<path class="route-halo" d="' + d + '"/><path class="route" d="' + d + '"/>'; }
    if (o.markers) s += '<circle class="mk-start" cx="70" cy="470" r="9"/><rect class="mk-end" x="201" y="131" width="18" height="18" rx="4"/>';
    if (o.me) { s += (o.acc ? '<circle class="acc" cx="' + o.me[0] + '" cy="' + o.me[1] + '" r="' + o.acc + '"/>' : '') + '<circle class="me" cx="' + o.me[0] + '" cy="' + o.me[1] + '" r="' + (o.meR || 9) + '"/>'; }
    s += '</svg>';
    var label = o.label || 'Mapa';
    var attr = o.attr === false ? '' : '<span class="tf-map__attr" style="bottom:' + (o.attrBottom || 8) + 'px">Maps</span><span class="tf-map__attr tf-map__legal" style="bottom:' + (o.attrBottom || 8) + 'px">Legal</span>';
    return '<div class="tf-map" role="img" aria-label="' + label + '" style="' + (o.style || '') + '">' + s + attr + (o.overlay || '') + '</div>';
  }

  /* ---------- Gráficas ---------- */
  function lineChart(kind, type) {
    var W = 350, H = 150, l = 40, r = 8, t = 10, b = 24, n = 26, pts = [], i, v;
    var pace = kind === 'pace';
    var vals = [];
    for (i = 0; i < n; i++) {
      if (pace) v = type === 'bike' ? 21 + 3 * Math.sin(i / 2.6) + 1.4 * Math.sin(i * 1.7) : 366 + 18 * Math.sin(i / 3.1) + 9 * Math.sin(i * 1.9);
      else v = 214 + 14 * Math.sin(i / 4.2) + 6 * Math.sin(i / 1.6) + i * 0.6;
      vals.push(v);
    }
    var lo = pace ? (type === 'bike' ? 16 : 330) : 195, hi = pace ? (type === 'bike' ? 26 : 400) : 240;
    function X(i) { return l + (W - l - r) * i / (n - 1); }
    function Y(v) { return t + (H - t - b) * (1 - (v - lo) / (hi - lo)); }
    if (pace && type !== 'bike') Y = function (v) { return t + (H - t - b) * ((v - lo) / (hi - lo)); };
    for (i = 0; i < n; i++) pts.push(X(i).toFixed(1) + ' ' + Y(vals[i]).toFixed(1));
    var ticks = pace ? (type === 'bike' ? [[18, '18'], [21, '21'], [24, '24']] : [[340, '5:40'], [365, '6:05'], [390, '6:30']]) : [[200, '200'], [218, '218'], [236, '236']];
    var g = ticks.map(function (tk) { var y = Y(tk[0]).toFixed(1); return '<line class="grid" x1="' + l + '" x2="' + (W - r) + '" y1="' + y + '" y2="' + y + '"/><text x="' + (l - 6) + '" y="' + (+y + 4) + '" text-anchor="end">' + tk[1] + '</text>'; }).join('');
    var xl = '<text x="' + l + '" y="' + (H - 6) + '">0 km</text><text x="' + (W - r) + '" y="' + (H - 6) + '" text-anchor="end">5.12 km</text>';
    var path = 'M' + pts.join('L');
    var body = pace ? '<path class="line" d="' + path + '"/>' : '<path class="area" d="' + path + 'L' + X(n - 1) + ' ' + (H - b) + 'L' + l + ' ' + (H - b) + 'Z"/><path class="aline" d="' + path + '"/>';
    var label = pace ? (type === 'bike' ? 'Gráfica de velocidad a lo largo de la ruta, entre 18 y 24 km/h' : 'Gráfica de ritmo a lo largo de la ruta, entre 5:40 y 6:30 por kilómetro') : 'Perfil de elevación, de 200 a 236 metros';
    return '<svg class="tf-chart" viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="img" aria-label="' + label + '">' + g + body + xl + '</svg>';
  }
  function barChart() {
    var data = [['5 oct', 12.4], ['12 oct', 18.9], ['19 oct', 9.6], ['26 oct', 21.3], ['2 nov', 15.0], ['9 nov', 24.8], ['16 nov', 19.5], ['23 nov', 26.72]];
    var W = 350, H = 180, l = 30, b = 26, t = 30, max = 30, bw = 24;
    var step = (W - l) / data.length;
    var s = '';
    [0, 10, 20, 30].forEach(function (v) { var y = t + (H - t - b) * (1 - v / max); s += '<line class="grid" x1="' + l + '" x2="' + W + '" y1="' + y + '" y2="' + y + '"/><text x="' + (l - 6) + '" y="' + (y + 4) + '" text-anchor="end">' + v + '</text>'; });
    data.forEach(function (d, i) {
      var h = (H - t - b) * d[1] / max, x = l + step * i + (step - bw) / 2, y = H - b - h, cur = i === data.length - 1;
      s += '<rect class="bar' + (cur ? ' cur' : '') + '" x="' + x + '" y="' + y + '" width="' + bw + '" height="' + h + '" rx="6"><title>Semana del ' + d[0] + ': ' + d[1].toFixed(2) + ' km</title></rect>';
      s += '<text x="' + (x + bw / 2) + '" y="' + (H - 8) + '" text-anchor="middle"' + (cur ? ' style="fill:var(--text);font-weight:600"' : '') + '>' + d[0] + '</text>';
      if (cur) s += '<rect class="tip" x="' + (x + bw / 2 - 64) + '" y="' + (y - 30) + '" width="74" height="24" rx="7"/><text class="tiptx" x="' + (x + bw / 2 - 27) + '" y="' + (y - 13.5) + '" text-anchor="middle">26.72 km</text>';
    });
    return '<svg class="tf-chart" viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="img" aria-label="Distancia por semana de las últimas 8 semanas; semana actual, del 23 nov, 26.72 km">' + s + '</svg>';
  }

  /* ---------- Ilustraciones vectoriales simples ---------- */
  function permArt(denied) {
    return '<svg width="200" height="160" viewBox="0 0 200 160" aria-hidden="true"><rect x="10" y="20" width="180" height="130" rx="28" fill="var(--surface)"/>' +
      '<path d="M30 128C60 128 62 96 92 96S124 120 150 92 170 60 178 56" fill="none" stroke="' + (denied ? 'var(--border-strong)' : 'var(--primary)') + '" stroke-width="6" stroke-linecap="round" stroke-dasharray="' + (denied ? '2 12' : 'none') + '"/>' +
      '<circle cx="30" cy="128" r="7" fill="var(--background)" stroke="' + (denied ? 'var(--border-strong)' : 'var(--primary)') + '" stroke-width="4"/>' +
      '<g transform="translate(76 8)"><path d="M24 70S4 52 4 34a20 20 0 0 1 40 0c0 18-20 36-20 36Z" fill="' + (denied ? 'var(--text-secondary)' : 'var(--primary)') + '"/><circle cx="24" cy="33" r="8" fill="var(--background)"/>' +
      (denied ? '<path d="M2 4 48 68" stroke="var(--background)" stroke-width="9" stroke-linecap="round"/><path d="M2 4 48 68" stroke="var(--danger)" stroke-width="4" stroke-linecap="round"/>' : '') + '</g></svg>';
  }
  function emptyArt(kind) {
    var bars = kind === 'stats';
    return '<svg width="160" height="120" viewBox="0 0 160 120" aria-hidden="true"><rect x="8" y="8" width="144" height="104" rx="26" fill="var(--surface)"/>' +
      (bars ? '<g fill="var(--border-strong)"><rect x="40" y="70" width="14" height="22" rx="5"/><rect x="62" y="56" width="14" height="36" rx="5"/><rect x="84" y="78" width="14" height="14" rx="5"/></g><rect x="106" y="40" width="14" height="52" rx="5" fill="var(--primary)"/>'
        : '<path d="M30 86C50 86 52 60 76 60S100 80 124 46" fill="none" stroke="var(--border-strong)" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 10"/><circle cx="30" cy="86" r="7" fill="var(--primary)"/><g transform="translate(110 18)"><path d="M14 40S2 29 2 19a12 12 0 0 1 24 0c0 10-12 21-12 21Z" fill="var(--primary)"/><circle cx="14" cy="19" r="4.5" fill="var(--surface)"/></g>') + '</svg>';
  }

  /* ---------- Pantallas ---------- */
  function top(title, o) {
    o = o || {};
    return '<div class="tf-topbar">' + (o.back ? '<button class="tf-iconbtn" aria-label="Atrás" data-go="' + o.back + '">' + icon('back', 26) + '</button>' : '<span style="width:12px"></span>') +
      '<div class="tf-t-subtitle" style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + (title || '') + '</div>' + (o.right || '') + '</div>';
  }
  var S = {};

  S['01'] = function (s) {
    var err = s.state === 'error';
    return '<div class="tf-scroll' + (s.live ? ' is-live' : '') + (s.bottom ? ' is-bottom' : '') + '" style="position:relative;justify-content:center;gap:0;padding-bottom:40px">' +
      '<svg aria-hidden="true" viewBox="0 0 390 300" style="position:absolute;left:0;right:0;top:-10px;width:100%;opacity:.14"><path d="M-20 250C60 250 70 170 140 170S200 230 260 160 330 60 410 70" fill="none" stroke="var(--primary)" stroke-width="10" stroke-linecap="round"/><circle cx="260" cy="160" r="12" fill="var(--primary)"/></svg>' +
      '<div class="tf-col" style="gap:12px;margin-bottom:40px;position:relative">' + Wordmark(32) + '<p class="tf-t-body tf-muted" style="font-size:18px;line-height:26px">Registra tu ruta. Mide tu progreso.</p></div>' +
      '<div class="tf-col" style="gap:16px">' +
      TextField({ label: 'Correo', value: err || s.filled ? 'kevin@ejemplo.com' : '', placeholder: 'tu@correo.com', live: s.live, error: err ? ' ' : '' }).replace('<div class="tf-field__help" role="alert"><svg', '<div hidden><svg') +
      TextField({ label: 'Contraseña', password: true, value: err || s.filled ? '••••••••' : '', placeholder: 'Tu contraseña', live: s.live, error: err ? 'Correo o contraseña incorrectos.' : '' }) +
      '</div><div style="height:28px"></div>' + Button({ label: 'Iniciar sesión', go: 'login' }) +
      '<p class="tf-t-body" style="text-align:center;margin-top:16px;min-height:48px;display:flex;align-items:center;justify-content:center;gap:6px"><span class="tf-muted">¿No tienes cuenta?</span><a class="tf-link" data-go="02">Crea una</a></p></div>';
  };

  S['02'] = function (s) {
    var c = s.checks || [false, false, false];
    var st = s.state;
    var ready = st === 'ready' || (s.live && c[0] && c[1] && c[2]);
    var filled = st === 'ready' || st === 'errors' || s.live;
    var errs = st === 'errors';
    var req = '<div class="tf-req"><span class="' + (filled && !errs ? 'ok' : '') + '">' + icon(filled && !errs ? 'check' : 'circle', 16) + 'Al menos 8 caracteres</span></div>';
    var hint = !ready ? '<p class="tf-t-label tf-muted" style="display:flex;gap:6px;align-items:center;margin-top:4px">' + icon('lock', 16) + 'Completa los campos y marca las tres casillas para continuar.</p>' : '';
    return top('', { back: '01' }) + '<div class="tf-scroll' + (s.live ? ' is-live' : '') + (s.bottom ? ' is-bottom' : '') + '" style="gap:14px;padding-bottom:30px">' +
      '<h1 class="tf-t-title">Crear cuenta</h1>' +
      TextField({ label: 'Correo', value: filled ? 'kevin@ejemplo.com' : '', placeholder: 'tu@correo.com', error: errs ? 'Ya existe una cuenta con este correo.' : '', live: s.live }) +
      TextField({ label: 'Contraseña', password: true, value: filled ? (errs ? '••••' : '••••••••••') : '', placeholder: 'Mínimo 8 caracteres', extra: errs ? '' : req, error: errs ? 'Usa al menos 8 caracteres.' : '', live: s.live }) +
      TextField({ label: 'Confirmar contraseña', password: true, value: filled ? (errs ? '•••••' : '••••••••••') : '', placeholder: 'Repite tu contraseña', error: errs ? 'Las contraseñas no coinciden.' : '', live: s.live }) +
      '<div class="tf-col" style="gap:0;margin-top:-4px">' +
      Checkbox({ on: st === 'ready' || c[0], toggle: 'c0', label: 'Acepto los <a>Términos de uso</a> y la <a>Política de Privacidad</a>.' }) +
      Checkbox({ on: st === 'ready' || c[1], toggle: 'c1', label: 'Acepto que TrackFit use mi ubicación mientras grabo una actividad y guarde mis datos de actividad física para mostrar mi historial y mis estadísticas.' }) +
      Checkbox({ on: st === 'ready' || c[2], toggle: 'c2', label: 'Tengo 16 años o más.' }) + '</div>' +
      '<div class="tf-col" style="gap:6px">' + hint + Button({ label: 'Crear cuenta', disabled: !ready, go: '03' }) + '</div>' +
      '<p class="tf-t-body" style="text-align:center;min-height:48px;display:flex;align-items:center;justify-content:center"><a class="tf-link" data-go="01">Ya tengo cuenta</a></p></div>';
  };

  function permScreen(denied) {
    return '<div class="tf-scroll" style="justify-content:center;align-items:center;text-align:center;gap:20px">' + permArt(denied) +
      '<h1 class="tf-t-title" style="max-width:320px">' + (denied ? 'Sin acceso a tu ubicación' : 'TrackFit necesita tu ubicación') + '</h1>' +
      '<p class="tf-t-body tf-muted" style="max-width:340px">' + (denied ? 'Actívalo en Ajustes para poder grabar tus actividades.' : 'La usamos solo mientras grabas una actividad, con la app abierta, para dibujar tu ruta y calcular distancia y ritmo. Los mapas los muestran Apple Maps (iPhone) o Google Maps (Android), que reciben la zona del mapa que estás viendo.') + '</p></div>' +
      '<div class="tf-col" style="gap:8px;padding:0 20px 44px">' + Button({ label: denied ? 'Abrir ajustes' : 'Continuar', icon: denied ? 'settings' : '', go: '04' }) + Button({ variant: 'text', label: 'Ahora no', go: denied ? 'tab-hist' : '03b', style: 'width:100%' }) + '</div>';
  }
  S['03'] = function () { return permScreen(false); };
  S['03b'] = function () { return permScreen(true); };

  S['04'] = function (s) {
    var search = s.state === 'search';
    var type = s.type || 'run';
    var overlay = '<div style="position:absolute;top:62px;left:20px;right:20px;display:flex;justify-content:space-between;align-items:center">' + GpsIndicator(search ? 'search' : 'good') + '<button class="tf-iconbtn tf-iconbtn--float" aria-label="Centrar en mi ubicación">' + icon('locate', 22) + '</button></div>';
    return '<div style="position:absolute;inset:0 0 0 0;z-index:0">' + MapPlaceholder({ view: '95 150 240 300', me: search ? null : [216, 240], acc: 34, attrBottom: 300, style: 'position:absolute;inset:0', overlay: overlay, label: search ? 'Mapa, buscando tu posición' : 'Mapa con tu posición actual y círculo de precisión' }) + '</div>' +
      '<div style="flex:1"></div><div class="tf-recpanel" style="padding-bottom:20px;border-radius:24px 24px 0 0">' +
      '<div class="tf-col" style="gap:10px"><span class="tf-t-label tf-muted">Tipo de actividad</span>' + ActivityTypeSelector(type) + '</div>' +
      Button({ label: search ? 'Buscando señal GPS…' : 'Iniciar', icon: search ? '' : 'play', xl: true, disabled: search, go: '05' }) + '</div>' + TabBar('rec');
  };

  S['05'] = function (s) {
    var paused = s.state === 'paused', weak = s.state === 'weak';
    var type = s.type || 'run', T = TYPES[type];
    var pv = type === 'bike' ? '21.4' : '6:05';
    var overlay = '<div style="position:absolute;top:62px;left:20px;right:20px;display:flex;flex-direction:column;gap:10px"><div style="display:flex;justify-content:space-between;align-items:center">' + GpsIndicator(weak ? 'weak' : 'good') + '<span class="tf-type-tag tf-type--' + type + '" style="box-shadow:var(--shadow-float);height:36px;padding:0 14px 0 10px">' + icon(T.icon, 18) + T.label + '</span></div>' + (weak ? ErrorBanner('gps') : '') + '</div>';
    var dim = paused ? ' tf-dim' : '';
    return '<div style="position:absolute;inset:0;z-index:0">' + MapPlaceholder({ view: '20 120 340 410', route: 'live', me: [216, 240], acc: weak ? 40 : 16, attrBottom: 296, style: 'position:absolute;inset:0', overlay: overlay, label: 'Mapa con la ruta grabada en vivo y tu posición actual' }) + '</div>' +
      '<div style="flex:1"></div><div class="tf-recpanel">' +
      (paused ? '<div class="tf-banner tf-banner--warn" role="status" style="justify-content:center;font-weight:700">' + icon('pause', 20) + 'Pausada</div>' : '<div class="tf-sheet__grab" style="margin:-6px auto 0"></div>') +
      '<div class="tf-grid2' + dim + '" style="gap:8px">' +
      '<div><div class="tf-t-label tf-muted">Tiempo</div><div class="tf-t-metric tf-tnum">18:42</div></div>' +
      '<div><div class="tf-t-label tf-muted">Distancia</div><div class="tf-tnum"><span class="tf-t-metric">3.07</span><span class="tf-t-subtitle tf-muted" style="margin-left:4px">km</span></div></div>' +
      '<div><div class="tf-t-label tf-muted">' + T.paceNow + '</div><div class="tf-t-mcard tf-tnum">' + pv + ' <span class="tf-t-label tf-muted">' + T.paceU + '</span></div></div>' +
      '<div><div class="tf-t-label tf-muted">Desnivel</div><div class="tf-t-mcard tf-tnum">21 <span class="tf-t-label tf-muted">m</span></div></div></div>' +
      '<div style="display:flex;gap:12px">' + (paused ? Button({ label: 'Reanudar', icon: 'play', xl: true, go: '05' }) : Button({ variant: 'secondary', label: 'Pausar', icon: 'pause', xl: true, go: '05b' })) + Button({ variant: 'danger', label: 'Finalizar', icon: 'stop', xl: true, go: 'sheet:finish' }) + '</div></div>';
  };
  S['05b'] = function (s) { return S['05']({ state: 'paused', type: s.type, live: s.live }); };

  S['06'] = function (s) {
    var a = ACTS[0], T = TYPES[a.type], st = s.state;
    return top('Resumen de la actividad') + '<div class="tf-scroll' + (s.live ? ' is-live' : '') + (s.bottom ? ' is-bottom' : '') + '" style="gap:16px;padding-bottom:30px">' +
      MapPlaceholder({ view: '30 100 320 400', route: 'full', markers: true, style: 'height:200px;flex:none;border-radius:16px', label: 'Mapa con la ruta completa, inicio y fin' }) +
      '<div class="tf-row" style="justify-content:space-between">' + TypeTag(a.type) + '<span class="tf-t-label tf-muted">' + a.date + '</span></div>' +
      (st === 'error' ? ErrorBanner('save') : '') +
      '<div class="tf-grid2">' + MetricCard('Distancia', a.dist, 'km', 'route') + MetricCard('Tiempo', a.dur, '', 'timer') + MetricCard(T.paceLabel, a.pace, T.paceU, 'speed') + MetricCard('Desnivel', a.elev, 'm', 'mountain') + '</div>' +
      TextField({ label: 'Título', optional: true, placeholder: 'Carrera de la mañana', help: 'Si lo dejas vacío, usaremos “Carrera de la mañana”.', live: s.live }) +
      '<div class="tf-col" style="gap:4px;margin-top:4px">' + Button({ label: st === 'saving' ? 'Guardando…' : 'Guardar actividad', loading: st === 'saving', go: 'save' }) +
      Button({ variant: 'danger-text', label: 'Descartar', style: 'width:100%', go: 'sheet:discard', disabled: st === 'saving' }) + '</div></div>';
  };

  S['07'] = function (s) {
    var st = s.state, body = '';
    if (st === 'loading') body = '<div class="tf-skel" style="height:14px;width:120px;margin-top:8px"></div>' + Skeleton() + Skeleton() + Skeleton();
    else if (st === 'offline') body = ErrorBanner('offline');
    else if (st === 'error') body = ErrorBanner('error');
    else {
      var m = '';
      ACTS.forEach(function (a) { if (a.month !== m) { m = a.month; body += '<h2 class="tf-month">' + m + '</h2>'; } body += ActivityCard(a); });
    }
    return '<div style="padding:4px 20px 12px"><h1 class="tf-t-title">Historial</h1></div><div class="tf-scroll' + (s.live ? ' is-live' : '') + (s.bottom ? ' is-bottom' : '') + '" style="gap:12px;padding-bottom:20px">' + body + '</div>' + TabBar('hist');
  };
  S['07b'] = function (s) {
    return '<div style="padding:4px 20px 12px"><h1 class="tf-t-title">Historial</h1></div><div class="tf-scroll" style="justify-content:center">' + EmptyState({ title: 'Aún no tienes actividades', text: 'Graba tu primera salida y aparecerá aquí.', action: 'Grabar actividad' }) + '</div>' + TabBar('hist');
  };

  S['08'] = function (s) {
    var a = ACTS[0], T = TYPES[a.type];
    return top(a.title, { back: '07', right: '<button class="tf-iconbtn" aria-label="Más opciones" data-go="menu">' + icon('more', 26) + '</button>' }) +
      (s.menu ? '<div class="tf-menu" role="menu"><div role="menuitem" data-go="menu">' + icon('edit', 20) + 'Renombrar</div><div role="menuitem" style="color:var(--danger)" data-go="sheet:delete">' + icon('trash', 20) + 'Eliminar</div></div>' : '') +
      '<div class="tf-scroll' + (s.live ? ' is-live' : '') + (s.bottom ? ' is-bottom' : '') + '" style="gap:16px;padding-bottom:30px">' +
      MapPlaceholder({ view: '30 100 320 400', route: 'full', markers: true, style: 'height:210px;flex:none;border-radius:16px', label: 'Mapa con la ruta completa de la actividad, inicio y fin' }) +
      '<div class="tf-row" style="justify-content:space-between">' + TypeTag(a.type) + '<span class="tf-t-label tf-muted">' + a.date + '</span></div>' +
      '<div class="tf-grid2">' + MetricCard('Distancia', a.dist, 'km', 'route') + MetricCard('Tiempo', a.dur, '', 'timer') + MetricCard(T.paceLabel, a.pace, T.paceU, 'speed') + MetricCard('Desnivel positivo', a.elev, 'm', 'mountain') + '</div>' +
      '<div class="tf-card tf-col" style="gap:8px"><div class="tf-row" style="justify-content:space-between"><h2 class="tf-t-subtitle" style="font-size:17px">Ritmo</h2><span class="tf-t-label tf-muted">min/km</span></div>' + lineChart('pace', a.type) + '</div>' +
      '<div class="tf-card tf-col" style="gap:8px"><div class="tf-row" style="justify-content:space-between"><h2 class="tf-t-subtitle" style="font-size:17px">Perfil de elevación</h2><span class="tf-t-label tf-muted">m</span></div>' + lineChart('elev', a.type) + '</div></div>';
  };

  var RECORDS = {
    run: [['Mayor distancia', '10.05', 'km'], ['Mayor duración', '1:02:18', ''], ['Mejor ritmo', '5:41', '/km'], ['Mayor desnivel', '88', 'm']],
    walk: [['Mayor distancia', '6.40', 'km'], ['Mayor duración', '1:18:05', ''], ['Mejor ritmo', '11:32', '/km'], ['Mayor desnivel', '41', 'm']],
    bike: [['Mayor distancia', '32.60', 'km'], ['Mayor duración', '1:38:20', ''], ['Mejor velocidad', '23.4', 'km/h'], ['Mayor desnivel', '210', 'm']]
  };
  function recordCard(t) {
    var T = TYPES[t];
    return '<div class="tf-card tf-col" style="gap:12px"><div class="tf-row">' + TypeTag(t) + '</div><div class="tf-grid2" style="gap:14px 12px">' +
      RECORDS[t].map(function (r) { return '<div><div class="tf-t-label tf-muted">' + r[0] + '</div><div class="tf-tnum" style="font-size:20px;line-height:26px;font-weight:600">' + r[1] + (r[2] ? ' <span class="tf-t-label tf-muted">' + r[2] + '</span>' : '') + '</div></div>'; }).join('') + '</div></div>';
  }
  S['09'] = function (s) {
    var st = s.state, seg = s.seg || 'Semana', f = s.filter || 'all';
    var head = '<div style="padding:4px 20px 12px"><h1 class="tf-t-title">Estadísticas</h1></div>';
    var ctr = SegmentedControl(['Semana', 'Mes', 'Total'], seg) + ActivityTypeSelector(f, { all: true, attr: 'filter' });
    var body;
    if (st === 'empty') body = ctr + EmptyState({ title: 'Todavía no hay datos', text: 'Cuando registres actividades verás aquí tu progreso.', art: emptyArt('stats') });
    else if (st === 'loading') body = ctr + '<div class="tf-grid2">' + [1, 2, 3, 4].map(function () { return '<div class="tf-skel" style="height:84px;border-radius:16px"></div>'; }).join('') + '</div><div class="tf-skel" style="height:220px;border-radius:16px"></div>';
    else body = ctr +
      '<div class="tf-col" style="gap:4px"><span class="tf-t-label tf-muted">Semana del 23 nov</span>' +
      '<div class="tf-grid2">' + MetricCard('Distancia total', '26.72', 'km', 'route') + MetricCard('Tiempo total', '2:02:32', '', 'timer') + MetricCard('Actividades', '3', '', 'hash') + MetricCard('Desnivel', '142', 'm', 'mountain') + '</div></div>' +
      '<div class="tf-card tf-col" style="gap:4px"><div class="tf-row" style="justify-content:space-between"><h2 class="tf-t-subtitle" style="font-size:17px">Distancia por semana</h2><span class="tf-t-label tf-muted">km · 8 semanas</span></div>' + barChart() + '</div>' +
      '<h2 class="tf-t-subtitle" style="margin-top:4px;display:flex;gap:8px;align-items:center">' + icon('trophy', 22) + 'Récords personales</h2>' +
      (f === 'all' ? recordCard('run') + recordCard('walk') + recordCard('bike') : recordCard(f));
    return head + '<div class="tf-scroll' + (s.live ? ' is-live' : '') + (s.bottom ? ' is-bottom' : '') + '" style="gap:16px;padding-bottom:20px">' + body + '</div>' + TabBar('stats');
  };
  S['09b'] = function (s) { return S['09']({ state: 'empty', live: s.live }); };

  S['10'] = function (s) {
    var noname = s.state === 'noname';
    var consents = [['Términos y Política de Privacidad', 'v1.0 · 14 sep 2026'], ['Ubicación y actividad física', 'v1.0 · 14 sep 2026']];
    return '<div style="padding:4px 20px 12px"><h1 class="tf-t-title">Perfil</h1></div><div class="tf-scroll' + (s.live ? ' is-live' : '') + (s.bottom ? ' is-bottom' : '') + '" style="gap:20px;padding-bottom:24px">' +
      '<div class="tf-row" style="gap:16px"><div class="tf-avatar" role="img" aria-label="Avatar con iniciales KS">KS</div><div class="tf-col" style="gap:2px;min-width:0">' +
      (noname ? '<div class="tf-row" style="gap:4px"><span class="tf-t-subtitle tf-muted" style="font-size:18px">Sin nombre de usuario</span></div><button class="tf-btn tf-btn--text" style="padding:0;justify-content:flex-start;height:36px" data-go="11">' + icon('plus', 18) + 'Agregar</button>' : '<span class="tf-t-subtitle">kevin.sm</span>') +
      '<span class="tf-t-body tf-muted" style="font-size:15px">kevin@ejemplo.com</span></div></div>' +
      '<div class="tf-card" style="display:grid;grid-template-columns:0.9fr 1.2fr 1.5fr;gap:8px;padding:14px 16px">' +
      '<div><div class="tf-tnum" style="font-size:20px;font-weight:600">24</div><div class="tf-t-label tf-muted">Actividades</div></div>' +
      '<div><div class="tf-tnum" style="font-size:20px;font-weight:600">186.40 <span class="tf-t-label tf-muted">km</span></div><div class="tf-t-label tf-muted">Distancia total</div></div>' +
      '<div><div style="font-size:15px;line-height:26px;font-weight:600;white-space:nowrap">septiembre 2026</div><div class="tf-t-label tf-muted">Miembro desde</div></div></div>' +
      '<div class="tf-col" style="gap:8px"><h2 class="tf-t-label tf-muted" style="text-transform:uppercase;letter-spacing:.6px;font-weight:600">Privacidad</h2><div class="tf-list">' +
      consents.map(function (c) { return '<div class="tf-li" style="min-height:60px">' + '<span style="color:var(--primary)">' + icon('shield', 22) + '</span><div class="tf-col"><span style="font-size:15px;line-height:20px">' + c[0] + '</span><span class="tf-t-label tf-muted">Aceptado · ' + c[1] + '</span></div></div>'; }).join('') +
      '<div class="tf-li">' + icon('doc', 22) + 'Términos de uso<span class="tf-li__end">' + icon('chev', 20) + '</span></div><div class="tf-li">' + icon('doc', 22) + 'Política de Privacidad<span class="tf-li__end">' + icon('chev', 20) + '</span></div></div></div>' +
      '<div class="tf-list"><div class="tf-li" data-go="11">' + icon('edit', 22) + 'Editar perfil<span class="tf-li__end">' + icon('chev', 20) + '</span></div><div class="tf-li" data-go="sheet:logout">' + icon('logout', 22) + 'Cerrar sesión</div></div>' +
      '<div style="height:12px"></div><div class="tf-list"><div class="tf-li" style="color:var(--danger);font-weight:600" data-go="sheet:account">' + icon('trash', 22) + 'Eliminar cuenta</div></div></div>' + TabBar('prof');
  };

  S['11'] = function (s) {
    var taken = s.state === 'taken';
    return top('Editar perfil', { back: '10' }) + '<div class="tf-scroll' + (s.live ? ' is-live' : '') + (s.bottom ? ' is-bottom' : '') + '" style="gap:24px;padding-top:16px">' +
      '<div class="tf-col" style="align-items:center;gap:8px"><div class="tf-avatar" style="width:104px;height:104px;font-size:38px" role="img" aria-label="Avatar con iniciales KS">KS</div>' +
      '<div class="tf-row" style="gap:4px">' + Button({ variant: 'text', label: 'Cambiar foto', icon: 'camera' }) + Button({ variant: 'text', label: 'Quitar foto', cls: 'tf-btn--danger-text', disabled: true }) + '</div>' +
      '<span class="tf-t-label tf-muted">La foto es opcional.</span></div>' +
      TextField({ label: 'Nombre de usuario', optional: true, value: taken ? 'corredor' : 'kevin.sm', focus: !taken, error: taken ? 'Ese nombre ya está en uso.' : '', help: 'De 3 a 30 caracteres.', live: s.live }) +
      '<div style="flex:1"></div></div><div style="padding:12px 20px 44px">' + Button({ label: 'Guardar', go: '10' }) + '</div>';
  };

  var SHEET_BG = { finish: ['05', {}], discard: ['06', {}], delete: ['08', {}], logout: ['10', {}], account: ['10', {}] };
  S['12'] = function (s) {
    var k = s.sheet || 'finish', bg = SHEET_BG[k];
    return S[bg[0]](bg[1]) + sheetLayer(k, s);
  };
  function sheetLayer(k, s) { return '<div class="tf-scrim" data-go="sheet-close-bg">' + ConfirmSheet(k, { filled: s && s.filled, live: s && s.live }) + '</div>'; }

  var NAMES = { '01': '01 Inicio de sesión', '02': '02 Registro', '03': '03 Permiso de ubicación', '03b': '03b Permiso denegado', '04': '04 Preparar actividad', '05': '05 Grabando', '05b': '05b Pausada', '06': '06 Resumen de la actividad', '07': '07 Historial', '07b': '07b Historial vacío', '08': '08 Detalle de actividad', '09': '09 Estadísticas', '09b': '09b Estadísticas vacío', '10': '10 Perfil', '11': '11 Editar perfil', '12': '12 Confirmaciones' };

  function statusBar() {
    return '<div class="tf-status" aria-hidden="true"><span class="tf-tnum">9:41</span><span class="tf-status__isl"></span><span class="tf-status__r">' +
      '<svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>' +
      '<svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M1.5 4.5a9.5 9.5 0 0 1 13 0M4 7.3a6 6 0 0 1 8 0"/><circle cx="8" cy="10" r="1" fill="currentColor"/></svg>' +
      '<svg width="27" height="13" viewBox="0 0 27 13" fill="none"><rect x=".5" y=".5" width="23" height="12" rx="3.5" stroke="currentColor" opacity=".4"/><rect x="2.5" y="2.5" width="17" height="8" rx="2" fill="currentColor"/><path d="M25 4.5v4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity=".5"/></svg></span></div>';
  }
  function phone(id, s, theme, small) {
    s = s || {};
    var inner = s.sheet && id !== '12' ? S[id](s) + sheetLayer(s.sheet, s) : S[id](s);
    return '<div class="tf tf-phone' + (small ? ' tf-phone--360' : '') + '" data-theme="' + theme + '" data-screen="' + id + '">' + statusBar() + inner + '<div class="tf-home"></div></div>';
  }

  /* Tablero: varias pantallas lado a lado. items = [[id, state-object, theme, label]] */
  function board(el, items) {
    el.innerHTML = '<div class="tf-board">' + items.map(function (it) {
      var small = it[4] === 360;
      return '<div class="tf-board__item"><div class="tf-board__label">' + (it[3] || NAMES[it[0]]) + ' <span>' + (it[2] === 'dark' ? 'Oscuro' : 'Claro') + (small ? ' · 360 × 800' : ' · 390 × 844') + '</span></div>' + phone(it[0], it[1], it[2], small) + '</div>';
    }).join('') + '</div>';
  }

  /* ---------- Prototipo navegable ---------- */
  function prototype(el) {
    var st = { id: '01', theme: 'light', type: 'run', checks: [false, false, false], granted: false, menu: false, sheet: null, seg: 'Semana', filter: 'all', state: '', filled: true };
    var FLOW = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10'];
    function render() {
      var s = { live: true, type: st.type, checks: st.checks, menu: st.menu, sheet: st.sheet, seg: st.seg, filter: st.filter, state: st.state, filled: st.filled };
      var nav = ['01','02','03','03b','04','05','05b','06','07','07b','08','09','09b','10','11'].map(function (k) { return '<button data-jump="' + k + '" style="appearance:none;border:0;text-align:left;font:inherit;font-size:13px;padding:7px 10px;border-radius:8px;cursor:pointer;background:' + (k === st.id ? 'var(--primary-soft)' : 'transparent') + ';color:' + (k === st.id ? 'var(--primary)' : 'var(--text)') + ';font-weight:' + (k === st.id ? 600 : 400) + '">' + NAMES[k] + '</button>'; }).join('');
      el.innerHTML = '<div class="tf" style="display:flex;gap:32px;padding:24px;align-items:flex-start">' +
        '<div style="display:flex;flex-direction:column;gap:12px;align-items:center">' + phone(st.id, s, st.theme) + '</div>' +
        '<div class="tf-col" style="gap:14px;width:250px;padding-top:4px"><div class="tf-t-subtitle">Prototipo</div><p class="tf-t-label tf-muted" style="font-weight:400;font-size:14px;line-height:20px">Recorrido: Inicio de sesión → Registro → Grabar → Grabando → Resumen → Historial → Detalle → Estadísticas → Perfil. Toca los botones, pestañas y tarjetas dentro del teléfono.</p>' +
        '<div class="tf-row"><button class="tf-btn tf-btn--secondary" style="height:40px;font-size:14px;padding:0 12px" data-theme-toggle>' + icon(st.theme === 'light' ? 'moon' : 'sun', 18) + (st.theme === 'light' ? 'Modo oscuro' : 'Modo claro') + '</button><button class="tf-btn tf-btn--secondary" style="height:40px;font-size:14px;padding:0 12px" data-next>Siguiente ' + icon('chev', 18) + '</button></div>' +
        '<div class="tf-col" style="gap:2px">' + nav + '</div></div></div>';
      var sc = el.querySelector('.tf-scroll'); if (sc) sc.scrollTop = 0;
    }
    function go(t) {
      st.menu = false;
      if (t === 'login') t = st.granted ? '04' : '03';
      if (t === 'tab-rec') t = st.granted ? '04' : '03';
      if (t === 'tab-hist') t = '07'; if (t === 'tab-stats') t = '09'; if (t === 'tab-prof') t = '10';
      if (t === '04' || t === '05') st.granted = true;
      st.sheet = null; st.state = ''; st.id = t; render();
    }
    el.addEventListener('click', function (e) {
      var j = e.target.closest('[data-jump]'); if (j) { st.sheet = null; st.menu = false; st.state = ''; st.id = j.getAttribute('data-jump'); return render(); }
      if (e.target.closest('[data-theme-toggle]')) { st.theme = st.theme === 'light' ? 'dark' : 'light'; return render(); }
      if (e.target.closest('[data-next]')) { var i = FLOW.indexOf(st.id); return go(FLOW[(i + 1) % FLOW.length]); }
      var tg = e.target.closest('[data-toggle]'); if (tg) { e.preventDefault(); var n = +tg.getAttribute('data-toggle').slice(1); st.checks[n] = !st.checks[n]; return render(); }
      var ty = e.target.closest('[data-type]'); if (ty) { st.type = ty.getAttribute('data-type'); return render(); }
      var fl = e.target.closest('[data-filter]'); if (fl) { st.filter = fl.getAttribute('data-filter'); return render(); }
      var sg = e.target.closest('[data-seg]'); if (sg) { st.seg = sg.getAttribute('data-seg'); return render(); }
      var g = e.target.closest('[data-go]'); if (!g || g.disabled) return;
      var t = g.getAttribute('data-go');
      if (t === 'sheet-close-bg') { if (e.target === g) { st.sheet = null; render(); } return; }
      if (t === 'sheet-close') { st.sheet = null; return render(); }
      if (t.indexOf('sheet-ok:') === 0) { return go(SHEETS[t.slice(9)].go); }
      if (t.indexOf('sheet:') === 0) { st.menu = false; st.sheet = t.slice(6); return render(); }
      if (t === 'menu') { st.menu = !st.menu; return render(); }
      if (t === 'save') { st.state = 'saving'; render(); setTimeout(function () { go('07'); }, 900); return; }
      go(t);
    });
    render();
  }

  window.TrackFit = {
    icon: icon, icons: Object.keys(P), TYPES: TYPES, ACTS: ACTS, SHEETS: SHEETS, NAMES: NAMES,
    Wordmark: Wordmark, Button: Button, TextField: TextField, Checkbox: Checkbox, ActivityTypeSelector: ActivityTypeSelector, TypeTag: TypeTag,
    SegmentedControl: SegmentedControl, ActivityCard: ActivityCard, MetricCard: MetricCard, TabBar: TabBar, ConfirmSheet: ConfirmSheet,
    Skeleton: Skeleton, ErrorBanner: ErrorBanner, EmptyState: EmptyState, GpsIndicator: GpsIndicator, MapPlaceholder: MapPlaceholder,
    screens: S, phone: phone, board: board, prototype: prototype
  };
})();
