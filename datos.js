/*
  ================================================================
   TU PORTAFOLIO
   Este es el único archivo que necesitas editar.
   Cambia solo el texto entre comillas "..." y respeta las comas.
  ================================================================
*/
window.PORTAFOLIO = {
  // false = se ven solo los proyectos con imágenes (así se publica).
  // true  = ayuda para añadir: muestra los huecos y qué imagen va en cada uno.
  mostrarGuias: false,

  nombre: "Jose Luis Valdes",

  // Si ejerces en Quebec: "Arquitecto" solo pueden usarlo los miembros del OAQ.
  profesion: "Arquitecto · Diseñador 3D",

  titular: "Del plano a la pieza.",
  presentacion: "Arquitectura y modelado 3D en Fusion 360, con piezas pensadas para imprimirse.",

  sobreMi: [
    "Modelo en Fusion 360 objetos pensados para impresión 3D: juguetes, cajas, letreros, medalleros y piezas de producto.",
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

  herramientas: ["Fusion 360", "Bambu Studio"], // añade las que uses, ej. "AutoCAD"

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
    1, 2, 3...  (jpg, png o webp). La 1 es la portada.

    Para añadir un proyecto: crea su carpeta, copia un bloque { ... }, pégalo y cambia el "id"
    (el mismo nombre que la carpeta, sin espacios ni acentos).
    Los filtros de arriba salen solos de la "categoria" de cada proyecto.
    El orden de esta lista es el orden en la página.
    En "ficha", lo que dejes vacío no se muestra.
  */
  proyectos: [
    {
      id: "casa-nube",
      titulo: "Casa Nube",
      categoria: "Juguetes y regalos",
      año: "",
      descripcion: "Casita de juguete en forma de nube que se abre como un estuche. Dentro hay una habitación en miniatura con cama, mesa, sillas, estantería y mesita; la tapa es un cielo nocturno con luna, estrellas y nubes.",
      ficha: { "Incluye": "Casa abatible y mobiliario", "Material": "", "Dimensiones": "", "Programas": "Fusion 360" },
    },
    {
      id: "tren-navidad",
      titulo: "Tren navideño con cajones",
      categoria: "Juguetes y regalos",
      año: "",
      descripcion: "Tren formado por una locomotora y dos vagones que hacen de cajonera, con cajones de distintos tamaños para guardar pequeñas sorpresas. Rojo, dorado y techos con borde de nieve para ambientar la Navidad.",
      ficha: { "Uso": "Decoración navideña", "Material": "", "Dimensiones": "", "Programas": "Fusion 360" },
    },
    {
      id: "caja-tocadiscos",
      titulo: "Caja tocadiscos",
      categoria: "Juguetes y regalos",
      año: "",
      descripcion: "Caja con bisagra que al abrirse muestra un tocadiscos en miniatura, con disco en forma de corazón, brazo, perillas y rejilla de sonido. Un gramófono entre laureles decora la tapa.",
      ficha: { "Material": "", "Dimensiones": "", "Programas": "Fusion 360" },
    },
    {
      id: "letrero-kulkiuts",
      titulo: "Letrero Kul Kiuts",
      categoria: "Personalizados",
      año: "",
      descripcion: "Diseño en relieve para Kul Kiuts: un emblema circular con arcoíris, nubes y corazones, y las piezas del letrero (letras, arcos y nubes) separadas por color en Bambu Studio para imprimirlas y armarlo.",
      ficha: { "Material": "", "Dimensiones": "", "Programas": "Fusion 360 · Bambu Studio" },
    },
    {
      id: "medalleros",
      titulo: "Medalleros de tenis de mesa",
      categoria: "Personalizados",
      año: "",
      descripcion: "Colgadores de medallas con la silueta de un jugador o una jugadora, ganchos para las cintas y dos perforaciones para fijarlos a la pared. Tres variantes, en inglés y en español.",
      ficha: { "Variantes": "3", "Material": "", "Dimensiones": "", "Programas": "Fusion 360 · Bambu Studio" },
    },
    {
      id: "suela",
      titulo: "Suela de calzado",
      categoria: "Producto",
      año: "",
      descripcion: "Modelado de una suela con su dibujo de agarre en relieve. El corte longitudinal muestra el perfil y cómo varía el espesor a lo largo de la pieza.",
      ficha: { "Material": "", "Dimensiones": "", "Programas": "Fusion 360" },
    },
    {
      id: "base-encajada",
      titulo: "Base con piezas encajadas",
      categoria: "Producto",
      año: "",
      descripcion: "Conjunto de tres piezas: una base con lengüetas curvas en los laterales, una placa encajada en ella y un bloque vertical centrado.",
      ficha: { "Material": "", "Dimensiones": "", "Programas": "Fusion 360" },
    },
  ],
};
