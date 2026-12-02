/* =========================================================
   CURSO · 
   ---------------------------------------------------------
   Cliente:  Waygroup
   Insumo:   ../insumos/ (DI, figuras, medios, preguntas; ver insumos/LEEME.md)
   Preset visual: ver fuente/paleta.css (copiado de skin/presets/)

   Maqueta vacía (KIT-002): las pantallas de fuente/contenido/ traen la
   estructura y lo fijo de Waygroup, y todo texto del curso es un hueco
   data-ova-hueco que se llena con el texto literal del DI. Las capas de
   la portada son genéricas; el diseñador las cambia por las del curso.
   ========================================================= */
module.exports = {
  brand: {
    name: '', sub: '',
    logo:       'assets/img/logos/waygroup-for-education-h.svg',
    logoMobile: 'assets/img/logos/waygroup-w-only.svg',
  },
  course: {
    code: '', name: 'Seguridad vial: Motocicleta', subtitle: '', duration: '4 horas',
    iso: 'ISO 9001:2015', licencia: 'Creative Commons BY-NC-SA 4.0',
    preset: 'waygroup', pdf: '',
    portadaFullBleed: true,        // el estándar Waygroup
  },
  /* MENÚ · estándar Waygroup: Portada, Presentación, temas numerados (1, 2…) con
     subtemas como secciones ancladas dentro del tema (1.1, 1.2… los numera el build),
     Evaluación (cuando el cliente la entrega), Glosario y Referencias.
     Las especiales llevan el icono fijo del motor: no se declara `icon`. */
  menu: [
    { id: 'inicio',       titulo: 'Inicio',                        tipo: 'especial' },
    { id: 'presentacion', titulo: 'Presentación',                  tipo: 'especial' },
    /* Los temas, sus títulos y sus secciones salen del DI (/ova-auditar-insumos y
       /ova-maquetar): «Tema 1» solo marca el lugar. */
    { id: 'tema1',        titulo: 'El motociclista en la vía: norma, conceptos y partes de la moto', tipo: 'tema',
      secciones: [
        { titulo: 'La siniestralidad en moto en Colombia y el rol del motociclista', ancla: 'tema1-1' },
        { titulo: 'Marco normativo, obligaciones de circulación y documentos', ancla: 'tema1-2' },
        { titulo: 'Señales, intersecciones y adelantamiento', ancla: 'tema1-3' },
        { titulo: 'Partes de la motocicleta y sus mandos', ancla: 'tema1-4' },
      ] },
    { id: 'tema2',        titulo: 'Antes de arrancar: inspección preoperacional y elementos de protección personal', tipo: 'tema',
      secciones: [
        { titulo: 'La inspección preoperacional de la motocicleta', ancla: 'tema2-1' },
        { titulo: 'El casco: obligación, certificación y uso correcto', ancla: 'tema2-2' },
        { titulo: 'Guantes, chaqueta, pantalón, botas, protectores y prenda reflectiva', ancla: 'tema2-3' },
        { titulo: 'El acompañante', ancla: 'tema2-4' },
      ] },
    { id: 'tema3',        titulo: 'Factores de riesgo y autocuidado del motociclista', tipo: 'tema',
      secciones: [
        { titulo: 'El factor humano', ancla: 'tema3-1' },
        { titulo: 'Factores climáticos', ancla: 'tema3-2' },
        { titulo: 'Estado de la vía', ancla: 'tema3-3' },
      ] },
    { id: 'tema4',        titulo: 'Conducción defensiva y actuación ante emergencias', tipo: 'tema',
      secciones: [
        { titulo: 'Conducción defensiva en el tránsito y distancia de seguridad', ancla: 'tema4-1' },
        { titulo: 'Fallas en ruta: pinchazo, reventón y aceleración inesperada', ancla: 'tema4-2' },
        { titulo: 'Qué hacer si ocurre un siniestro vial', ancla: 'tema4-3' },
      ] },
    /* Cierre: pantalla especial sin número, en el orden del Word (tras el tema 4; arquitecto 2026-12-01) */
    { id: 'conclusion',   titulo: 'Cierre',                        tipo: 'especial' },
    { id: 'evaluacion',   titulo: 'Evaluación',                    tipo: 'especial' },
    { id: 'glosario',     titulo: 'Glosario',                      tipo: 'especial' },
    { id: 'referencias',  titulo: 'Referencias',                   tipo: 'especial' },
  ],
  /* Glosario: la tabla del DI («Glosario del curso»), literal y en su orden */
  glosario: [
    { letra: 'A', termino: 'Acompañante',
      definicion: 'Persona que viaja con el conductor de un vehículo automotor (Ley 769 de 2002, art. 2). En la moto se permite un solo acompañante.' },
    { letra: 'A', termino: 'Actor vial',
      definicion: 'Toda persona que asume un rol determinado para hacer uso de las vías: peatón, pasajero, conductor, motociclista, ciclista o acompañante, entre otros.' },
    { letra: 'A', termino: 'Adelantamiento',
      definicion: 'Maniobra mediante la cual un vehículo se pone delante de otro vehículo que lo antecede en el mismo carril de una calzada (Ley 769 de 2002, art. 2).' },
    { letra: 'A', termino: 'Alcoholemia',
      definicion: 'Concentración de alcohol etílico en la sangre, medida en miligramos de etanol por cada 100 mililitros de sangre total.' },
    { letra: 'B', termino: 'Berma',
      definicion: 'Parte de la vía destinada al soporte lateral de la calzada, para el tránsito de peatones y semovientes y, ocasionalmente, para el estacionamiento de vehículos y el tránsito de vehículos de emergencia (Ley 769 de 2002, art. 2).' },
    { letra: 'C', termino: 'Carril',
      definicion: 'Parte de la calzada destinada al tránsito de una sola fila de vehículos (Ley 769 de 2002, art. 2).' },
    { letra: 'C', termino: 'Casco',
      definicion: 'Pieza que cubre la cabeza, especialmente diseñada para proteger contra golpes, sin impedir la visión periférica adecuada (Ley 769 de 2002, art. 2).' },
    { letra: 'C', termino: 'Cinetosis',
      definicion: 'Sensibilidad al movimiento que puede presentarse en la realidad virtual, con mareo, náuseas o vómito.' },
    { letra: 'C', termino: 'Conducción defensiva',
      definicion: 'Forma de conducir que anticipa los errores de los demás y las condiciones de la vía, y deja margen para reaccionar a tiempo.' },
    { letra: 'D', termino: 'Distancia de seguimiento',
      definicion: 'Espacio con el vehículo de adelante, que permite detenerse si este frena de golpe. Como regla práctica, se recomiendan al menos 3 segundos.' },
    { letra: 'E', termino: 'Elementos de protección personal (EPP)',
      definicion: 'Elementos que usa el motociclista para protegerse contra impactos y abrasión, y para ser visto: casco, guantes, chaqueta, pantalón, botas, protectores y prenda reflectiva.' },
    { letra: 'E', termino: 'Embriaguez',
      definicion: 'Estado de alteración transitoria de las condiciones físicas y mentales, causado por intoxicación aguda, que no permite una adecuada realización de actividades de riesgo (Ley 769 de 2002, art. 2).' },
    { letra: 'G', termino: 'Glorieta',
      definicion: 'Intersección donde no hay cruces directos, sino maniobras de entrecruzamiento y movimientos alrededor de una isleta o plazoleta central (Ley 769 de 2002, art. 2).' },
    { letra: 'G', termino: 'Grado de alcoholemia',
      definicion: 'Rango de alcohol en la sangre que fija la Ley 1696 de 2013 para graduar las sanciones, desde el grado cero (20 a 39 mg de etanol por cada 100 ml de sangre) hasta el tercer grado (150 mg o más).' },
    { letra: 'H', termino: 'Hidroplaneo',
      definicion: 'Pérdida de contacto entre la llanta y el pavimento por una capa de agua, que hace perder la dirección y el frenado.' },
    { letra: 'I', termino: 'Informe Policial de Accidente de Tránsito (IPAT)',
      definicion: 'Documento en el que la autoridad de tránsito registra las circunstancias de un siniestro vial con personas lesionadas o fallecidas.' },
    { letra: 'I', termino: 'Inspección preoperacional',
      definicion: 'Revisión que se hace antes de cada uso para confirmar que la moto está en condiciones seguras de circular.' },
    { letra: 'L', termino: 'Licencia de conducción',
      definicion: 'Documento público, personal e intransferible que autoriza a una persona para la conducción de vehículos (Ley 769 de 2002, art. 2).' },
    { letra: 'L', termino: 'Licencia de tránsito',
      definicion: 'Documento público que identifica un vehículo automotor, acredita su propiedad e identifica a su propietario (Ley 769 de 2002, art. 2).' },
    { letra: 'L', termino: 'Línea continua',
      definicion: 'Marca vial que prohíbe adelantar.' },
    { letra: 'L', termino: 'Línea discontinua',
      definicion: 'Marca vial que permite adelantar cuando la maniobra es segura.' },
    { letra: 'M', termino: 'Microsueño',
      definicion: 'Episodio breve e involuntario de sueño, causado por la fatiga, durante el cual el conductor pierde el control del vehículo.' },
    { letra: 'M', termino: 'Motocicleta',
      definicion: 'Vehículo automotor de dos ruedas en línea, con capacidad para el conductor y un acompañante (Ley 769 de 2002, art. 2).' },
    { letra: 'P', termino: 'Peatón',
      definicion: 'Persona que transita a pie por una vía (Ley 769 de 2002, art. 2).' },
    { letra: 'P', termino: 'Peligro',
      definicion: 'Fuente de daño que existe por sí misma, haya o no alguien expuesto a ella, como un hueco en la vía o el pavimento mojado.' },
    { letra: 'P', termino: 'Plan Estratégico de Seguridad Vial (PESV)',
      definicion: 'Instrumento de gestión de una organización para prevenir siniestros viales, obligatorio para quienes tienen una flota superior a diez vehículos o contratan o administran conductores (Ley 1503 de 2011, art. 12, modificado por el Decreto Ley 2106 de 2019, art. 110).' },
    { letra: 'P', termino: 'Proteger, Avisar y Socorrer (PAS)',
      definicion: 'Secuencia de actuación después de un siniestro vial: proteger la escena, avisar a las líneas de emergencia y socorrer a las víctimas sin moverlas.' },
    { letra: 'P', termino: 'Punto ciego',
      definicion: 'Zona alrededor de un vehículo que su conductor no alcanza a ver, ni directamente ni por los espejos.' },
    { letra: 'R', termino: 'Revisión técnico-mecánica',
      definicion: 'Revisión periódica que verifica las condiciones mecánicas y de emisiones del vehículo.' },
    { letra: 'R', termino: 'Riesgo',
      definicion: 'Combinación entre la probabilidad de que un peligro termine en un siniestro y la gravedad de lo que puede pasar.' },
    { letra: 'S', termino: 'Seguridad vial',
      definicion: 'Conjunto de acciones y medidas orientadas a prevenir los siniestros de tránsito o a disminuir sus efectos, para proteger la vida de los usuarios de las vías.' },
    { letra: 'S', termino: 'Semáforo',
      definicion: 'Dispositivo electromagnético o electrónico para regular el tránsito de vehículos y peatones mediante el uso de señales luminosas (Ley 769 de 2002, art. 2).' },
    { letra: 'S', termino: 'Señal de tránsito',
      definicion: 'Dispositivo físico o marca especial, preventiva, reglamentaria o informativa, que indica la forma correcta como deben transitar los usuarios de las vías (Ley 769 de 2002, art. 2).' },
    { letra: 'S', termino: 'Siniestro vial',
      definicion: 'Evento de tránsito que vincula causas, consecuencias y responsabilidades; el término reconoce que sus causas son prevenibles.' },
    { letra: 'S', termino: 'SOAT',
      definicion: 'Seguro obligatorio de accidentes de tránsito, que cubre a las víctimas de un siniestro vial.' },
    { letra: 'U', termino: 'Unidad de Valor Básico (UVB)',
      definicion: 'Unidad que fija la Ley 2294 de 2023 (art. 313) para liquidar multas, sanciones y tarifas que antes se expresaban en salarios mínimos.' },
    { letra: 'V', termino: 'Vía',
      definicion: 'Zona de uso público o privado, abierta al público, destinada al tránsito de vehículos, personas y animales (Ley 769 de 2002, art. 2).' },
    { letra: 'V', termino: 'Vía de escape',
      definicion: 'Espacio libre adelante y a los lados de la moto que permite esquivar si un vehículo frena, gira o abre una puerta de improviso.' },
    { letra: 'Z', termino: 'Zona escolar',
      definicion: 'Parte de la vía situada frente a un establecimiento de enseñanza, que se extiende 50 metros al frente y a los lados de sus límites (Ley 769 de 2002, art. 2).' },
  ],
  referencias: [], creditos: [],
};
