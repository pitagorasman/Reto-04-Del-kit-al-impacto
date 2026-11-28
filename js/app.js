// ==================== FALLBACK DATA (para apertura local sin servidor) ====================
const FALLBACK_DATA = {
  "proyecto": "Del kit al impacto — Reto 04 · CoAfina 2026",
  "organizacion": "Creative Commons Venezuela",
  "licencia_datos": "CC BY 4.0",
  "fecha_corte": "2026-11-15",
  "centro_operaciones": {
    "id": "ucv-ciencias",
    "nombre": "Facultad de Ciencias — UCV (Centro de Operaciones)",
    "region": "Caracas",
    "direccion": "Paseo Los Ilustres, Ciudad Universitaria de Caracas, Caracas 1040, Distrito Capital",
    "lat": 10.48667,
    "lng": -66.89083,
    "armados": 600,
    "rol": "Recepción de insumos, armado del 100% de los kits (600) y distribución."
  },
  "totales": {
    "kits_armados": 600,
    "kits_entregados": 600,
    "saldo_inventario": 0,
    "dibujos_recibidos": 60,
    "kits_ampliados_por_asignar": 10
  },
  "sedes_entrega": [
    {
      "id": "fe-alegria-abraham-reyes",
      "sede": "Colegio Fe y Alegría Abraham Reyes",
      "tipo": "Centro Educativo",
      "region": "Caracas",
      "parroquia": "Parroquia 23 de Enero",
      "direccion": "Zona Central, detrás del Bloque 29, Calle Cristo Rey, Parroquia 23 de Enero, Caracas 1030, Distrito Capital",
      "lat": 10.50838,
      "lng": -66.93725,
      "entregados": 184,
      "permisos": "Verificados",
      "fecha_iso": "2026-10-08",
      "fecha_entrega": "Jueves 08 oct 2026"
    },
    {
      "id": "polideportivo-jmv",
      "sede": "Refugio Polideportivo José María Vargas",
      "tipo": "Refugio",
      "region": "La Guaira",
      "parroquia": "Maiquetía (Parroquia Carlos Soublette)",
      "direccion": "Avenida Soublette, Parroquia Carlos Soublette, Maiquetía 1161, Estado La Guaira",
      "lat": 10.60013,
      "lng": -66.97062,
      "entregados": 171,
      "permisos": "Verificados",
      "fecha_iso": "2026-10-03",
      "fecha_entrega": "Sábado 03 oct 2026"
    },
    {
      "id": "uen-republica-panama",
      "sede": "Refugio Colegio UEN República de Panamá",
      "tipo": "Refugio / Centro Educativo",
      "region": "La Guaira",
      "parroquia": "La Guaira",
      "direccion": "Sector Avenida Soublette del Cardonal, frente a la Av. Soublette, La Guaira 1160, Estado La Guaira",
      "lat": 10.60188,
      "lng": -66.92612,
      "entregados": 129,
      "permisos": "Verificados",
      "fecha_iso": "2026-10-03",
      "fecha_entrega": "Sábado 03 oct 2026"
    },
    {
      "id": "iglesia-universal-lg",
      "sede": "Refugio Iglesia Universal",
      "tipo": "Refugio",
      "region": "La Guaira",
      "parroquia": "Maiquetía / La Guaira",
      "direccion": "Calle San Sebastián esquina Calle Navarrete, Maiquetía 1161, Estado La Guaira",
      "lat": 10.59425,
      "lng": -66.9525,
      "entregados": 25,
      "permisos": "Verificados",
      "fecha_iso": "2026-10-03",
      "fecha_entrega": "Sábado 03 oct 2026"
    },
    {
      "id": "club-campo-golf",
      "sede": "Refugio Club Campo de Golf",
      "tipo": "Refugio",
      "region": "La Guaira",
      "parroquia": "Caraballeda",
      "direccion": "Avenida José María España / Avenida Charama, Urbanización Caraballeda 1165, Estado La Guaira",
      "lat": 10.61375,
      "lng": -66.8415,
      "entregados": 91,
      "permisos": "Verificados",
      "fecha_iso": "2026-11-14",
      "fecha_entrega": "Sábado 14 nov 2026"
    }
  ],
  "kit_contenido": [
    {
      "cantidad": "1",
      "item": "Bloc de dibujo",
      "detalle": "20 hojas blancas"
    },
    {
      "cantidad": "12",
      "item": "Lápices de colores",
      "detalle": "En su caja (7.200 en total)"
    },
    {
      "cantidad": "4",
      "item": "Lápices HB",
      "detalle": "2.400 en total"
    },
    {
      "cantidad": "1",
      "item": "Sacapuntas",
      "detalle": "630 adquiridos para el ciclo"
    },
    {
      "cantidad": "1",
      "item": "Borrador",
      "detalle": "600 entregados"
    },
    {
      "cantidad": "1",
      "item": "Cartuchera",
      "detalle": "Producción local en Venezuela"
    },
    {
      "cantidad": "1",
      "item": "Bolsa",
      "detalle": "Kit organizado"
    },
    {
      "cantidad": "1",
      "item": "Invitación QR",
      "detalle": "Única y voluntaria (~50 págs. recortadas)"
    }
  ],
  "linea_tiempo": [
    {
      "fecha": "Julio 2026",
      "titulo": "Diseño y planificación",
      "detalle": "La propuesta inicial se ajustó hasta una meta realizable de 600 kits.",
      "estado": "completado"
    },
    {
      "fecha": "Agosto 2026",
      "titulo": "Adquisición y fabricación local",
      "detalle": "Se adquirieron los materiales y comenzó la producción local de 600 cartucheras reutilizables.",
      "estado": "completado"
    },
    {
      "fecha": "Septiembre 2026",
      "titulo": "Armado y sistema QR en UCV",
      "detalle": "Se verificaron insumos, se imprimieron y cortaron 600 códigos QR y se armaron los primeros 350 kits en la Facultad de Ciencias.",
      "estado": "completado"
    },
    {
      "fecha": "Octubre 2026",
      "titulo": "600 armados · 509 entregados",
      "detalle": "Con los 250 blocs finales se completó el lote; dos jornadas entregaron 325 kits en La Guaira (3 oct) y 184 en Caracas (8 oct).",
      "estado": "completado"
    },
    {
      "fecha": "14 Nov 2026",
      "titulo": "Meta completa (600 / 600)",
      "detalle": "Los 91 kits finales llegaron a Caraballeda (refugio del Campo de Golf), cerrando con cero pendientes.",
      "estado": "completado"
    },
    {
      "fecha": "30 Nov 2026",
      "titulo": "Cierre de concurso y 10 kits ampliados",
      "detalle": "Selección de 10 dibujos (sin primer ni último lugar) para recibir 10 kits ampliados y preparar el segundo ciclo.",
      "estado": "proximo"
    }
  ],
  "operacion_nova": {
    "equipo": "Trabajo voluntario de estudiantes de la UCV (Facultad de Ciencias)",
    "pasos": [
      {
        "num": "01",
        "titulo": "Recibir y verificar",
        "detalle": "Contar cajas, lápices, blocs, cartucheras, borradores, sacapuntas y bolsas."
      },
      {
        "num": "02",
        "titulo": "Preparar 600 QR",
        "detalle": "Imprimir unas 50 páginas, cortar cada código y mantener su carácter único."
      },
      {
        "num": "03",
        "titulo": "Armar 600 kits",
        "detalle": "Organizar materiales, colocar la invitación QR y conciliar cada lote."
      },
      {
        "num": "04",
        "titulo": "Transportar y entregar",
        "detalle": "Coordinar espacios, movilizar los lotes y acompañar las 3 jornadas."
      }
    ]
  },
  "privacidad_qr": [
    "Participar nunca fue una condición para recibir el kit.",
    "No se solicitan apellidos, escuela, dirección, documento ni fecha de nacimiento del niño.",
    "La persona adulta puede tomar la foto en el momento o cargar una imagen existente.",
    "Cada QR permite un solo envío y la publicación requiere una autorización separada."
  ],
  "foto_kit": "./assets/kit_real.jpg",
  "finanzas": {
    "recaudado_usd": 2800,
    "recibido_local_usdt": 2400,
    "total_compras_usdt": 2348.25,
    "logistica_local_usdt": 51.75,
    "compra_por_kit_usdt": 3.91,
    "nota": "Porcentajes publicados en el informe de cierre operativo (15 nov 2026), sin auditoría externa. El trabajo voluntario de estudiantes de la UCV no está monetizado en el balance financiero.",
    "distribucion_porcentual": [
      {
        "concepto": "Compras locales verificadas",
        "porcentaje": 83.9,
        "porcentaje_redondeado": 84,
        "monto": 2348.25,
        "color": "#0d9488"
      },
      {
        "concepto": "Reservado para premios y siguiente etapa",
        "porcentaje": 9.3,
        "porcentaje_redondeado": 9,
        "monto": 260.0,
        "color": "#0f172a"
      },
      {
        "concepto": "Conversión, cambio y comisiones",
        "porcentaje": 5.0,
        "porcentaje_redondeado": 5,
        "monto": 140.0,
        "color": "#dc2626"
      },
      {
        "concepto": "Logística local",
        "porcentaje": 1.8,
        "porcentaje_redondeado": 2,
        "monto": 51.75,
        "color": "#f59e0b"
      }
    ],
    "compras_verificadas": [
      {
        "concepto": "Lápices y colores",
        "usdt": 1295.11
      },
      {
        "concepto": "Cartucheras · primer 50%",
        "usdt": 231.1
      },
      {
        "concepto": "Cartucheras · segundo 50%",
        "usdt": 233.97
      },
      {
        "concepto": "Primeros 350 blocs",
        "usdt": 251.03
      },
      {
        "concepto": "250 blocs restantes",
        "usdt": 197.31
      },
      {
        "concepto": "Borradores y sacapuntas",
        "usdt": 115.44
      },
      {
        "concepto": "600 bolsas",
        "usdt": 19.17
      },
      {
        "concepto": "Impresión de 600 QR",
        "usdt": 5.12
      }
    ]
  }
};

const REAL_DRAWINGS_MANIFEST = [
  {
    "id": "DIB-R01",
    "archivo": "./private/dibujos/dib-r01.jpg",
    "ref_interna": "028477d0"
  },
  {
    "id": "DIB-R02",
    "archivo": "./private/dibujos/dib-r02.jpg",
    "ref_interna": "3ea5dbcf"
  },
  {
    "id": "DIB-R03",
    "archivo": "./private/dibujos/dib-r03.jpg",
    "ref_interna": "40515aa7"
  },
  {
    "id": "DIB-R04",
    "archivo": "./private/dibujos/dib-r04.jpg",
    "ref_interna": "46c85ba7"
  },
  {
    "id": "DIB-R05",
    "archivo": "./private/dibujos/dib-r05.jpg",
    "ref_interna": "4b3bc714"
  },
  {
    "id": "DIB-R06",
    "archivo": "./private/dibujos/dib-r06.jpg",
    "ref_interna": "578f8ace"
  },
  {
    "id": "DIB-R07",
    "archivo": "./private/dibujos/dib-r07.jpg",
    "ref_interna": "65b3f2fd"
  },
  {
    "id": "DIB-R08",
    "archivo": "./private/dibujos/dib-r08.jpg",
    "ref_interna": "80840917"
  },
  {
    "id": "DIB-R09",
    "archivo": "./private/dibujos/dib-r09.jpg",
    "ref_interna": "847d6d5a"
  },
  {
    "id": "DIB-R10",
    "archivo": "./private/dibujos/dib-r10.jpg",
    "ref_interna": "895b69ba"
  },
  {
    "id": "DIB-R11",
    "archivo": "./private/dibujos/dib-r11.jpg",
    "ref_interna": "92064958"
  },
  {
    "id": "DIB-R12",
    "archivo": "./private/dibujos/dib-r12.jpg",
    "ref_interna": "965226c5"
  },
  {
    "id": "DIB-R13",
    "archivo": "./private/dibujos/dib-r13.jpg",
    "ref_interna": "ad09cde5"
  },
  {
    "id": "DIB-R14",
    "archivo": "./private/dibujos/dib-r14.jpg",
    "ref_interna": "b1b4dee1"
  },
  {
    "id": "DIB-R15",
    "archivo": "./private/dibujos/dib-r15.jpg",
    "ref_interna": "b97d6186"
  },
  {
    "id": "DIB-R16",
    "archivo": "./private/dibujos/dib-r16.jpg",
    "ref_interna": "c2398660"
  },
  {
    "id": "DIB-R17",
    "archivo": "./private/dibujos/dib-r17.jpg",
    "ref_interna": "c7091a48"
  },
  {
    "id": "DIB-R18",
    "archivo": "./private/dibujos/dib-r18.jpg",
    "ref_interna": "c86e5ff3"
  },
  {
    "id": "DIB-R19",
    "archivo": "./private/dibujos/dib-r19.jpg",
    "ref_interna": "caad86fc"
  },
  {
    "id": "DIB-R20",
    "archivo": "./private/dibujos/dib-r20.jpg",
    "ref_interna": "caba1f81"
  },
  {
    "id": "DIB-R21",
    "archivo": "./private/dibujos/dib-r21.jpg",
    "ref_interna": "cd9dc4b2"
  },
  {
    "id": "DIB-R22",
    "archivo": "./private/dibujos/dib-r22.jpg",
    "ref_interna": "d1f12361"
  },
  {
    "id": "DIB-R23",
    "archivo": "./private/dibujos/dib-r23.jpg",
    "ref_interna": "e14b0b72"
  },
  {
    "id": "DIB-R24",
    "archivo": "./private/dibujos/dib-r24.jpg",
    "ref_interna": "e96a0d96"
  },
  {
    "id": "DIB-R25",
    "archivo": "./private/dibujos/dib-r25.jpg",
    "ref_interna": "eb2ebd2d"
  }
];

// Credenciales de los 3 jurados autorizados (puedes editarlas aquí antes de desplegar)
const AUTHORIZED_JURORS = [
  { user: 'jurado1', pass: 'CoAfina2026-J1', label: 'Jurado 1 (Educación)' },
  { user: 'jurado2', pass: 'CoAfina2026-J2', label: 'Jurado 2 (Arte Comunitario)' },
  { user: 'jurado3', pass: 'CoAfina2026-J3', label: 'Jurado 3 (Creative Commons Venezuela)' }
];

const SYNTHETIC_DRAWINGS = [
  { id: 'DIB-S01', title: 'Mi escuela solar', bg: '#fef3c7', accent: '#f59e0b', shape: 'sun', c1: 5, c2: 5, c3: 4, note: 'Uso expresivo del color y mensaje sobre energía limpia.' },
  { id: 'DIB-S02', title: 'El Ávila y los libros', bg: '#dcfce7', accent: '#10b981', shape: 'mountain', c1: 5, c2: 4, c3: 5, note: 'Excelente integración del paisaje local con la lectura.' },
  { id: 'DIB-S03', title: 'Barco de papel en La Guaira', bg: '#dbeafe', accent: '#3b82f6', shape: 'wave', c1: 4, c2: 5, c3: 4, note: 'Representación clara de la comunidad costera.' },
  { id: 'DIB-S04', title: 'Árbol del conocimiento', bg: '#fce7f3', accent: '#ec4899', shape: 'tree', c1: 4, c2: 4, c3: 4, note: 'Buen simbolismo educativo.' },
  { id: 'DIB-S05', title: 'Cohete de colores', bg: '#ede9fe', accent: '#8b5cf6', shape: 'star', c1: 5, c2: 3, c3: 4, note: 'Muy creativo en trazos y formas.' },
  { id: 'DIB-S06', title: 'Biblioteca compartida', bg: '#ffedd5', accent: '#f97316', shape: 'house', c1: 4, c2: 5, c3: 4, note: 'Destaca el valor de compartir materiales.' },
  { id: 'DIB-S07', title: 'Mariposa de papel', bg: '#ccfbf1', accent: '#14b8a6', shape: 'sun', c1: 4, c2: 4, c3: 3, note: 'Trazos limpios y alegres.' },
  { id: 'DIB-S08', title: 'Puente entre montañas', bg: '#e0e7ff', accent: '#6366f1', shape: 'mountain', c1: 4, c2: 4, c3: 4, note: 'Buen detalle geométrico.' },
  { id: 'DIB-S09', title: 'Olas y cuadernos', bg: '#f1f5f9', accent: '#0284c7', shape: 'wave', c1: 3, c2: 4, c3: 4, note: 'Refleja entusiasmo por el kit.' },
  { id: 'DIB-S10', title: 'Jardín de letras', bg: '#fef9c3', accent: '#ca8a04', shape: 'tree', c1: 4, c2: 4, c3: 3, note: 'Composición equilibrada.' },
  { id: 'DIB-S11', title: 'Estrellas de la tarde', bg: '#fae8ff', accent: '#c026d3', shape: 'star', c1: 3, c2: 3, c3: 4, note: 'Buen uso de contraste.' },
  { id: 'DIB-S12', title: 'Casa de pinturas', bg: '#fee2e2', accent: '#ef4444', shape: 'house', c1: 3, c2: 3, c3: 3, note: 'Ejemplo base para recalibración de rúbrica.' }
];

let OPERATIONS_HUB = FALLBACK_DATA.centro_operaciones;
let SITES_DATA = FALLBACK_DATA.sedes_entrega;
let KIT_CONTENIDO = FALLBACK_DATA.kit_contenido;
let LINEA_TIEMPO = FALLBACK_DATA.linea_tiempo;
let OPERACION_NOVA = FALLBACK_DATA.operacion_nova;
let PRIVACIDAD_QR = FALLBACK_DATA.privacidad_qr;
let FINANZAS_DATA = FALLBACK_DATA.finanzas;
let FOTO_KIT = FALLBACK_DATA.foto_kit || './assets/kit_real.jpg';

let state = {
  activeTab: 'public',
  regionFilter: 'Todas',
  selectedDrawingId: 'DIB-S01',
  auditLog: [
    { ts: '2026-11-22 15:40', jury: 'Jurado-A (Educación)', id: 'DIB-S01', score: 14, hash: 'a9f3c2' },
    { ts: '2026-11-22 15:45', jury: 'Jurado-B (Arte Comunitario)', id: 'DIB-S02', score: 14, hash: 'b71e04' },
    { ts: '2026-11-22 15:52', jury: 'Jurado-C (CC Venezuela)', id: 'DIB-S03', score: 13, hash: 'c42d91' }
  ],
  realAuthUser: null,
  realFilter: 'todos',
  selectedRealId: REAL_DRAWINGS_MANIFEST[0] ? REAL_DRAWINGS_MANIFEST[0].id : 'DIB-R01',
  realScores: {},
  realAuditLog: []
};

let mapInstance = null;
let mapLayerGroup = null;
let siteMarkers = {};
let chartInstance = null;
let financeChartInstance = null;

// ==================== HELPERS ====================
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.add('hidden'), 3200);
}

function simpleHash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = ((h << 5) - h) + str.charCodeAt(i) | 0;
  return Math.abs(h).toString(16).slice(0, 6).padStart(6, '0');
}

function getFilteredSites() {
  if (state.regionFilter === 'Todas') return SITES_DATA;
  return SITES_DATA.filter(s => s.region === state.regionFilter);
}

function downloadFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function formatNumberES(num) {
  return num.toLocaleString('es-VE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function drawingSVG(d) {
  const shapes = {
    sun: `<circle cx="50" cy="42" r="16" fill="${d.accent}"/><path d="M20 75 Q50 58 80 75" stroke="#1e293b" stroke-width="3" fill="none"/>`,
    mountain: `<polygon points="15,78 45,28 75,78" fill="${d.accent}" opacity="0.85"/><polygon points="45,78 68,40 90,78" fill="#0f172a" opacity="0.25"/>`,
    wave: `<path d="M10 62 Q30 45 50 62 T90 62" stroke="${d.accent}" stroke-width="5" fill="none"/><polygon points="42,48 58,48 50,30" fill="#0f172a" opacity="0.7"/>`,
    tree: `<rect x="46" y="55" width="8" height="24" fill="#78350f"/><circle cx="50" cy="40" r="18" fill="${d.accent}"/>`,
    star: `<polygon points="50,18 58,38 80,38 62,52 68,72 50,60 32,72 38,52 20,38 42,38" fill="${d.accent}"/>`,
    house: `<rect x="28" y="45" width="44" height="32" fill="${d.accent}" opacity="0.85"/><polygon points="22,45 50,20 78,45" fill="#1e293b"/>`
  };
  return `<svg viewBox="0 0 100 90" class="w-full h-20 rounded-lg border border-slate-200" style="background:${d.bg}">${shapes[d.shape] || shapes.sun}</svg>`;
}

function focusMapOnSite(siteId) {
  const marker = siteMarkers[siteId];
  if (marker && mapInstance) {
    mapInstance.setView(marker.getLatLng(), 14, { animate: true });
    marker.openPopup();
    document.getElementById('safeMap').scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

// ==================== STORAGE FOR REAL JURY ====================
function storageKeyForUser(username) {
  return 'coafina2026_real_jury_' + username;
}

function loadRealJuryStorage(username) {
  state.realScores = {};
  state.realAuditLog = [];
  try {
    const raw = localStorage.getItem(storageKeyForUser(username));
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed.scores) state.realScores = parsed.scores;
      if (parsed.auditLog) state.realAuditLog = parsed.auditLog;
    }
  } catch (e) {}
}

function saveRealJuryStorage() {
  if (!state.realAuthUser) return;
  try {
    localStorage.setItem(storageKeyForUser(state.realAuthUser.user), JSON.stringify({
      scores: state.realScores,
      auditLog: state.realAuditLog
    }));
  } catch (e) {}
}

// ==================== RENDER PUBLIC ====================
function renderInformExtras() {
  const kitPhotoEl = document.getElementById('kitPhotoImg');
  if (kitPhotoEl && FOTO_KIT) kitPhotoEl.src = FOTO_KIT;

  const kitEl = document.getElementById('kitContentsGrid');
  if (kitEl) {
    kitEl.innerHTML = KIT_CONTENIDO.map(k => `
      <div class="p-3 rounded-xl border border-slate-200 bg-slate-50">
        <span class="text-xl font-extrabold text-teal-700">${k.cantidad}</span>
        <p class="text-xs font-bold text-slate-900 mt-0.5">${k.item}</p>
        <p class="text-[11px] text-slate-500">${k.detalle}</p>
      </div>
    `).join('');
  }

  const tlEl = document.getElementById('timelineList');
  if (tlEl) {
    tlEl.innerHTML = LINEA_TIEMPO.map(t => {
      const isNext = t.estado === 'proximo';
      return `
        <li class="ml-5">
          <span class="absolute -left-2.5 mt-1 w-4 h-4 rounded-full border-2 border-white ${isNext ? 'bg-amber-500' : 'bg-teal-600'}"></span>
          <span class="text-[11px] font-bold uppercase tracking-wide ${isNext ? 'text-amber-700' : 'text-teal-700'}">${t.fecha}</span>
          <h3 class="text-xs sm:text-sm font-bold text-slate-900">${t.titulo}</h3>
          <p class="text-xs text-slate-600 mt-0.5">${t.detalle}</p>
        </li>
      `;
    }).join('');
  }

  const novaEl = document.getElementById('novaStepsGrid');
  if (novaEl) {
    novaEl.innerHTML = OPERACION_NOVA.pasos.map(p => `
      <div class="p-3 rounded-xl border border-slate-200 bg-slate-50">
        <span class="text-[11px] font-extrabold text-indigo-600">${p.num}</span>
        <p class="text-xs font-bold text-slate-900">${p.titulo}</p>
        <p class="text-[11px] text-slate-600 mt-0.5">${p.detalle}</p>
      </div>
    `).join('');
  }

  const qrEl = document.getElementById('qrPrivacyList');
  if (qrEl) {
    qrEl.innerHTML = PRIVACIDAD_QR.map(item => `<li>${item}</li>`).join('');
  }
}

function renderFinances() {
  if (!FINANZAS_DATA) return;

  const barEl = document.getElementById('financeStackedBar');
  const legendEl = document.getElementById('financeLegend');
  if (barEl && legendEl) {
    barEl.innerHTML = FINANZAS_DATA.distribucion_porcentual.map(d => `
      <div style="width:${d.porcentaje}%;background:${d.color}" class="h-full flex items-center justify-center px-1 truncate" title="${d.concepto}: ${d.porcentaje}% (US$ ${formatNumberES(d.monto)})">
        ${d.porcentaje >= 5 ? d.porcentaje.toFixed(1).replace('.', ',') + '%' : ''}
      </div>
    `).join('');

    legendEl.innerHTML = FINANZAS_DATA.distribucion_porcentual.map(d => `
      <div class="flex items-center gap-1.5">
        <span class="w-3 h-3 rounded-sm inline-block shrink-0" style="background:${d.color}"></span>
        <span><strong>${d.porcentaje.toFixed(1).replace('.', ',')}%</strong> ${d.concepto} (${formatNumberES(d.monto)})</span>
      </div>
    `).join('');
  }

  const tbody = document.getElementById('financeTableBody');
  if (tbody) {
    const totalCompras = FINANZAS_DATA.total_compras_usdt || 2348.25;
    tbody.innerHTML = FINANZAS_DATA.compras_verificadas.map(item => `
      <tr class="hover:bg-slate-50">
        <td class="px-4 py-2.5 font-medium text-slate-800">${item.concepto}</td>
        <td class="px-4 py-2.5 text-right font-semibold text-slate-900">${formatNumberES(item.usdt)}</td>
        <td class="px-4 py-2.5 text-right text-slate-600">${((item.usdt / totalCompras) * 100).toFixed(1).replace('.', ',')}%</td>
      </tr>
    `).join('');
  }

  const noteEl = document.getElementById('financeNote');
  if (noteEl) noteEl.textContent = FINANZAS_DATA.nota || '';

  const ctx = document.getElementById('financeChart');
  if (ctx) {
    if (financeChartInstance) financeChartInstance.destroy();
    financeChartInstance = new Chart(ctx.getContext('2d'), {
      type: 'doughnut',
      data: {
        labels: FINANZAS_DATA.distribucion_porcentual.map(d => `${d.concepto} (${d.porcentaje}%)`),
        datasets: [{
          data: FINANZAS_DATA.distribucion_porcentual.map(d => d.porcentaje),
          backgroundColor: FINANZAS_DATA.distribucion_porcentual.map(d => d.color),
          borderWidth: 2,
          borderColor: '#ffffff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '62%',
        plugins: {
          legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 10 } } }
        }
      }
    });
  }
}

function renderPublic() {
  const sites = getFilteredSites();
  const entregados = sites.reduce((s, x) => s + x.entregados, 0);
  const pctOfTotal = ((entregados / 600) * 100).toFixed(1);

  document.getElementById('kpiArmados').textContent = '600';
  document.getElementById('kpiEntregados').textContent = entregados;
  document.getElementById('kpiPorcentaje').textContent = state.regionFilter === 'Todas'
    ? '100.0% completado en 5 sedes'
    : `${pctOfTotal}% del total (${sites.length} sede${sites.length > 1 ? 's' : ''})`;
  document.getElementById('kpiSaldo').textContent = '0';
  document.getElementById('kpiDibujos').textContent = '60+';

  const tbody = document.getElementById('tableBody');
  tbody.innerHTML = sites.map(s => `
    <tr data-site="${s.id}" class="site-row hover:bg-teal-50/50 cursor-pointer transition">
      <td class="px-4 py-3 font-semibold text-slate-900">
        ${s.sede}
        <div class="text-[11px] font-normal text-slate-500">${s.tipo} · ${s.parroquia}</div>
      </td>
      <td class="px-4 py-3 text-slate-700 font-medium">${s.region}</td>
      <td class="px-4 py-3 text-xs font-semibold text-slate-700 whitespace-nowrap">${s.fecha_entrega || ''}</td>
      <td class="px-4 py-3 text-xs text-slate-600 max-w-xs">${s.direccion}</td>
      <td class="px-4 py-3 text-right font-bold text-teal-700">${s.entregados}</td>
      <td class="px-4 py-3 text-right font-medium text-slate-700">${((s.entregados / 600) * 100).toFixed(1)}%</td>
      <td class="px-4 py-3"><span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[11px] font-semibold">${s.permisos}</span></td>
    </tr>
  `).join('');

  document.querySelectorAll('.site-row').forEach(row => {
    row.addEventListener('click', () => focusMapOnSite(row.dataset.site));
  });

  document.getElementById('tableFoot').innerHTML = `
    <tr>
      <td class="px-4 py-3" colspan="4">Total Entregado (${state.regionFilter}) — Armado 100% en Fac. Ciencias UCV</td>
      <td class="px-4 py-3 text-right text-teal-700">${entregados}</td>
      <td class="px-4 py-3 text-right">${pctOfTotal}%</td>
      <td class="px-4 py-3 text-xs text-emerald-700">Saldo: 0</td>
    </tr>
  `;

  const ctx = document.getElementById('reconciliationChart').getContext('2d');
  if (chartInstance) chartInstance.destroy();
  chartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: sites.map(s => s.sede.replace('Refugio ', '').replace('Colegio ', '')),
      datasets: [{
        label: 'Kits entregados',
        data: sites.map(s => s.entregados),
        backgroundColor: sites.map(s => s.region === 'Caracas' ? '#4f46e5' : '#0d9488'),
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: { grid: { display: false }, ticks: { font: { size: 10 } } },
        y: { beginAtZero: true }
      },
      plugins: { legend: { display: false } }
    }
  });

  if (!mapInstance) {
    mapInstance = L.map('safeMap').setView([10.55, -66.91], 11);
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}', {
      attribution: 'Tiles &copy; Esri'
    }).addTo(mapInstance);
    mapLayerGroup = L.layerGroup().addTo(mapInstance);
  }
  mapLayerGroup.clearLayers();
  siteMarkers = {};
  const bounds = [];

  const hubMarker = L.circleMarker([OPERATIONS_HUB.lat, OPERATIONS_HUB.lng], {
    radius: 10,
    color: '#312e81',
    weight: 3,
    fillColor: '#6366f1',
    fillOpacity: 0.9
  }).bindPopup(`
    <div style="min-width:210px">
      <span style="display:inline-block;padding:2px 6px;border-radius:4px;background:#e0e7ff;color:#3730a3;font-size:10px;font-weight:700;margin-bottom:4px">CENTRO DE OPERACIONES</span><br/>
      <strong>${OPERATIONS_HUB.nombre}</strong><br/>
      <span style="font-size:11px;color:#475569">${OPERATIONS_HUB.direccion}</span><br/>
      <hr style="margin:6px 0;border-color:#e2e8f0"/>
      <span style="font-size:12px"><strong>Armados:</strong> 600 kits (100%)</span><br/>
      <span style="font-size:11px;color:#334155">${OPERATIONS_HUB.rol}</span>
    </div>
  `);
  hubMarker.addTo(mapLayerGroup);
  siteMarkers[OPERATIONS_HUB.id] = hubMarker;
  bounds.push([OPERATIONS_HUB.lat, OPERATIONS_HUB.lng]);

  sites.forEach(s => {
    const marker = L.circleMarker([s.lat, s.lng], {
      radius: Math.max(8, Math.min(16, Math.round(s.entregados / 14))),
      color: '#0f766e',
      weight: 2.5,
      fillColor: '#14b8a6',
      fillOpacity: 0.85
    }).bindPopup(`
      <div style="min-width:210px">
        <span style="display:inline-block;padding:2px 6px;border-radius:4px;background:#ccfbf1;color:#115e59;font-size:10px;font-weight:700;margin-bottom:4px">${s.tipo.toUpperCase()} · ${s.region.toUpperCase()}</span><br/>
        <strong>${s.sede}</strong><br/>
        <span style="font-size:11px;font-weight:600;color:#0f766e">Entrega: ${s.fecha_entrega || ''}</span><br/>
        <span style="font-size:11px;color:#475569">${s.direccion}</span><br/>
        <hr style="margin:6px 0;border-color:#e2e8f0"/>
        <span style="font-size:12px"><strong>Entregados:</strong> ${s.entregados} kits (${((s.entregados / 600) * 100).toFixed(1)}%)</span><br/>
        <span style="font-size:11px;color:#047857">Armados en Fac. Ciencias UCV · Permisos: ${s.permisos}</span>
      </div>
    `);
    marker.addTo(mapLayerGroup);
    siteMarkers[s.id] = marker;
    bounds.push([s.lat, s.lng]);
  });

  if (bounds.length > 0) {
    mapInstance.fitBounds(bounds, { padding: [35, 35], maxZoom: 12 });
  }
}

// ==================== RENDER SYNTHETIC JURY ====================
function renderJury() {
  const grid = document.getElementById('drawingsGrid');
  grid.innerHTML = SYNTHETIC_DRAWINGS.map(d => {
    const total = d.c1 + d.c2 + d.c3;
    const active = d.id === state.selectedDrawingId;
    return `
      <button type="button" data-draw="${d.id}" class="draw-card text-left p-2.5 rounded-xl border transition ${active ? 'border-indigo-600 ring-2 ring-indigo-200 bg-indigo-50/40' : 'border-slate-200 hover:border-slate-300 bg-white'}">
        ${drawingSVG(d)}
        <div class="mt-2 flex items-center justify-between gap-1">
          <span class="text-xs font-bold text-slate-900">${d.id}</span>
          <span class="text-[11px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-800">${total}/15</span>
        </div>
        <p class="text-[11px] text-slate-600 truncate">${d.title}</p>
      </button>
    `;
  }).join('');

  document.querySelectorAll('.draw-card').forEach(btn => {
    btn.addEventListener('click', () => {
      state.selectedDrawingId = btn.dataset.draw;
      loadSelectedDrawingToForm();
      renderJury();
    });
  });

  const sorted = [...SYNTHETIC_DRAWINGS].sort((a, b) => (b.c1 + b.c2 + b.c3) - (a.c1 + a.c2 + a.c3));
  document.getElementById('top10List').innerHTML = sorted.map((d, idx) => {
    const total = d.c1 + d.c2 + d.c3;
    const isSelected = idx < 10;
    return `
      <div class="flex items-center justify-between p-2.5 rounded-xl border ${isSelected ? 'bg-emerald-50/60 border-emerald-200' : 'bg-slate-50 border-slate-200 opacity-65'}">
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 ${isSelected ? 'bg-emerald-600 text-white' : 'bg-slate-300 text-slate-700'}">${idx + 1}</span>
          <div class="min-w-0">
            <p class="text-xs font-bold text-slate-900 truncate">${d.id} · ${d.title}</p>
            <p class="text-[11px] text-slate-500 truncate">${d.note}</p>
          </div>
        </div>
        <div class="text-right shrink-0 ml-2">
          <span class="text-xs font-extrabold text-slate-900">${total}/15</span>
          <p class="text-[10px] font-semibold ${isSelected ? 'text-emerald-700' : 'text-slate-500'}">${isSelected ? 'Kit Ampliado' : 'En espera'}</p>
        </div>
      </div>
    `;
  }).join('');

  document.getElementById('auditLog').innerHTML = state.auditLog.map(item => `
    <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
      <div>
        <p class="font-semibold text-slate-800">${item.id} → ${item.score}/15 pts <span class="font-normal text-slate-500">por ${item.jury}</span></p>
        <p class="text-[10px] text-slate-500">${item.ts}</p>
      </div>
      <code class="text-[10px] px-1.5 py-0.5 rounded bg-slate-200 text-slate-700 font-mono">#${item.hash}</code>
    </div>
  `).join('');
}

function loadSelectedDrawingToForm() {
  const d = SYNTHETIC_DRAWINGS.find(x => x.id === state.selectedDrawingId);
  if (!d) return;
  document.getElementById('evalTitle').textContent = `${d.id} — ${d.title}`;
  document.getElementById('rangeC1').value = d.c1;
  document.getElementById('rangeC2').value = d.c2;
  document.getElementById('rangeC3').value = d.c3;
  document.getElementById('evalNote').value = d.note;
  updateLiveScoreBadge();
}

function updateLiveScoreBadge() {
  const c1 = Number(document.getElementById('rangeC1').value);
  const c2 = Number(document.getElementById('rangeC2').value);
  const c3 = Number(document.getElementById('rangeC3').value);
  document.getElementById('valC1').textContent = c1;
  document.getElementById('valC2').textContent = c2;
  document.getElementById('valC3').textContent = c3;
  document.getElementById('evalTotalBadge').textContent = `${c1 + c2 + c3} / 15 pts`;
}

// ==================== RENDER REAL JURY (AUTHENTICATED) ====================
function renderRealJury() {
  const loginBox = document.getElementById('realJuryLoginBox');
  const workspace = document.getElementById('realJuryWorkspace');

  if (!state.realAuthUser) {
    loginBox.classList.remove('hidden');
    workspace.classList.add('hidden');
    return;
  }

  loginBox.classList.add('hidden');
  workspace.classList.remove('hidden');
  document.getElementById('realJuryUserBadge').textContent = state.realAuthUser.label;

  const evaluatedCount = Object.keys(state.realScores).length;
  document.getElementById('realProgressBadge').textContent = `${evaluatedCount} / ${REAL_DRAWINGS_MANIFEST.length} evaluados`;

  const filtered = REAL_DRAWINGS_MANIFEST.filter(d => {
    const hasScore = Boolean(state.realScores[d.id]);
    if (state.realFilter === 'evaluados') return hasScore;
    if (state.realFilter === 'pendientes') return !hasScore;
    return true;
  });

  const grid = document.getElementById('realDrawingsGrid');
  if (filtered.length === 0) {
    grid.innerHTML = `<p class="col-span-full text-xs text-slate-500 text-center py-6">No hay dibujos en este filtro.</p>`;
  } else {
    grid.innerHTML = filtered.map(d => {
      const sc = state.realScores[d.id];
      const active = d.id === state.selectedRealId;
      return `
        <button type="button" data-rdraw="${d.id}" class="real-draw-card text-left p-1.5 rounded-xl border transition ${active ? 'border-rose-600 ring-2 ring-rose-200 bg-rose-50/50' : 'border-slate-200 hover:border-slate-300 bg-white'}">
          <div class="w-full h-16 rounded-lg overflow-hidden bg-slate-100">
            <img src="${d.archivo}" alt="${d.id}" class="w-full h-full object-cover" loading="lazy" />
          </div>
          <div class="mt-1.5 flex items-center justify-between gap-1">
            <span class="text-[11px] font-bold text-slate-900">${d.id}</span>
            <span class="text-[10px] font-bold px-1.5 py-0.5 rounded ${sc ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500'}">${sc ? sc.total + '/15' : 'Pend.'}</span>
          </div>
        </button>
      `;
    }).join('');
  }

  document.querySelectorAll('.real-draw-card').forEach(btn => {
    btn.addEventListener('click', () => {
      state.selectedRealId = btn.dataset.rdraw;
      loadSelectedRealToForm();
      renderRealJury();
    });
  });

  // Top 10 of evaluated real drawings
  const evaluatedItems = REAL_DRAWINGS_MANIFEST
    .filter(d => Boolean(state.realScores[d.id]))
    .map(d => ({ ...d, ...state.realScores[d.id] }))
    .sort((a, b) => b.total - a.total);

  const top10El = document.getElementById('realTop10List');
  if (evaluatedItems.length === 0) {
    top10El.innerHTML = `<p class="text-xs text-slate-500 bg-slate-50 border border-slate-200 rounded-xl p-4 text-center">Aún no has guardado evaluaciones. Evalúa los dibujos para conformar tu selección de 10 kits ampliados.</p>`;
  } else {
    top10El.innerHTML = evaluatedItems.map((d, idx) => {
      const isSelected = idx < 10;
      return `
        <div class="flex items-center justify-between p-2 rounded-xl border ${isSelected ? 'bg-emerald-50/60 border-emerald-200' : 'bg-slate-50 border-slate-200 opacity-65'}">
          <div class="flex items-center gap-2.5 min-w-0">
            <img src="${d.archivo}" alt="${d.id}" class="w-9 h-9 rounded-lg object-cover border border-slate-200 shrink-0" />
            <div class="min-w-0">
              <p class="text-xs font-bold text-slate-900 truncate">${d.id} <span class="text-[10px] font-normal text-slate-500">(${d.c1}·${d.c2}·${d.c3})</span></p>
              <p class="text-[11px] text-slate-500 truncate">${d.note || 'Sin observación'}</p>
            </div>
          </div>
          <div class="text-right shrink-0 ml-2">
            <span class="text-xs font-extrabold text-slate-900">${d.total}/15</span>
            <p class="text-[10px] font-semibold ${isSelected ? 'text-emerald-700' : 'text-slate-500'}">${isSelected ? 'Seleccionado' : 'En espera'}</p>
          </div>
        </div>
      `;
    }).join('');
  }

  const logEl = document.getElementById('realAuditLog');
  if (state.realAuditLog.length === 0) {
    logEl.innerHTML = `<p class="text-slate-500 text-center py-3">Sin registros todavía en esta sesión.</p>`;
  } else {
    logEl.innerHTML = state.realAuditLog.map(item => `
      <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
        <div>
          <p class="font-semibold text-slate-800">${item.id} → ${item.score}/15 pts <span class="font-normal text-slate-500">por ${item.jury}</span></p>
          <p class="text-[10px] text-slate-500">${item.ts}</p>
        </div>
        <code class="text-[10px] px-1.5 py-0.5 rounded bg-slate-200 text-slate-700 font-mono">#${item.hash}</code>
      </div>
    `).join('');
  }
}

function loadSelectedRealToForm() {
  const d = REAL_DRAWINGS_MANIFEST.find(x => x.id === state.selectedRealId);
  if (!d) return;
  const sc = state.realScores[d.id];
  document.getElementById('realEvalTitle').textContent = `${d.id} (Ref. anónima #${d.ref_interna})`;
  document.getElementById('realPreviewImg').src = d.archivo;
  document.getElementById('realRangeC1').value = sc ? sc.c1 : 3;
  document.getElementById('realRangeC2').value = sc ? sc.c2 : 3;
  document.getElementById('realRangeC3').value = sc ? sc.c3 : 3;
  document.getElementById('realEvalNote').value = sc ? sc.note : '';
  updateRealLiveScoreBadge();
}

function updateRealLiveScoreBadge() {
  const c1 = Number(document.getElementById('realRangeC1').value);
  const c2 = Number(document.getElementById('realRangeC2').value);
  const c3 = Number(document.getElementById('realRangeC3').value);
  document.getElementById('realValC1').textContent = c1;
  document.getElementById('realValC2').textContent = c2;
  document.getElementById('realValC3').textContent = c3;
  document.getElementById('realEvalTotalBadge').textContent = `${c1 + c2 + c3} / 15 pts`;
}

// ==================== TAB SWITCHING ====================
function switchTab(tab) {
  state.activeTab = tab;
  document.getElementById('viewPublic').classList.toggle('hidden', tab !== 'public');
  document.getElementById('viewJury').classList.toggle('hidden', tab !== 'jury');
  document.getElementById('viewRealJury').classList.toggle('hidden', tab !== 'real');

  document.getElementById('btnTabPublic').className = tab === 'public'
    ? 'px-3 py-1.5 rounded-lg text-xs font-semibold transition bg-teal-500 text-slate-950 shadow'
    : 'px-3 py-1.5 rounded-lg text-xs font-semibold transition text-slate-300 hover:text-white';
  document.getElementById('btnTabJury').className = tab === 'jury'
    ? 'px-3 py-1.5 rounded-lg text-xs font-semibold transition bg-amber-400 text-slate-950 shadow'
    : 'px-3 py-1.5 rounded-lg text-xs font-semibold transition text-slate-300 hover:text-white';
  document.getElementById('btnTabRealJury').className = tab === 'real'
    ? 'px-3 py-1.5 rounded-lg text-xs font-semibold transition bg-rose-500 text-white shadow flex items-center gap-1'
    : 'px-3 py-1.5 rounded-lg text-xs font-semibold transition text-rose-300 hover:text-white flex items-center gap-1';

  const banner = document.getElementById('privacyBanner');
  const text = document.getElementById('privacyText');
  if (tab === 'public') {
    banner.className = 'bg-teal-50 border-b border-teal-200 px-4 py-2 text-xs text-teal-900';
    text.innerHTML = '<span class="inline-block w-2 h-2 rounded-full bg-teal-600 mr-1.5"></span><strong>Límite de Privacidad · Entorno Público:</strong> Solo muestra cifras conciliadas, distribución de fondos, sedes verificadas y composición del kit. Nombres, rostros, domicilios y dibujos reales quedan fuera del panel público.';
    setTimeout(() => { if (mapInstance) mapInstance.invalidateSize(); }, 100);
  } else if (tab === 'jury') {
    banner.className = 'bg-amber-50 border-b border-amber-200 px-4 py-2 text-xs text-amber-950';
    text.innerHTML = '<span class="inline-block w-2 h-2 rounded-full bg-amber-600 mr-1.5"></span><strong>Entorno de Demostración · Prototipo de Jurado:</strong> Visible al público con 12 dibujos sintéticos anónimos para probar la rúbrica y la bitácora sin exponer material real.';
    renderJury();
  } else {
    banner.className = 'bg-rose-50 border-b border-rose-200 px-4 py-2 text-xs text-rose-950';
    text.innerHTML = '<span class="inline-block w-2 h-2 rounded-full bg-rose-600 mr-1.5"></span><strong>Zona Privada · Evaluación de Dibujos Reales:</strong> Acceso protegido con usuario y clave exclusivo para los 3 jurados autorizados (25 dibujos reales anónimos).';
    renderRealJury();
    if (state.realAuthUser) loadSelectedRealToForm();
  }
}

// ==================== EVENT LISTENERS ====================
document.getElementById('btnTabPublic').addEventListener('click', () => switchTab('public'));
document.getElementById('btnTabJury').addEventListener('click', () => switchTab('jury'));
document.getElementById('btnTabRealJury').addEventListener('click', () => switchTab('real'));
document.getElementById('btnGoRealJury').addEventListener('click', () => switchTab('real'));
document.getElementById('btnFocusUCV').addEventListener('click', () => focusMapOnSite(OPERATIONS_HUB.id));

document.querySelectorAll('.region-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    state.regionFilter = btn.dataset.region;
    document.querySelectorAll('.region-btn').forEach(b => {
      b.className = b === btn
        ? 'region-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-white'
        : 'region-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200';
    });
    renderPublic();
  });
});

// Synthetic jury listeners
['rangeC1', 'rangeC2', 'rangeC3'].forEach(id => {
  document.getElementById(id).addEventListener('input', updateLiveScoreBadge);
});

document.getElementById('btnSaveVote').addEventListener('click', () => {
  const d = SYNTHETIC_DRAWINGS.find(x => x.id === state.selectedDrawingId);
  if (!d) return;
  d.c1 = Number(document.getElementById('rangeC1').value);
  d.c2 = Number(document.getElementById('rangeC2').value);
  d.c3 = Number(document.getElementById('rangeC3').value);
  const note = document.getElementById('evalNote').value.trim();
  if (note) d.note = note;

  const jury = document.getElementById('juryMemberSelect').value;
  const now = new Date().toISOString().slice(0, 16).replace('T', ' ');
  const total = d.c1 + d.c2 + d.c3;
  const hash = simpleHash(`${now}-${jury}-${d.id}-${total}`);

  state.auditLog.unshift({ ts: now, jury, id: d.id, score: total, hash });
  renderJury();
  showToast(`Evaluación demo guardada para ${d.id} (${total}/15 pts · #${hash})`);
});

// Real jury login & workspace listeners
document.getElementById('btnTogglePass').addEventListener('click', () => {
  const input = document.getElementById('loginPass');
  const btn = document.getElementById('btnTogglePass');
  if (input.type === 'password') {
    input.type = 'text';
    btn.textContent = 'Ocultar';
  } else {
    input.type = 'password';
    btn.textContent = 'Ver';
  }
});

document.getElementById('realJuryLoginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const user = document.getElementById('loginUser').value.trim().toLowerCase();
  const pass = document.getElementById('loginPass').value.trim();
  const match = AUTHORIZED_JURORS.find(j => j.user === user && j.pass === pass);
  const errEl = document.getElementById('loginError');

  if (!match) {
    errEl.classList.remove('hidden');
    return;
  }

  errEl.classList.add('hidden');
  state.realAuthUser = match;
  document.getElementById('loginPass').value = '';
  loadRealJuryStorage(match.user);
  renderRealJury();
  loadSelectedRealToForm();
  showToast(`Bienvenido, ${match.label}.`);
});

document.getElementById('btnLogoutRealJury').addEventListener('click', () => {
  state.realAuthUser = null;
  renderRealJury();
  showToast('Sesión de jurado cerrada.');
});

document.querySelectorAll('.real-filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    state.realFilter = btn.dataset.rfilter;
    document.querySelectorAll('.real-filter-btn').forEach(b => {
      b.className = b === btn
        ? 'real-filter-btn px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-900 text-white'
        : 'real-filter-btn px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200';
    });
    renderRealJury();
  });
});

['realRangeC1', 'realRangeC2', 'realRangeC3'].forEach(id => {
  document.getElementById(id).addEventListener('input', updateRealLiveScoreBadge);
});

document.getElementById('btnSaveRealVote').addEventListener('click', () => {
  if (!state.realAuthUser) return;
  const d = REAL_DRAWINGS_MANIFEST.find(x => x.id === state.selectedRealId);
  if (!d) return;

  const c1 = Number(document.getElementById('realRangeC1').value);
  const c2 = Number(document.getElementById('realRangeC2').value);
  const c3 = Number(document.getElementById('realRangeC3').value);
  const total = c1 + c2 + c3;
  const note = document.getElementById('realEvalNote').value.trim();
  const now = new Date().toISOString().slice(0, 16).replace('T', ' ');
  const hash = simpleHash(`${now}-${state.realAuthUser.user}-${d.id}-${total}`);

  state.realScores[d.id] = { c1, c2, c3, total, note, ts: now, hash };
  state.realAuditLog.unshift({ ts: now, jury: state.realAuthUser.label, id: d.id, score: total, hash });
  saveRealJuryStorage();
  renderRealJury();
  showToast(`Evaluación guardada para ${d.id} (${total}/15 pts · #${hash})`);
});

document.getElementById('btnPrevReal').addEventListener('click', () => {
  const idx = REAL_DRAWINGS_MANIFEST.findIndex(x => x.id === state.selectedRealId);
  if (idx > 0) {
    state.selectedRealId = REAL_DRAWINGS_MANIFEST[idx - 1].id;
    loadSelectedRealToForm();
    renderRealJury();
  }
});

document.getElementById('btnNextReal').addEventListener('click', () => {
  const idx = REAL_DRAWINGS_MANIFEST.findIndex(x => x.id === state.selectedRealId);
  if (idx >= 0 && idx < REAL_DRAWINGS_MANIFEST.length - 1) {
    state.selectedRealId = REAL_DRAWINGS_MANIFEST[idx + 1].id;
    loadSelectedRealToForm();
    renderRealJury();
  }
});

// Lightbox zoom
function openLightbox() {
  const d = REAL_DRAWINGS_MANIFEST.find(x => x.id === state.selectedRealId);
  if (!d) return;
  document.getElementById('lightboxTitle').textContent = `${d.id} — Vista ampliada (anónima)`;
  document.getElementById('lightboxImg').src = d.archivo;
  document.getElementById('lightboxModal').classList.remove('hidden');
}
document.getElementById('btnZoomReal').addEventListener('click', openLightbox);
document.getElementById('realPreviewImg').addEventListener('click', openLightbox);
document.getElementById('btnCloseLightbox').addEventListener('click', () => {
  document.getElementById('lightboxModal').classList.add('hidden');
});
document.getElementById('lightboxModal').addEventListener('click', (e) => {
  if (e.target.id === 'lightboxModal') document.getElementById('lightboxModal').classList.add('hidden');
});

// Exports
document.getElementById('btnExportCSV').addEventListener('click', () => {
  const sites = getFilteredSites();
  const header = 'sede,tipo,region,parroquia,fecha_entrega,fecha_iso,direccion,kits_entregados,porcentaje_total,centro_armado,permisos\n';
  const rows = sites.map(s => `"${s.sede}","${s.tipo}","${s.region}","${s.parroquia}","${s.fecha_entrega || ''}","${s.fecha_iso || ''}","${s.direccion}",${s.entregados},${((s.entregados / 600) * 100).toFixed(1)},"Facultad de Ciencias UCV","${s.permisos}"`).join('\n');
  downloadFile('entregas_600_kits_ucv_ccvzla.csv', header + rows, 'text/csv;charset=utf-8;');
  showToast('CSV público descargado con las sedes verificadas.');
});

document.getElementById('btnExportJSON').addEventListener('click', () => {
  const payload = {
    proyecto: 'Del kit al impacto — Reto 04 CoAfina 2026',
    licencia: 'CC BY 4.0',
    centro_operaciones: OPERATIONS_HUB,
    totales_conciliados: { armados: 600, entregados: 600, saldo: 0, dibujos_recibidos: '60+' },
    finanzas: FINANZAS_DATA,
    sedes_entrega: getFilteredSites()
  };
  downloadFile('datos_abiertos_600_kits_ccvzla.json', JSON.stringify(payload, null, 2), 'application/json');
  showToast('JSON abierto CC BY 4.0 descargado.');
});

document.getElementById('btnExportActa').addEventListener('click', () => {
  const sorted = [...SYNTHETIC_DRAWINGS].sort((a, b) => (b.c1 + b.c2 + b.c3) - (a.c1 + a.c2 + a.c3));
  const acta = {
    entorno: 'PROTOTIPO PÚBLICO — EJEMPLOS SINTÉTICOS',
    top_10_seleccionados: sorted.slice(0, 10).map((d, i) => ({
      posicion: i + 1,
      codigo_anonimo: d.id,
      puntaje_total: d.c1 + d.c2 + d.c3,
      rubrica: { creatividad: d.c1, mensaje: d.c2, expresion: d.c3 },
      justificacion: d.note
    })),
    bitacora_trazable: state.auditLog
  };
  downloadFile('acta_jurado_demo_sintetica.json', JSON.stringify(acta, null, 2), 'application/json');
  showToast('Acta demo exportada.');
});

document.getElementById('btnExportRealJSON').addEventListener('click', () => {
  if (!state.realAuthUser) return;
  const evaluatedItems = REAL_DRAWINGS_MANIFEST
    .filter(d => Boolean(state.realScores[d.id]))
    .map(d => ({ codigo_anonimo: d.id, ref_interna: d.ref_interna, ...state.realScores[d.id] }))
    .sort((a, b) => b.total - a.total);
  const acta = {
    entorno: 'PRIVADO — EVALUACIÓN DE DIBUJOS REALES',
    jurado: state.realAuthUser.label,
    total_evaluados: evaluatedItems.length,
    total_lote: REAL_DRAWINGS_MANIFEST.length,
    top_10_seleccionados: evaluatedItems.slice(0, 10),
    todas_las_evaluaciones: evaluatedItems,
    bitacora_trazable: state.realAuditLog
  };
  downloadFile(`acta_real_${state.realAuthUser.user}.json`, JSON.stringify(acta, null, 2), 'application/json');
  showToast('Acta real (JSON) exportada.');
});

document.getElementById('btnExportRealCSV').addEventListener('click', () => {
  if (!state.realAuthUser) return;
  const header = 'jurado,codigo_anonimo,ref_interna,creatividad,mensaje,expresion,total_15,justificacion,fecha,hash\n';
  const rows = REAL_DRAWINGS_MANIFEST
    .filter(d => Boolean(state.realScores[d.id]))
    .map(d => {
      const s = state.realScores[d.id];
      return `"${state.realAuthUser.label}","${d.id}","${d.ref_interna}",${s.c1},${s.c2},${s.c3},${s.total},"${(s.note || '').replace(/"/g, '""')}","${s.ts}","${s.hash}"`;
    }).join('\n');
  downloadFile(`evaluacion_real_${state.realAuthUser.user}.csv`, header + rows, 'text/csv;charset=utf-8;');
  showToast('Tabla de evaluación real (CSV) exportada.');
});

document.getElementById('btnPrintReport').addEventListener('click', () => window.print());

// ==================== INIT ====================
window.addEventListener('DOMContentLoaded', async () => {
  try {
    const res = await fetch('./data/entregas_publico.json');
    if (res.ok) {
      const data = await res.json();
      if (data.centro_operaciones) OPERATIONS_HUB = data.centro_operaciones;
      if (data.sedes_entrega) SITES_DATA = data.sedes_entrega;
      if (data.kit_contenido) KIT_CONTENIDO = data.kit_contenido;
      if (data.linea_tiempo) LINEA_TIEMPO = data.linea_tiempo;
      if (data.operacion_nova) OPERACION_NOVA = data.operacion_nova;
      if (data.privacidad_qr) PRIVACIDAD_QR = data.privacidad_qr;
      if (data.finanzas) FINANZAS_DATA = data.finanzas;
      if (data.foto_kit) FOTO_KIT = data.foto_kit;
    }
  } catch (e) {
    // Fallback local si se abre sin servidor HTTP
  }
  renderPublic();
  renderInformExtras();
  renderFinances();
  loadSelectedDrawingToForm();
});
