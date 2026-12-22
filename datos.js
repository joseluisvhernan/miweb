/*
  ================================================================
   TU PORTAFOLIO
   Este es el único archivo que necesitas editar.
   Cambia solo el texto entre comillas "..." y respeta las comas.
  ================================================================
*/
window.PORTAFOLIO = {
  // true  = mientras lo preparas: se ven los huecos y qué imagen va en cada uno.
  // false = para publicarlo: se ocultan los huecos y los proyectos sin imágenes.
  mostrarGuias: true,

  nombre: "Jose Luis Valdes",

  // Si ejerces en Quebec: "Arquitecto" solo pueden usarlo los miembros del OAQ.
  profesion: "Arquitecto · Diseñador 3D",

  titular: "Del plano a la pieza.",
  presentacion: "Arquitectura y modelado 3D en Fusion 360, con piezas pensadas para imprimirse.",

  sobreMi: [
    "Modelo en Fusion 360 objetos y piezas pensados para impresión 3D.",
    "Mi formación en arquitectura marca cómo miro cada proyecto: proporción, escala y función. En el diseño 3D la aplico para que cada idea se pueda fabricar.",
  ],

  // Deja "" para no mostrarlo.
  ubicacion: "",       // ej. "Ciudad, País"
  disponibilidad: "",  // ej. "Disponible para encargos"

  // Solo se muestra lo que rellenes. Todo lo que pongas será público.
  contacto: {
    correo: "",        // ej. "nombre@correo.com"
    whatsapp: "",      // número con código de país, solo cifras
    linkedin: "",      // enlace completo: "https://..."
    instagram: "",
    behance: "",
    printables: "",
    github: "https://github.com/joseluisvhernan",
  },

  herramientas: ["Fusion 360"], // añade otras, ej. ["Fusion 360", "AutoCAD"]

  especialidades: [
    { titulo: "Arquitectura", texto: "Proyectos pensados desde el espacio, la escala y el uso." },
    { titulo: "Modelado en Fusion 360", texto: "Modelos precisos, con medidas reales y fáciles de ajustar." },
    { titulo: "Diseño para impresión 3D", texto: "Piezas preparadas para fabricarse: espesores, tolerancias y orientación." },
  ],

  proceso: [
    { titulo: "Idea y medidas", texto: "Qué debe resolver la pieza, dónde va y qué dimensiones la limitan." },
    { titulo: "Modelado", texto: "Diseño en Fusion 360 y revisión de proporciones y encajes." },
    { titulo: "Preparación", texto: "Ajuste de espesores y tolerancias y exportación para imprimir." },
    { titulo: "Prototipo", texto: "Prueba impresa, correcciones y versión final." },
  ],

  /*
    PROYECTOS
    Las imágenes van en la carpeta  imagenes/<id>/  con los nombres
    1, 2, 3...  (jpg, png o webp). La 1 es la portada. No hay que tocar nada más.

    Para añadir un proyecto: copia un bloque { ... }, pégalo y cambia el "id".
    Los filtros de arriba salen solos de la "categoria" de cada proyecto.
    En "ficha", lo que dejes vacío no se muestra.
  */
  proyectos: [
    {
      id: "proyecto-01",
      titulo: "",       // nombre del proyecto
      categoria: "Arquitectura",
      año: "",
      descripcion: "",  // 2 o 3 líneas: el problema, tu solución y el resultado
      ficha: { "Mi rol": "", "Ubicación": "", "Superficie": "", "Programas": "" },
    },
    {
      id: "proyecto-02",
      titulo: "",
      categoria: "Impresión 3D",
      año: "",
      descripcion: "",
      ficha: { "Material": "", "Dimensiones": "", "Tipo de impresión": "", "Programas": "Fusion 360" },
    },
    {
      id: "proyecto-03",
      titulo: "",
      categoria: "Arquitectura",
      año: "",
      descripcion: "",
      ficha: { "Mi rol": "", "Ubicación": "", "Superficie": "", "Programas": "" },
    },
    {
      id: "proyecto-04",
      titulo: "",
      categoria: "Impresión 3D",
      año: "",
      descripcion: "",
      ficha: { "Material": "", "Dimensiones": "", "Tipo de impresión": "", "Programas": "Fusion 360" },
    },
    {
      id: "proyecto-05",
      titulo: "",
      categoria: "Arquitectura",
      año: "",
      descripcion: "",
      ficha: { "Mi rol": "", "Ubicación": "", "Superficie": "", "Programas": "" },
    },
    {
      id: "proyecto-06",
      titulo: "",
      categoria: "Impresión 3D",
      año: "",
      descripcion: "",
      ficha: { "Material": "", "Dimensiones": "", "Tipo de impresión": "", "Programas": "Fusion 360" },
    },
  ],
};
