// Eventos de Google Analytics para saber qué consultas genera el sitio: clics a WhatsApp y a «Cómo llegar».
// El envío del formulario y el pedido con archivo se registran en form.js y pedido.js, cuando se completan.
// No viaja ningún dato personal, y la dirección del enlace tampoco: lleva escrito el mensaje de WhatsApp.
const EVENTOS = [
  ['https://wa.me/', 'whatsapp_click'],
  ['https://www.google.com/maps/dir/', 'como_llegar_click'],
];

/** En qué parte de la página está el enlace. */
function zonaDe(enlace) {
  if (enlace.id === 'fab-whatsapp') return 'flotante';
  const seccion = enlace.closest('section[id]');
  if (seccion) return seccion.id;
  if (enlace.closest('header')) return 'encabezado';
  if (enlace.closest('footer')) return 'pie';
  return 'otro';
}

export function initMedicion(document = globalThis.document, view = globalThis) {
  // Un solo escucha para toda la página: también cubre los enlaces que se agregan después.
  document?.addEventListener('click', (event) => {
    const enlace = event.target.closest?.('a[href]');
    if (!enlace) return;
    const href = enlace.getAttribute('href');
    const [, nombre] = EVENTOS.find(([prefijo]) => href.startsWith(prefijo)) ?? [];
    if (!nombre) return;
    const boton = enlace.getAttribute('aria-label');
    // Con un bloqueador, Google Analytics no existe y no pasa nada.
    view.gtag?.('event', nombre, { page_path: view.location.pathname, zona: zonaDe(enlace), ...(boton && { boton }) });
  });
}

initMedicion();
