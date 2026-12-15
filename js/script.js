
'use strict';

const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
const serviceModal = document.getElementById('serviceModal');
const modalContent = document.getElementById('modalContent');
const lightbox = document.getElementById('lightbox');
const toast = document.getElementById('toast');

const ALTITUDE_URL = 'https://vanessadcr.github.io/altitude-flight-academy/';
const VIDEO_QR_FILE = 'assets/QR-video.png'; // Sube el QR a assets con este nombre (o .jpg/.jpeg/.webp).

let toastTimer;

const services = {
  bi: {
    number: '01',
    title: 'Business Intelligence',
    tag: 'Análisis empresarial y KPI',
    description: 'Transformamos datos empresariales en información estratégica mediante indicadores de desempeño, reportes y herramientas que facilitan la toma de decisiones.',
    activities: [
      'Identificación de necesidades empresariales.',
      'Diseño y definición de indicadores KPI.',
      'Análisis de información comercial, financiera y operativa.',
      'Comparación de resultados entre sedes.',
      'Elaboración de reportes ejecutivos.'
    ],
    tools: [
      'Power BI',
      'Indicadores KPI',
      'Reportes ejecutivos',
      'Análisis por sede'
    ],
    benefits: [
      'Visión integrada del desempeño institucional.',
      'Seguimiento de objetivos y resultados.',
      'Comparación entre las sedes Norte, Centro y Sur.',
      'Información organizada para apoyar decisiones.'
    ],
    application: 'En Altitude Flight Academy se definieron ocho indicadores estratégicos: tasa de inasistencia, utilización de simuladores, ocupación por sede, necesidades de reentrenamiento, tasa de conversión de solicitudes, ingresos por sede, margen por programa y cumplimiento horario. Se mostrarán como implementados únicamente los que aparezcan calculados y validados en los reportes de Power BI.',
    kpis: [
      'Tasa de inasistencia',
      'Utilización de simuladores',
      'Ocupación por sede',
      'Necesidades de reentrenamiento',
      'Tasa de conversión de solicitudes',
      'Ingresos por sede',
      'Margen por programa',
      'Cumplimiento horario'
    ],
    evidence: [
      {
        title: 'Indicadores estratégicos',
        file: 'assets/indicadores.jpg',
      },
      {
        title: 'Resultados implementados',
        file: 'assets/resultados.jpg',
      }
    ],
  },

  dashboards: {
    number: '02',
    title: 'Dashboards interactivos',
    tag: 'Visualización ejecutiva con Power BI',
    description: 'Diseñamos paneles interactivos para visualizar indicadores, tendencias y comparaciones que facilitan el seguimiento de los procesos organizacionales.',
    activities: [
      'Diseño de paneles ejecutivos.',
      'Construcción de tarjetas KPI y visualizaciones.',
      'Incorporación de filtros y segmentadores.',
      'Comparación de resultados por sede y periodo.',
      'Presentación de tendencias comerciales, financieras y académicas.'
    ],
    tools: [
      'Microsoft Power BI',
      'Visualizaciones interactivas',
      'Filtros y segmentadores',
      'Medidas e indicadores'
    ],
    benefits: [
      'Consulta visual y centralizada de información.',
      'Seguimiento de áreas clave.',
      'Comparación entre sedes.',
      'Exploración de tendencias y resultados.'
    ],
    application: 'Para Altitude Flight Academy se desarrollaron tres dashboards ejecutivos y una cuarta página con matrices y un mapa geográfico ilustrativo.',

    dashboards: [
      {
        title: 'Dashboard 1 · Análisis Comercial y Sedes',
        items: [
          'Total de estudiantes',
          'Total de solicitudes',
          'Tasa de conversión e inscripciones convertidas',
          'Gastos publicitarios y costo estimado de adquisición por estudiante',
          'Gráficas de matrícula, solicitudes y tendencias'
        ],
        file: 'assets/imagen1.jpg',
        note: 'Vista del dashboard comercial. Haz clic en la imagen para ampliarla.'
      },
      {
        title: 'Dashboard 2 · Análisis Financiero',
        items: [
          'Ingresos totales y gastos operativos',
          'Margen operativo',
          'Comparación financiera por sede',
          'Distribución de gastos por categoría',
          'Evolución mensual de ingresos y gastos'
        ],
        file: 'assets/imagen2.jpg',
        note: 'Vista del dashboard financiero. Haz clic en la imagen para ampliarla.'
      },
      {
        title: 'Dashboard 3 · Análisis Académico y Operativo',
        items: [
          'Total de inasistencias y sesiones evaluables',
          'Tasa de inasistencia',
          'Utilización de simuladores',
          'Evaluaciones por maniobra',
          'Evaluaciones no aprobadas'
        ],
        file: 'assets/imagen3.jpg',
        note: 'Vista del dashboard académico y operativo. Haz clic en la imagen para ampliarla.'
      },

    ],

    actions: [
      { label: 'Ver dashboards', gallery: 'dashboards' },
      { label: 'Explorar análisis multidimensional', gallery: 'multidimensional' },
      { label: 'Ver demostración', section: 'demostracion' }
    ]
  },

  etl: {
    number: '03',
    title: 'Preparación de datos y ETL',
    tag: 'Integración · Limpieza · Transformación',
    description: 'Preparamos e integramos información procedente de diferentes fuentes mediante procesos de extracción, limpieza, transformación y validación.',
    activities: [
      'Revisión de estructura y consistencia de las fuentes.',
      'Detección y tratamiento de registros duplicados.',
      'Normalización de identificadores de sedes.',
      'Identificación de fechas faltantes e inconsistencias cronológicas.',
      'Incorporación de campos auxiliares para control de calidad.'
    ],
    tools: [
      'Procesos ETL',
      'Reglas de validación',
      'Tablas relacionales',
      'Campos auxiliares de calidad'
    ],
    benefits: [
      'Mayor consistencia en los datos.',
      'Trazabilidad de los registros observados.',
      'Preparación de información para los indicadores.',
      'Reducción de duplicidad sin ocultar incidencias de calidad.'
    ],
    application: 'Se trabajó con nueve tablas: SEDES, PROGRAMAS, ESTUDIANTES, SOLICITUDES, INSTRUCTORES, SIMULADORES, SESIONES, EVALUACIONES y FINANZAS. Los registros con inconsistencias se conservaron cuando correspondía y se clasificaron mediante campos de calidad; no se consideran eliminados por el solo hecho de presentar una observación.',
    evidence: [
      {
        title: 'Flujo del proceso ETL',
        file: 'assets/procesoET.jpg',

      }
    ],
    table: [
      ['SOLICITUDES', '1,005', '1,000', '5'],
      ['SESIONES', '2,505', '2,500', '5'],
      ['FINANZAS', '503', '500', '3']
    ],
    valid: [
      '990 solicitudes con fecha utilizable.',
      '1,280 sesiones aptas para indicadores operativos.',
      '301 evaluaciones aptas para indicadores académicos.',
      '490 movimientos financieros aptos.'
    ],
  },

  olap: {
    number: '04',
    title: 'Modelos OLAP',
    tag: 'Modelo estrella · Hechos · Dimensiones',
    description: 'Diseñamos modelos de datos que permiten analizar información desde diferentes perspectivas mediante dimensiones, medidas y estructuras multidimensionales.',
    activities: [
      'Diseño de modelos dimensionales.',
      'Organización de tablas de hechos y dimensiones.',
      'Definición de medidas y jerarquías.',
      'Preparación de consultas desde distintas perspectivas.',
      'Exploración de operaciones OLAP.'
    ],
    tools: [
      'Modelo estrella',
      'Tablas de hechos',
      'Dimensiones y jerarquías',
      'OLAP: Roll-up, Drill-down y Slice'
    ],
    benefits: [
      'Organización lógica de la información.',
      'Consultas por sede, programa y periodo.',
      'Análisis multidimensional.',
      'Base estructurada para reportes y cubos.'
    ],
    application: 'En Altitude Flight Academy se trabajó un modelo dimensional para organizar información relacionada con sedes, programas, estudiantes, sesiones, evaluaciones y movimientos financieros. La evidencia del cubo OLAP se incorporará cuando esté construida y validada.',
    evidence: [
      {
        title: 'Modelo dimensional',
        file: 'assets/modeloestrella.jpg',
       
      },
      {
        title: 'Cubo OLAP',
        file: 'assets/cubolap.jpg',
        
      }
    ],
    olap: [
      ['Roll-up', 'Agrupar información a un nivel más general.', 'Ejemplo: consolidar resultados de las sedes.'],
      ['Drill-down', 'Consultar un nivel más detallado.', 'Ejemplo: pasar del total por sede al detalle por programa.'],
      ['Slice', 'Filtrar el análisis por un valor de una dimensión.', 'Ejemplo: consultar un periodo específico.']
    ],
    
  },

  mineria: {
    number: '05',
    title: 'Minería de datos y analítica predictiva',
    tag: 'Patrones · Segmentación · Predicción',
    description: 'Aplicamos técnicas de análisis para identificar patrones, relaciones, tendencias y comportamientos que puedan contribuir a la toma de decisiones.',
    activities: [
      'Exploración de relaciones entre variables.',
      'Segmentación de registros.',
      'Análisis de correlación y tendencias.',
      'Identificación de valores atípicos.',
      'Evaluación de posibilidades de predicción.'
    ],
    tools: [
      'Análisis exploratorio',
      'Asociación',
      'Segmentación',
      'Correlación',
      'Detección de anomalías',
      'Modelos predictivos'
    ],
    benefits: [
      'Identificación de preguntas relevantes para el negocio.',
      'Mejor comprensión de grupos y comportamientos.',
      'Detección de posibles señales de riesgo.',
      'Generación de hipótesis para análisis posteriores.'
    ],
    application: 'Para Altitude Flight Academy se definieron seis líneas de análisis. Su inclusión en esta ficha no implica que todos los modelos estén entrenados o validados; se distingue entre líneas propuestas y análisis efectivamente documentados.',
    lines: [
      'Asociaciones entre variables académicas y operativas.',
      'Secuencias relacionadas con necesidades de reentrenamiento.',
      'Segmentación de estudiantes por sede.',
      'Correlación entre distancia y asistencia.',
      'Identificación de valores atípicos en movimientos financieros.',
      'Predicción de cancelaciones.'
    ],
    
  },

  ux: {
    number: '06',
    title: 'Experiencia de usuario y mapas de calor',
    tag: 'Microsoft Clarity · Usabilidad',
    description: 'Analizamos el comportamiento de los usuarios dentro de plataformas digitales para identificar oportunidades de mejora en navegación y usabilidad.',
    activities: [
      'Consulta de mapas de clics.',
      'Análisis de mapas de desplazamiento.',
      'Observación de interacciones con botones y enlaces.',
      'Elaboración de recomendaciones de usabilidad a partir de evidencia.'
    ],
    tools: [
      'Microsoft Clarity',
      'Mapa de atención',
      'Mapas de clics',
      'Mapas de desplazamiento'
    ],
    benefits: [
      'Comprensión del recorrido de navegación.',
      'Identificación de zonas con interacción.',
      'Detección de oportunidades de mejora.',
      'Recomendaciones basadas en registros observados.'
    ],
    application: 'La página pública de Altitude Flight Academy se conectó con Microsoft Clarity para analizar interacciones de navegación. Los hallazgos y métricas se incorporarán únicamente cuando estén disponibles en la cuenta de Clarity.',
    external: ALTITUDE_URL,
    evidence: [
      {
        title: 'Mapa de clics',
        file: 'assets/mapaclics.png',

      },
      {
        title: 'Mapa de desplazamiento',
        file: 'assets/mapa.png',

      },
      {
        title: 'Mapa de atención',
        file: 'assets/mapaattention.png',
        
      }
    ],
    actions: [
      { label: 'Visitar página de Altitude', external: true },
      
    ]
  },

  capacitacion: {
    number: '07',
    title: 'Capacitación y asesoría',
    tag: 'Acompañamiento y transferencia de conocimiento',
    description: 'Proporcionamos capacitación y asesoría para facilitar el uso de herramientas de análisis de datos y la interpretación de indicadores empresariales.',
    activities: [
      'Capacitación en Power BI.',
      'Interpretación de indicadores KPI.',
      'Uso de filtros y segmentadores.',
      'Lectura de dashboards ejecutivos.',
      'Orientación para el análisis de información.'
    ],
    tools: [
      'Microsoft Power BI',
      'Dashboards',
      'Indicadores KPI',
      'Guías de consulta'
    ],
    benefits: [
      'Mayor comprensión de los indicadores.',
      'Aprovechamiento de las visualizaciones.',
      'Autonomía para explorar reportes.',
      'Uso más consistente de la información.'
    ],
    application: 'En el proyecto de Altitude Flight Academy se contempla la capacitación para consultar los dashboards e interpretar indicadores comerciales, financieros y académicos. Se presenta como una actividad contemplada en la propuesta; no se afirma que ya se hayan impartido cursos sin evidencia.',
    modules: [
      ['Módulo 1', 'Introducción a Power BI y navegación por reportes.'],
      ['Módulo 2', 'Interpretación de KPI comerciales, financieros y académicos.'],
      ['Módulo 3', 'Uso de filtros, segmentadores y comparación de sedes.']
    ],
    evidence: [
      {
        title: 'Guía de uso de dashboards',
        file: 'assets/guiauso.jpg',
      },
      {
        title: 'Ejemplo de sesión',
        file: 'assets/guiasesion.jpg',
      }
    ],
    
  },

  soporte: {
    number: '08',
    title: 'Soporte técnico',
    tag: 'Continuidad · Mantenimiento · Mejora',
    description: 'Brindamos seguimiento, mantenimiento y mejora de soluciones de Inteligencia de Negocios para favorecer su funcionamiento y continuidad.',
    activities: [
      'Actualización de reportes.',
      'Revisión de indicadores y medidas.',
      'Corrección de errores en visualizaciones.',
      'Ajustes en filtros y relaciones.',
      'Mantenimiento de dashboards.',
      'Orientación técnica.'
    ],
    tools: [
      'Power BI',
      'Validación de reportes',
      'Revisión de medidas',
      'Documentación técnica'
    ],
    benefits: [
      'Conservación de la utilidad de los reportes.',
      'Detección oportuna de inconsistencias.',
      'Adaptación a cambios en procesos y datos.',
      'Acompañamiento para resolver dudas funcionales.'
    ],
    application: 'Para Altitude Flight Academy se propone un esquema de mantenimiento y revisión periódica de la solución de Inteligencia de Negocios. Se presenta como una propuesta de servicio, no como soporte ya prestado.',
    plan: [
      ['Preventivo', 'Revisión programada de fuentes, medidas, filtros y visualizaciones.'],
      ['Correctivo', 'Análisis y corrección de errores reportados.'],
      ['Evolutivo', 'Ajustes de reportes conforme cambien los procesos y necesidades.']
    ],
    
  },

  caso: {
    number: 'CASO',
    title: 'Caso de aplicación: Altitude Flight Academy',
    tag: 'Proyecto desarrollado por OVUMIA Intelligence',
    description: 'OVUMIA Intelligence desarrolló una solución integral de análisis de datos para Altitude Flight Academy, orientada a integrar información comercial, financiera, académica y operativa mediante dashboards interactivos, indicadores estratégicos y herramientas de análisis empresarial.',
    activities: [
      'Preparación y limpieza de nueve tablas de datos mediante procesos ETL.',
      'Definición de indicadores KPI comerciales, financieros, académicos y operativos.',
      'Desarrollo de dashboards comerciales, financieros y académicos en Power BI.',
      'Análisis multidimensional mediante matrices y visualizaciones por sede.',
      'Diseño de modelo estrella; el cubo OLAP se presenta según el avance y la evidencia disponible.',
      'Integración de Microsoft Clarity para revisar la experiencia de navegación.',
      'Documentación de hallazgos y recomendaciones de mejora.'
    ],
    tools: [
      'Power BI',
      'Procesos ETL',
      'KPI',
      'Modelo estrella',
      'Análisis multidimensional',
      'Microsoft Clarity'
    ],
    benefits: [
      'Visión integrada de distintas áreas de la academia.',
      'Información organizada para seguimiento.',
      'Comparación entre las sedes Norte, Centro y Sur.',
      'Base demostrativa para apoyar decisiones con datos.'
    ],
    application: 'El caso utiliza datos sintéticos. Los resultados cuantitativos mostrados en esta sección corresponden al dataset académico y no representan cifras de una institución real.',
    caseStats: [
      ['350', 'Estudiantes registrados'],
      ['1,000', 'Solicitudes'],
      ['35 %', 'Tasa de conversión'],
      ['13', 'Registros duplicados eliminados']
    ],
    evidence: [
      {
        title: 'Dashboards comerciales, financieros y académicos',
        file: 'assets/imagen1.jpg',
        note: 'Captura del dashboard comercial. Las demás capturas se muestran en la sección de dashboards.'
      },
      {
        title: 'Preparación y limpieza de datos (ETL)',
        file: 'assets/procesoET.jpg',
        note: 'Diagrama del proceso de extracción, transformación y limpieza de los registros.'
      },
      {
        title: 'Modelo estrella y análisis OLAP',
        file: 'assets/modeloestrella.jpg',
        note: 'Representación del modelo dimensional empleado en el proyecto.'
      },
      {
        title: 'Microsoft Clarity: hallazgos de experiencia',
        file: 'assets/mapaclics.png',
        note: 'Mapa de clics registrado mediante Microsoft Clarity durante las pruebas del sitio.'
      }
    ],
    caseSections: [
      [
        'Indicadores KPI',
        'Tasa de conversión, matrícula, solicitudes y métricas financieras, académicas y operativas definidas para el seguimiento.'
      ],
      [
        'Dashboards',
        'Panel comercial, panel financiero y panel académico-operativo, además de una vista complementaria de análisis multidimensional.'
      ],
      [
        'Modelo dimensional y OLAP',
        'Modelo estrella como estructura dimensional. La construcción del cubo OLAP debe identificarse de acuerdo con su avance real y evidencia disponible.'
      ],
      [
        'Microsoft Clarity',
        'Análisis de interacción, mapas de clics y desplazamiento; los hallazgos se completan con los datos reales disponibles.'
      ],
      [
        'Hallazgos y recomendaciones',
        'Consolidar información, validar calidad de datos, dar seguimiento a KPI por sede y mejorar la navegación de los reportes.'
      ]
    ],
    actions: []
  }
};


// ============================================
// FUNCIONES GENERALES
// ============================================

function esc(value = '') {
  return String(value).replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}

function list(items = []) {
  return `<ul class="detail-list">${items.map(item => `<li>${esc(item)}</li>`).join('')}</ul>`;
}

function chips(items = []) {
  return `<div class="tool-chips">${items.map(item => `<span>${esc(item)}</span>`).join('')}</div>`;
}


// ============================================
// RUTAS DE IMÁGENES: EXTENSIONES Y CARPETAS
// ============================================
// Las imágenes del catálogo se identifican por los nombres proporcionados:
// imagen1, imagen2, imagen3, procesoET, modeloestrella, cubolap,
// indicadores, resultados, mapaclics, mapa, mapaattention, guiauso, guiasesion.
// Si una foto es PNG y no JPG (o viceversa), se prueba la otra extensión.
// Mantener los nombres exactos en GitHub; las mayúsculas importan.
function imageCandidates(file) {
  const value = String(file || '').replace(/^\.\//, '');
  const filename = value.split('/').pop();
  const base = filename.replace(/\.(jpe?g|png|webp|gif)$/i, '');
  const directory = value.slice(0, value.length - filename.length);
  const directories = [...new Set([directory, 'assets/', 'assets/evidencias/'])];
  const preferredExtension = (filename.match(/\.(jpe?g|png|webp|gif)$/i) || [])[0];
  const extensions = [...new Set([preferredExtension, '.jpg', '.png', '.jpeg', '.webp', '.gif'].filter(Boolean))];
  return [...new Set([value, ...directories.flatMap(folder => extensions.map(ext => folder + base + ext))])];
}

function tryNextEvidenceImage(img) {
  const candidates = imageCandidates(img.dataset.originalFile || img.getAttribute('src'));
  const nextIndex = Number(img.dataset.imageAttempt || '0') + 1;
  img.dataset.imageAttempt = String(nextIndex);
  if (nextIndex < candidates.length) {
    img.src = candidates[nextIndex];
    return;
  }
  img.onerror = null;
  img.style.display = 'none';
  const container = img.closest('.evidence-preview');
  if (container) {
    container.classList.remove('has-image');
    // Se conserva la tarjeta aunque falte la foto.
    container.innerHTML = '<span class="evidence-symbol">▧</span><small>IMAGEN NO ENCONTRADA</small>';
  }
}

// ============================================
// TARJETAS DE EVIDENCIA CON IMÁGENES
// ============================================


function evidenceCard(item) {
  return `
    <button class="evidence-card"
      type="button"
      data-evidence="${esc(item.file)}"
      data-evidence-title="${esc(item.title)}">

      <span class="evidence-preview has-image">
        <img
          src="${esc(item.file)}"
          alt="${esc(item.title)}"
          loading="lazy"
          data-original-file="${esc(item.file)}"
          data-image-attempt="0"
          onerror="tryNextEvidenceImage(this)">
        <span class="image-overlay">
          <span>⌕</span> Ampliar imagen
        </span>
      </span>

      <strong>${esc(item.title)}</strong>
      <span>${esc(item.note || '')}</span>
    </button>
  `;
}



// ============================================
// TABLAS
// ============================================

function renderTable(rows) {
  return `
    <div class="table-wrap">
      <table class="data-table">
        <thead>
          <tr>
            <th>Tabla</th>
            <th>Iniciales</th>
            <th>Finales</th>
            <th>Duplicados retirados</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map(r => `
            <tr>
              ${r.map(v => `<td>${esc(v)}</td>`).join('')}
            </tr>
          `).join('')}
        </tbody>
        <tfoot>
          <tr>
            <th colspan="3">Total de duplicados eliminados</th>
            <th>13</th>
          </tr>
        </tfoot>
      </table>
    </div>
  `;
}


// ============================================
// MOSTRAR SERVICIOS
// ============================================

function renderService(key) {
  const s = services[key];

  if (!s) return;

  let html = `
    <div class="modal-heading">
      <span class="service-number">SERVICIO ${s.number}</span>
      <div class="eyebrow dark-eyebrow">${esc(s.tag)}</div>
      <h2 id="modalTitle">${esc(s.title)}</h2>
      <p>${esc(s.description)}</p>
    </div>
  `;

  html += `
    <div class="detail-columns">
      <section class="detail-panel">
        <h3>Actividades que comprende</h3>
        ${list(s.activities)}
      </section>

      <section class="detail-panel">
        <h3>Herramientas y tecnologías</h3>
        ${chips(s.tools)}

        <h3 class="subheading">Beneficios</h3>
        ${list(s.benefits)}
      </section>
    </div>
  `;

  html += `
    <section class="application-panel">
      <span class="application-label">APLICACIÓN EN ALTITUDE FLIGHT ACADEMY</span>
      <p>${esc(s.application)}</p>
    </section>
  `;

  if (s.kpis) {
    html += `
      <section class="modal-section" id="results-bi">
        <h3>Indicadores estratégicos definidos</h3>
        ${list(s.kpis)}
        <p class="small-note">
          La lista presenta los KPI definidos para el proyecto.
          Su estado de implementación debe comprobarse en las capturas
          y medidas validadas de Power BI.
        </p>
      </section>
    `;
  }

  if (s.dashboards) {
    html += `
      <section class="modal-section">
        <h3>Componentes de los dashboards</h3>

        <div class="dashboard-detail-grid">
          ${s.dashboards.map((d, i) => `
            <article class="dashboard-detail">
              <span class="dashboard-index">0${i + 1}</span>
              <h4>${esc(d.title)}</h4>
              ${list(d.items)}
              ${evidenceCard(d)}
            </article>
          `).join('')}
        </div>
      </section>
    `;
  }

  if (s.table) {
    html += `
      <section class="modal-section" id="etl-table">
        <h3>Comparativo del proceso de limpieza</h3>
        <p class="section-lead">
          Registros iniciales y finales de las tablas donde se eliminaron duplicados.
        </p>
        ${renderTable(s.table)}
      </section>
    `;
  }

  if (s.valid) {
    html += `
      <section class="modal-section" id="etl-quality">
        <h3>Registros aptos para determinados indicadores</h3>
        ${list(s.valid)}
        <p class="small-note">
          Los registros con inconsistencias se conservaron cuando correspondía
          y se clasificaron mediante campos de calidad.
        </p>
      </section>
    `;
  }

  if (s.olap) {
    html += `
      <section class="modal-section" id="olap-ops">
        <h3>Operaciones OLAP</h3>

        <div class="technique-grid">
          ${s.olap.map(o => `
            <article>
              <h4>${esc(o[0])}</h4>
              <p>${esc(o[1])}</p>
              <small>${esc(o[2])}</small>
            </article>
          `).join('')}
        </div>
      </section>
    `;
  }

  if (s.lines) {
    html += `
      <section class="modal-section" id="mining-lines">
        <h3>Líneas de análisis definidas</h3>
        ${list(s.lines)}

        <div class="status-note" id="mining-status">
          <strong>Estado:</strong>
          las líneas anteriores describen el alcance de análisis definido.
          No se presentan como modelos entrenados o validados sin evidencia.
        </div>

        <div class="technique-grid" id="mining-techniques">
          <article>
            <h4>Exploración y asociación</h4>
            <p>Busca relaciones y coocurrencias entre variables.</p>
          </article>

          <article>
            <h4>Segmentación</h4>
            <p>Organiza registros en grupos con características similares.</p>
          </article>

          <article>
            <h4>Correlación</h4>
            <p>Evalúa la relación estadística entre variables.</p>
          </article>

          <article>
            <h4>Anomalías y predicción</h4>
            <p>
              Explora valores atípicos y estima comportamientos
              cuando los datos y la validación lo permiten.
            </p>
          </article>
        </div>
      </section>
    `;
  }

  if (s.modules) {
    html += `
      <section class="modal-section" id="training-modules">
        <h3>Módulos de capacitación contemplados</h3>

        <div class="technique-grid">
          ${s.modules.map(m => `
            <article>
              <h4>${esc(m[0])}</h4>
              <p>${esc(m[1])}</p>
            </article>
          `).join('')}
        </div>
      </section>
    `;
  }

  if (s.plan) {
    html += `
      <section class="modal-section" id="support-plan">
        <h3>Esquema de soporte propuesto</h3>

        <div class="technique-grid">
          ${s.plan.map(p => `
            <article>
              <h4>${esc(p[0])}</h4>
              <p>${esc(p[1])}</p>
            </article>
          `).join('')}
        </div>

        <p class="small-note" id="support-preventive">
          Este esquema describe una propuesta de servicio para el proyecto.
        </p>
      </section>
    `;
  }

  if (s.caseSections) {
    html += `
      <section class="modal-section">
        <h3>Componentes principales del proyecto</h3>

        <div class="technique-grid">
          ${s.caseSections.map(x => `
            <article>
              <h4>${esc(x[0])}</h4>
              <p>${esc(x[1])}</p>
            </article>
          `).join('')}
        </div>
      </section>
    `;
  }

  if (s.caseStats) {
    html += `
      <section class="modal-section">
        <h3>Resultados destacados del dataset</h3>

        <div class="case-stats modal-stats">
          ${s.caseStats.map(x => `
            <div class="case-stat">
              <strong>${esc(x[0])}</strong>
              <span>${esc(x[1])}</span>
            </div>
          `).join('')}
        </div>

        <p class="small-note">
          Indicadores obtenidos del conjunto de datos sintético utilizado
          en el caso académico de Altitude Flight Academy.
          No representan resultados reales de una institución existente.
        </p>
      </section>
    `;
  }

  if (s.evidence) {
    html += `
      <section class="modal-section">
        <h3>Evidencia visual</h3>

        <div class="evidence-grid">
          ${s.evidence.map(evidenceCard).join('')}
        </div>
      </section>
    `;
  }

  if (s.external) {
    html += `
      <div class="external-callout">
        <span>Recurso público del caso</span>
        <a href="${esc(s.external)}"
          target="_blank"
          rel="noopener noreferrer">
          Visitar página de Altitude Flight Academy ↗
        </a>
      </div>
    `;
  }

  if (s.actions?.length) {
    html += `
      <section class="modal-actions">
        <h3>Explora este servicio</h3>

        <div class="action-buttons">
          ${s.actions.map(a => {
      if (a.external) {
        return `
                <a class="button button-secondary"
                  href="${ALTITUDE_URL}"
                  target="_blank"
                  rel="noopener noreferrer">
                  ${esc(a.label)} ↗
                </a>
              `;
      }

      if (a.gallery) {
        return `
                <button class="button button-secondary"
                  type="button"
                  data-gallery="${esc(a.gallery)}">
                  ${esc(a.label)} ↗
                </button>
              `;
      }

      return `
              <button class="button button-secondary"
                type="button"
                data-jump="${esc(a.section)}">
                ${esc(a.label)} ↗
              </button>
            `;
    }).join('')}
        </div>
      </section>
    `;
  }

  modalContent.innerHTML = html;

  serviceModal.showModal();
  document.body.classList.add('modal-open');
}


// ============================================
// NOTIFICACIONES
// ============================================

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');

  window.clearTimeout(toastTimer);

  toastTimer = window.setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}


// ============================================
// VISOR DE IMÁGENES
// ============================================

function openEvidence(file, title) {
  const img = lightbox.querySelector('img');
  const candidates = imageCandidates(file);
  let index = 0;

  img.onerror = () => {
    index += 1;
    if (index < candidates.length) {
      img.src = candidates[index];
    } else {
      img.onerror = null;
      if (lightbox.open) lightbox.close();
      showToast(`No se encontró la imagen: ${file}. Revisa que esté subida a assets/ en GitHub.`);
    }
  };

  img.alt = title || 'Evidencia del proyecto';
  img.src = candidates[0];
  if (!lightbox.open) lightbox.showModal();
}


// ============================================
// MENÚ DE NAVEGACIÓN
// ============================================

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');

  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute(
    'aria-label',
    isOpen ? 'Cerrar menú' : 'Abrir menú'
  );

  menuToggle.textContent = isOpen ? '✕' : '☰';
});

document.querySelectorAll('.main-nav a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');

    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menú');

    menuToggle.textContent = '☰';
  });
});


// ============================================
// EVENTOS PRINCIPALES
// ============================================

document.addEventListener('click', event => {

  // Abrir servicio
  const card = event.target.closest('[data-service]');

  if (card) {
    renderService(card.dataset.service);
    return;
  }


  // Abrir imagen de evidencia
  const evidence = event.target.closest('[data-evidence]');

  if (evidence) {
    openEvidence(
      evidence.dataset.evidence,
      evidence.dataset.evidenceTitle
    );
    return;
  }


  // Abrir galerías
  const gallery = event.target.closest('[data-gallery]');

  if (gallery) {
    const key = gallery.dataset.gallery;

    const map = {
      bi: 'assets/indicadores.jpg',

      // Imágenes principales de los dashboards
      dashboards: 'assets/imagen1.jpg',
      multidimensional: 'assets/imagen3.jpg',

      etl: 'assets/procesoET.jpg',
      modelo: 'assets/modeloestrella.jpg',
      olap: 'assets/cubolap.jpg',

      'clarity-clics': 'assets/mapaclics.png',
      'clarity-scroll': 'assets/mapa.png',
      'clarity-hallazgos': 'assets/mapaclics.png',

      'training-guide': 'assets/guiauso.jpg',
      'training-session': 'assets/guiasesion.jpg'
    };

    const file = map[key];

    if (file) {
      openEvidence(file, key);
    } else {
      showToast('No se encontró la evidencia solicitada.');
    }

    return;
  }


  // Navegación dentro de las fichas
  const jump = event.target.closest('[data-jump]');

  if (jump) {
    const target = modalContent.querySelector(
      `#${CSS.escape(jump.dataset.jump)}`
    );

    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    } else {
      const pageTarget = document.getElementById(
        jump.dataset.jump
      );

      if (pageTarget) {
        serviceModal.close();

        pageTarget.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      } else {
        showToast('La información solicitada está dentro de esta ficha.');
      }
    }
  }
});


// ============================================
// CERRAR VENTANAS MODALES
// ============================================

document.querySelectorAll('.modal-close, .modal-close-bottom').forEach(btn => {
  btn.addEventListener('click', () => {
    serviceModal.close();
  });
});

serviceModal.addEventListener('close', () => {
  document.body.classList.remove('modal-open');
});

serviceModal.addEventListener('click', event => {
  if (event.target === serviceModal) {
    serviceModal.close();
  }
});

lightbox.querySelector('.lightbox-close').addEventListener('click', () => {
  lightbox.close();
});

lightbox.addEventListener('click', event => {
  if (event.target === lightbox) {
    lightbox.close();
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && lightbox.open) {
    lightbox.close();
  }
});


// ============================================
// OBSERVADOR DE SECCIONES Y NAVEGACIÓN
// ============================================

const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-link');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle(
            'active',
            link.getAttribute('href') === `#${entry.target.id}`
          );
        });
      }
    });
  }, {
    rootMargin: '-35% 0px -55% 0px'
  });

  sections.forEach(section => observer.observe(section));
}


// ============================================
// VIDEO DEMOSTRATIVO: MOSTRAR CÓDIGO QR
// ============================================
// El catálogo conserva el diseño original de la sección de demostración,
// pero sustituye el botón de reproducción por el QR del video.
// No es necesario editar index.html ni css/styles.css.
function renderVideoQr() {
  const section = document.getElementById('demostracion');
  if (!section) return;

  const placeholder = section.querySelector('.video-placeholder');
  if (!placeholder) return;

  // Retiramos el botón de reproducción y el mensaje de video pendiente.
  placeholder.innerHTML = `
    <div class="video-qr-container" style="display:flex; flex-direction:column; align-items:center; justify-content:center; gap:14px; width:100%; text-align:center; padding:12px;">
      <div style="background:#ffffff; border-radius:18px; padding:14px; width:min(290px, 85vw); max-width:100%; box-shadow:0 12px 32px rgba(10,18,47,.20);">
        <img id="ovumiaVideoQr" src="${esc(VIDEO_QR_FILE)}" alt="Código QR para ver el video demostrativo del proyecto Altitude Flight Academy" width="260" height="260" style="width:100%; max-width:260px; height:auto; aspect-ratio:1; object-fit:contain; display:block; margin:auto;" loading="eager">
      </div>
      <strong style="color:#fff; font-size:clamp(1rem,2vw,1.35rem);">Escanea el QR y conoce nuestro proyecto</strong>
      <span style="color:#e3e8fb; font-size:.95rem;">OVUMIA Intelligence | Altitude Flight Academy</span>
      <small style="color:#d4ddf3; font-size:.85rem;">Apunta la cámara de tu celular al código para abrir el video demostrativo.</small>
    </div>
  `;

  const qr = document.getElementById('ovumiaVideoQr');
  if (!qr) return;
  qr.dataset.originalFile = VIDEO_QR_FILE;
  qr.dataset.imageAttempt = '0';
  qr.onerror = () => {
    const candidates = imageCandidates(VIDEO_QR_FILE);
    const nextIndex = Number(qr.dataset.imageAttempt || '0') + 1;
    qr.dataset.imageAttempt = String(nextIndex);
    if (nextIndex < candidates.length) {
      qr.src = candidates[nextIndex];
    } else {
      qr.onerror = null;
      qr.style.display = 'none';
      const notice = document.createElement('p');
      notice.textContent = 'No se encontró el archivo QR-video dentro de assets. Revisa el nombre y la extensión.';
      notice.style.cssText = 'color:#17243E;max-width:260px;font-size:.9rem;';
      qr.parentElement.appendChild(notice);
    }
  };
}

renderVideoQr();
