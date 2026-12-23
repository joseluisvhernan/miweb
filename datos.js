/*
  ================================================================
   TU PORTAFOLIO
   Este es el único archivo que necesitas editar.
   Cambia solo el texto entre comillas "..." y respeta las comas.
  ================================================================
*/
window.PORTAFOLIO = {
  // false = se ven solo los proyectos con imágenes (así se publica).
  // true  = ayuda para añadir: muestra los huecos y qué imagen falta.
  mostrarGuias: false,

  nombre: "José Luis Valdés Hernández",
  nombreCorto: "José Luis Valdés", // barra superior

  // Si ejerces en Quebec: "Arquitecto" solo pueden usarlo los miembros del OAQ.
  profesion: "Arquitecto · Diseñador 3D",

  titular: "¿Necesitas una pieza personalizada?",
  subtitulo: "Servicio de modelado 3D CAD",
  presentacion: "Arquitecto y diseñador 3D con varios años de experiencia trabajando para empresas y como freelancer.",

  // Proyectos de los círculos de la portada (por su "id"). El cuarto va en el centro.
  portada: ["auto-carreras", "tren-navidad", "caja-tocadiscos", "casa-nube", "letrero-kulkiuts", "llavero-manzana", "medalleros"],

  sobreMi: [
    "Soy José Luis Valdés Hernández, arquitecto y diseñador 3D. Tengo varios años de experiencia trabajando para empresas y como freelancer.",
    "Modelo en Fusion 360 piezas pensadas para imprimirse en 3D: juguetes, cajas, letreros, medalleros y piezas de producto. Mi formación en arquitectura marca cómo miro cada proyecto: proporción, escala y función.",
  ],

  // Deja "" para no mostrarlo.
  ubicacion: "",       // ej. "Ciudad, País"
  disponibilidad: "",  // ej. "Disponible para encargos"

  // Solo se muestra lo que rellenes. Todo lo que pongas será público.
  contacto: {
    correo: "",        // ej. "nombre@correo.com"
    whatsapp: "+53 59302674", // con código de país
    linkedin: "",      // enlace completo: "https://..."
    instagram: "",
    behance: "",
    printables: "",
    github: "https://github.com/joseluisvhernan",
  },

  herramientas: ["Fusion 360", "Bambu Studio"], // añade las que uses, ej. "AutoCAD"

  // "icono" puede ser: pieza, mecanica, planos o maqueta.
  servicios: [
    { icono: "pieza", titulo: "Piezas personalizadas", texto: "Juguetes, regalos, letreros, llaveros y medalleros a tu medida." },
    { icono: "mecanica", titulo: "Piezas mecánicas", texto: "Soportes, carcasas y piezas técnicas modeladas en CAD." },
    { icono: "planos", titulo: "Planos arquitectónicos", texto: "Plantas, alzados y secciones de tu proyecto." },
    { icono: "maqueta", titulo: "Maquetas", texto: "Modelos de arquitectura a escala, preparados para imprimir." },
  ],

  proceso: [
    { titulo: "Idea y medidas", texto: "Qué debe resolver la pieza, dónde va y qué dimensiones la limitan." },
    { titulo: "Modelado", texto: "Diseño en CAD y revisión de proporciones y encajes." },
    { titulo: "Preparación", texto: "Ajuste de espesores y tolerancias y exportación para imprimir." },
    { titulo: "Prototipo", texto: "Prueba impresa, correcciones y versión final." },
  ],

  /*
    PROYECTOS
    Las imágenes van en la carpeta  imagenes/<id>/  con los nombres
    1, 2, 3...  (jpg, png o webp). La 1 es la portada.
    "descripcion": cada línea entre comillas es un párrafo.
    "piezas": las imágenes van en  imagenes/<id>/piezas/

    Para añadir un proyecto: crea su carpeta, copia un bloque { ... }, pégalo y cambia el "id"
    (el mismo nombre que la carpeta, sin espacios ni acentos).
    Los filtros salen solos de la "categoria" de cada proyecto.
    El orden de esta lista es el orden en la página; el primero sale grande.
    En "ficha", lo que dejes vacío no se muestra.
  */
  proyectos: [
    {
      id: "casa-nube",
      titulo: "Casa Nube",
      categoria: "Juguetes y regalos",
      año: "",
      descripcion: [
        "Una casita en forma de nube que se abre como un estuche: por fuera tiene puerta arqueada y dos ventanas redondas; por dentro, una habitación en miniatura.",
        "La tapa gira sobre bisagras y muestra un cielo nocturno con luna, estrellas y nubes en relieve. Abajo, sobre el piso de tablas, van los muebles, que repiten la forma de nube.",
      ],
      ficha: { "Incluye": "Estuche abatible y mobiliario", "Material": "", "Dimensiones": "", "Programas": "Fusion 360" },
      piezas: [
        { imagen: "habitacion.jpg", nombre: "Habitación", texto: "Interior con piso de tablas, ventanas y puerta al frente." },
        { imagen: "tapa-cielo.jpg", nombre: "Tapa con cielo nocturno", texto: "Luna, estrellas y nubes en relieve sobre azul." },
        { imagen: "cama.jpg", nombre: "Cama", texto: "Cabecera y piecera de nube, con almohada y cobija." },
        { imagen: "mesa-sillas.jpg", nombre: "Mesa y sillas", texto: "Mesa en forma de nube y cuatro sillas a juego." },
        { imagen: "estanteria.jpg", nombre: "Estantería", texto: "Mueble con forma de casita y repisas." },
        { imagen: "mesita.jpg", nombre: "Mesa de noche", texto: "Con cajón y un adorno en forma de nube." },
        { imagen: "puerta.jpg", nombre: "Puerta", texto: "Marco arqueado, hoja con textura de madera y pestillo." },
      ],
    },
    {
      id: "auto-carreras",
      titulo: "Auto de carreras",
      categoria: "Juguetes y regalos",
      año: "",
      descripcion: [
        "Auto de carreras de juguete con alerones delantero y trasero, cabina con volante y un personaje al mando.",
        "Se arma con piezas independientes: en Bambu Studio, la carrocería, las ruedas y la tapa van en placas distintas para imprimirlas por separado y combinar colores.",
      ],
      ficha: { "Material": "", "Dimensiones": "", "Programas": "Fusion 360 · Bambu Studio" },
      piezas: [
        { imagen: "carroceria.jpg", nombre: "Carrocería", texto: "Cuerpo con alerones, ejes y cabina." },
        { imagen: "ruedas.jpg", nombre: "Ruedas", texto: "Cuatro ruedas independientes con surcos." },
        { imagen: "tapa.jpg", nombre: "Tapa", texto: "Pieza plana con pestaña, en placa aparte." },
        { imagen: "piloto.jpg", nombre: "Piloto", texto: "Personaje sentado frente al volante." },
        { imagen: "aleron.jpg", nombre: "Alerón trasero", texto: "Plano superior elevado sobre la carrocería." },
        { imagen: "ranura.jpg", nombre: "Ranura superior", texto: "Abertura alargada detrás de la cabina." },
      ],
    },
    {
      id: "tren-navidad",
      titulo: "Tren navideño con cajones",
      categoria: "Juguetes y regalos",
      año: "",
      descripcion: [
        "Un tren de Navidad que además guarda sorpresas: la locomotora tira de dos vagones que funcionan como cajoneras.",
        "Caldera con aros dorados, chimenea, cabina con ventanas, quitapiedras, ruedas de radios con biela y techos con borde de nieve.",
      ],
      ficha: { "Uso": "Decoración navideña con cajones", "Material": "", "Dimensiones": "", "Programas": "Fusion 360" },
      piezas: [
        { imagen: "locomotora.jpg", nombre: "Locomotora", texto: "Caldera con aros, chimenea, cabina y quitapiedras." },
        { imagen: "vagon-6.jpg", nombre: "Vagón de seis cajones", texto: "Cajones iguales con tirador en media luna." },
        { imagen: "vagon-2.jpg", nombre: "Vagón de dos cajones", texto: "Uno pequeño arriba y otro grande abajo." },
        { imagen: "ruedas.jpg", nombre: "Ruedas y biela", texto: "Ruedas de radios unidas por una biela." },
      ],
    },
    {
      id: "caja-tocadiscos",
      titulo: "Caja tocadiscos",
      categoria: "Juguetes y regalos",
      año: "",
      descripcion: [
        "Una caja que al abrirse revela un tocadiscos en miniatura: el disco tiene forma de corazón y lo acompañan un brazo, tres perillas y una rejilla de sonido.",
        "Cerrada, la tapa luce un gramófono grabado entre ramas de laurel, y el frente repite el motivo del corazón.",
      ],
      ficha: { "Material": "", "Dimensiones": "", "Programas": "Fusion 360" },
      piezas: [
        { imagen: "disco.jpg", nombre: "Disco y brazo", texto: "Plato en forma de corazón y brazo con su soporte." },
        { imagen: "mandos.jpg", nombre: "Perillas y rejilla", texto: "Mandos en relieve y perforaciones tipo altavoz." },
        { imagen: "bisagra.jpg", nombre: "Bisagra", texto: "Une la tapa con la base para abrir y cerrar." },
        { imagen: "grabado.jpg", nombre: "Grabado de la tapa", texto: "Gramófono, laureles y corazón." },
      ],
    },
    {
      id: "letrero-kulkiuts",
      titulo: "Letrero Kul Kiuts",
      categoria: "Personalizados",
      año: "",
      descripcion: [
        "Diseño en relieve para Kul Kiuts: un emblema circular con el nombre, un arcoíris, nubes con caritas, corazones y destellos.",
        "Para imprimirlo en varios colores, las letras, los arcos y las nubes se separan en placas distintas en Bambu Studio y luego se arma el letrero.",
      ],
      ficha: { "Material": "", "Dimensiones": "", "Programas": "Fusion 360 · Bambu Studio" },
      piezas: [
        { imagen: "letras.jpg", nombre: "Letras", texto: "Volumen propio y un color por grupo." },
        { imagen: "arcos.jpg", nombre: "Arcos del arcoíris", texto: "Arcos sueltos que se unen para formarlo." },
        { imagen: "nubes.jpg", nombre: "Nubes con caritas", texto: "Cada nube con su propia expresión." },
      ],
    },
    {
      id: "medalleros",
      titulo: "Medalleros de tenis de mesa",
      categoria: "Personalizados",
      año: "",
      descripcion: [
        "Colgadores de medallas con la silueta de un jugador o una jugadora en pleno golpe, sobre una base con ganchos.",
        "Dos perforaciones permiten fijarlos a la pared. Hay tres variantes, con texto en inglés o en español.",
      ],
      ficha: { "Variantes": "3", "Material": "", "Dimensiones": "", "Programas": "Fusion 360 · Bambu Studio" },
      piezas: [
        { imagen: "silueta.jpg", nombre: "Silueta", texto: "Detalles finos: coleta, raqueta, pelota y trayectoria." },
        { imagen: "ganchos.jpg", nombre: "Ganchos y fijación", texto: "Ganchos para las cintas y dos agujeros para tornillos." },
      ],
    },
    {
      id: "llavero-manzana",
      titulo: "Llavero manzana",
      categoria: "Personalizados",
      año: "",
      descripcion: [
        "Llavero cuadrado de esquinas redondeadas, con argolla y cuatro campos de color que enmarcan una manzana.",
        "La manzana es una pieza independiente que encaja en el hueco del marco; debajo queda una cavidad rectangular.",
      ],
      ficha: { "Material": "", "Dimensiones": "", "Preparación": "Bambu Studio" },
      piezas: [
        { imagen: "cuerpo.jpg", nombre: "Marco con argolla", texto: "Cuatro colores alrededor de la manzana." },
        { imagen: "manzana.jpg", nombre: "Manzana", texto: "Pieza suelta, con su hoja." },
        { imagen: "cavidad.jpg", nombre: "Cavidad interior", texto: "Hueco rectangular bajo la manzana." },
      ],
    },
    {
      id: "placa-rav4",
      titulo: "Placa RAV4",
      categoria: "Personalizados",
      año: "",
      descripcion: [
        "Placa decorativa con el emblema de Toyota y las letras RAV4 sobre una base negra.",
        "Pensada para imprimirse en dos colores. En Bambu Studio va en diagonal para aprovechar toda la superficie de impresión.",
      ],
      ficha: { "Colores": "Negro y amarillo", "Material": "", "Dimensiones": "", "Preparación": "Bambu Studio" },
      piezas: [
        { imagen: "emblema.jpg", nombre: "Emblema", texto: "Logotipo en negro sobre panel amarillo." },
        { imagen: "letras.jpg", nombre: "Letras con contorno", texto: "Un trazo amarillo fino dibuja cada carácter." },
      ],
    },
    {
      id: "rifle",
      titulo: "Modelo de rifle clásico",
      categoria: "Réplicas",
      año: "",
      descripcion: [
        "Modelo 3D de un rifle de cerrojo clásico, con culata y guardamanos en tono madera y partes metálicas en negro.",
        "Reproduce detalles como el cerrojo con su manilla, el guardamonte, la mira, las abrazaderas y la varilla bajo el cañón.",
      ],
      ficha: { "Material": "", "Dimensiones": "", "Preparación": "Bambu Studio" },
      piezas: [
        { imagen: "culata.jpg", nombre: "Culata", texto: "Forma continua en tono madera." },
        { imagen: "cerrojo.jpg", nombre: "Cerrojo y guardamonte", texto: "Manilla con bola y aro del gatillo." },
        { imagen: "mira.jpg", nombre: "Mira", texto: "Detalle sobre la parte superior." },
        { imagen: "canon.jpg", nombre: "Cañón y abrazaderas", texto: "Anillos que sujetan el cañón al guardamanos." },
      ],
    },
    {
      id: "suela",
      titulo: "Suela de calzado",
      categoria: "Producto",
      año: "",
      descripcion: [
        "Modelado de una suela con su dibujo de agarre en relieve y un borde elevado en el talón.",
        "El corte longitudinal muestra cómo cambia el espesor a lo largo de la pieza.",
      ],
      ficha: { "Material": "", "Dimensiones": "", "Programas": "Fusion 360" },
      piezas: [
        { imagen: "delantera.jpg", nombre: "Dibujo delantero", texto: "Tacos cortos repartidos para el agarre." },
        { imagen: "talon.jpg", nombre: "Talón", texto: "Patrón propio en la zona de apoyo." },
        { imagen: "perfil.jpg", nombre: "Perfil en sección", texto: "Espesor variable y borde posterior." },
      ],
    },
    {
      id: "base-encajada",
      titulo: "Base con piezas encajadas",
      categoria: "Producto",
      año: "",
      descripcion: [
        "Conjunto de tres piezas: una base con lengüetas curvas en los laterales, una placa encajada en ella y un bloque vertical centrado.",
      ],
      ficha: { "Material": "", "Dimensiones": "", "Programas": "Fusion 360" },
      piezas: [],
    },
  ],
};
