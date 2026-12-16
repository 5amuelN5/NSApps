// Contenido del CV (de samuel.nunezsouto.com). Lo usan las texturas 3D y el texto HTML accesible.
// Sin datos de contacto. En inversión, solo porcentajes y con aviso.

export const PERSON = { name: 'Samuel Núñez Souto', place: 'Madrid · Empresa, tecnología y finanzas' };

export const ABOUT = {
  thesis: 'Unir cómo funciona un negocio con cómo se construye la tecnología.',
  intro: 'Quiero construir un perfil que conecte operaciones, datos y decisiones estratégicas.',
  paras: [
    'Compagino el final de Empresa y Tecnología en CUNEF con mis prácticas en Azenea y con mi papel como CTO de Doyfi, donde llevo la parte tecnológica del proyecto.',
    'Desde 2022 formo parte del equipo de ZARA (Inditex) en Madrid: atención al cliente, resolución de problemas y orientación a resultados en un entorno dinámico y muy competitivo.',
    'Busco aplicar lo que sé en los sectores financiero y tecnológico, mejorando procesos y abriendo nuevas oportunidades. Fuera de clase sigo los mercados de cerca y me formo en análisis bursátil, finanzas corporativas y criptoactivos.',
  ],
  pillars: [
    { t: 'Operaciones', s: 'ZARA · Azenea · INSIDE LVMH' },
    { t: 'Datos', s: 'CUNEF · AWS · Doyfi' },
    { t: 'Decisiones', s: 'Mercados · IEB · eToro' },
  ],
  facts: [
    ['Sector', 'Empresa × Tecnología'],
    ['Posiciones abiertas', '4'],
    ['Certificaciones', '4'],
    ['En ZARA desde', 'oct 2022'],
  ],
  degree: 81,
};

// fechas de inicio [año, mes 1-12] para calcular el tiempo en el puesto
export const JOBS = [
  { role: 'CTO & Co-founder', org: 'Doyfi', from: [2026, 5], text: 'Llevo la parte tecnológica del proyecto: el producto, las herramientas y cómo se construye.', tags: ['Dirección tecnológica', 'Producto', 'Startup'], col: '#7fb6ff' },
  { role: 'Empleado en prácticas', org: 'Azenea', from: [2026, 4], text: 'Prácticas que compagino con el final del grado: mi primer paso en la empresa fuera de la tienda.', tags: ['Prácticas', 'Empresa', 'Procesos'], col: '#8fe0c0' },
  { role: 'Inversor particular', org: 'eToro · cartera propia', from: [2024, 1], text: 'Gestiono mi propia cartera desde 2024. Rentabilidades pasadas no garantizan rentabilidades futuras.', tags: ['Mercados', 'Gestión de carteras'], col: '#ffc46b', badge: '+67 % en 2 años' },
  { role: 'Dependiente de tienda', org: 'Inditex · ZARA, Madrid', from: [2022, 10], text: 'Atención al cliente, resolución de problemas y orientación a resultados en un entorno dinámico y muy competitivo.', tags: ['Atención al cliente', 'Resolución de problemas', 'Trabajo en equipo'], col: '#f2a0b4' },
];

export const SKILLS = [
  { g: 'Negocio y operaciones', col: '#f6d860', items: [['Atención al cliente', 'ZARA'], ['Resolución de problemas', 'ZARA'], ['Orientación a resultados', 'ZARA'], ['Operaciones', 'INSIDE LVMH'], ['Trabajo en equipo', 'ZARA · Azenea']] },
  { g: 'Tecnología', col: '#94d3ea', items: [['Dirección tecnológica', 'Doyfi'], ['Cloud', 'AWS Academy'], ['Producto digital', 'Doyfi'], ['Empresa y Tecnología', 'CUNEF']] },
  { g: 'Finanzas', col: '#a9df8e', items: [['Análisis bursátil', 'IEB'], ['Gestión de carteras', 'IEB · eToro'], ['Finanzas corporativas', 'HTL'], ['Criptoactivos', 'HTL · en curso'], ['Mercados', 'eToro']] },
];

// cualidades personales (la forma clásica y el CV en PDF las muestran junto a las aptitudes)
export const QUALITIES = ['Creatividad', 'Capacidad de trabajo y constancia', 'Vocación de servicio al cliente', 'Aprendizaje rápido', 'Curiosidad y ganas de aprender'];

export const STUDY = {
  degree: { t: 'Grado en Empresa y Tecnología', s: 'CUNEF Universidad', d: 'sep 2024 – jun 2027', pct: 81 },
  courses: [
    { t: 'Criptoactivos', s: 'HTL Escuela de Empresa Online', d: 'oct 2026 – abr 2027', live: true },
    { t: 'Finanzas Corporativas', s: 'HTL Escuela de Empresa Online', d: 'abr – oct 2026' },
    { t: 'Análisis Bursátil y Gestión de Cartera', s: 'IEB', d: 'jul 2026' },
  ],
  certs: [
    'Especialista en Análisis Bursátil y Gestión de Carteras',
    'AWS Academy Graduate · Cloud Foundations',
    'INSIDE LVMH Certificate 2026 · Operations',
    'Curso de Finanzas Corporativas',
  ],
};

const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
export const monthName = ([y, m]) => `${MESES[m - 1]} ${y}`;
export function since([y, m], now = new Date()) {
  const n = Math.max(0, (now.getFullYear() - y) * 12 + now.getMonth() + 1 - m);
  const a = Math.floor(n / 12), r = n % 12, out = [];
  if (a) out.push(a + (a === 1 ? ' año' : ' años'));
  if (r || !a) out.push((r || 1) + (r === 1 || !r ? ' mes' : ' meses'));
  return out.join(' y ');
}

export const SECTIONS = [
  { id: 'inicio', name: 'Vista general' },
  { id: 'sobre-mi', name: 'Sobre mí' },
  { id: 'experiencia', name: 'Experiencia' },
  { id: 'aptitudes', name: 'Aptitudes' },
  { id: 'formacion', name: 'Formación' },
];
