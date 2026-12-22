/* Construye la página a partir de datos.js. No necesitas editar este archivo. */
(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const datos = window.PORTAFOLIO;

  if (!datos) {
    const aviso = $("aviso-error");
    aviso.textContent = window.ERROR_DATOS
      ? `Hay un error en datos.js, cerca de la línea ${window.ERROR_DATOS}. Revisa las comillas y las comas.`
      : "No se pudo leer datos.js. Revisa las comillas y las comas.";
    aviso.hidden = false;
    return;
  }

  const guias = datos.mostrarGuias === true;
  const proyectos = datos.proyectos || [];

  function crear(etiqueta, atributos = {}, ...hijos) {
    const nodo = document.createElement(etiqueta);
    for (const [nombre, valor] of Object.entries(atributos)) {
      if (valor === undefined || valor === null || valor === "") {
        if (nombre === "alt") nodo.alt = "";
        continue;
      }
      if (nombre === "texto") nodo.textContent = valor;
      else nodo.setAttribute(nombre, valor);
    }
    nodo.append(...hijos.filter(Boolean));
    return nodo;
  }

  /* ---------- Imágenes ---------- */

  const EXTENSIONES = ["jpg", "png", "jpeg", "webp", "JPG", "PNG"];

  const existe = (url) =>
    new Promise((resolver) => {
      const imagen = new Image();
      imagen.onload = () => resolver(url);
      imagen.onerror = () => resolver(null);
      imagen.src = url;
    });

  // Busca "base.jpg", "base.png", etc. y devuelve la primera que exista.
  async function buscar(base) {
    for (const extension of EXTENSIONES) {
      const url = await existe(`${base}.${extension}`);
      if (url) return url;
    }
    return null;
  }

  const carpeta = (p) => `imagenes/${encodeURIComponent(p.id)}`;
  const listaPropia = (p) => (p.imagenes || []).map((n) => `${carpeta(p)}/${encodeURIComponent(n)}`);

  async function portadaDe(p) {
    const lista = listaPropia(p);
    if (!lista.length) return buscar(`${carpeta(p)}/1`);
    return (await Promise.all(lista.map(existe))).find(Boolean) || null;
  }

  const galerias = new Map();
  function galeriaDe(p) {
    if (!galerias.has(p.id)) galerias.set(p.id, cargarGaleria(p));
    return galerias.get(p.id);
  }

  async function cargarGaleria(p) {
    const lista = listaPropia(p);
    if (lista.length) return (await Promise.all(lista.map(existe))).filter(Boolean);
    const encontradas = [];
    for (let n = 1; n <= 40; n++) {
      const url = await buscar(`${carpeta(p)}/${n}`);
      if (!url) break;
      encontradas.push(url);
    }
    return encontradas;
  }

  function hueco(ruta) {
    const caja = crear("div", { class: "hueco" });
    caja.innerHTML =
      '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5 41 14.500v19L24 43 7 33.500v-19z"/><path fill="none" d="M7 14.500 24 24l17-9.500M24 24v19"/></svg>';
    if (guias) caja.append(crear("code", { texto: ruta }));
    return caja;
  }

  /* ---------- Textos ---------- */

  for (const nodo of document.querySelectorAll("[data-campo]")) {
    const valor = datos[nodo.dataset.campo];
    nodo.textContent = valor || "";
    nodo.hidden = !valor;
  }
  document.title = [datos.nombre, datos.profesion].filter(Boolean).join(" · ");
  $("anio").textContent = new Date().getFullYear();

  const detalles = [datos.ubicacion, datos.disponibilidad].filter(Boolean).join(" · ");
  $("detalles").textContent = detalles;
  $("detalles").hidden = !detalles;

  function lista(destino, elementos) {
    for (const e of elementos || []) {
      $(destino).append(crear("li", {}, crear("h3", { texto: e.titulo }), crear("p", { texto: e.texto })));
    }
    $(destino).closest("section").hidden = !(elementos || []).length;
  }
  lista("especialidades", datos.especialidades);
  lista("proceso", datos.proceso);

  for (const parrafo of datos.sobreMi || []) $("sobre-texto").append(crear("p", { texto: parrafo }));
  for (const nombre of datos.herramientas || []) $("herramientas").append(crear("li", { texto: nombre }));

  /* ---------- Portada y foto ---------- */

  const visual = $("visual-portada");
  visual.append(dibujo());
  buscar("imagenes/portada").then((url) => {
    if (url) visual.replaceChildren(crear("img", { src: url, alt: `Trabajo destacado de ${datos.nombre}` }));
  });

  const foto = $("foto");
  foto.append(hueco("imagenes/foto.jpg"));
  foto.hidden = !guias;
  $("sobre").classList.toggle("sin-foto", !guias);
  buscar("imagenes/foto").then((url) => {
    if (!url) return;
    foto.replaceChildren(crear("img", { src: url, alt: datos.nombre }));
    foto.hidden = false;
    $("sobre").classList.remove("sin-foto");
  });

  /* ---------- Contacto ---------- */

  const contacto = datos.contacto || {};
  const cifras = String(contacto.whatsapp || "").replace(/\D/g, "");
  const sinProtocolo = (url) => String(url || "").replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  const canales = [
    ["Correo", contacto.correo && `mailto:${contacto.correo}`, contacto.correo],
    ["WhatsApp", cifras && `https://wa.me/${cifras}`, cifras && `+${String(contacto.whatsapp).trim().replace(/^\+/, "")}`],
    ["LinkedIn", contacto.linkedin],
    ["Instagram", contacto.instagram],
    ["Behance", contacto.behance],
    ["Printables", contacto.printables],
    ["GitHub", contacto.github],
  ].filter(([, enlace]) => enlace);

  for (const [nombre, enlace, texto] of canales) {
    const a = crear("a", { href: enlace }, crear("strong", { texto: nombre }), crear("span", { texto: texto || sinProtocolo(enlace) }));
    $("canales").append(crear("li", {}, a));
  }
  $("nota-contacto").hidden = !guias || canales.some(([nombre]) => nombre !== "GitHub");

  /* ---------- Proyectos ---------- */

  const tarjetas = proyectos.map((p) => {
    const marco = crear("div", { class: "marco" }, hueco(`imagenes/${p.id}/1.jpg`));
    const titulo = p.titulo || "Nombre del proyecto";
    const abrirBoton = crear("button", { type: "button", "aria-haspopup": "dialog", texto: titulo });
    const numero = crear("span", { class: "numero", "aria-hidden": "true" });
    const nodo = crear(
      "li",
      { class: "proyecto" },
      marco,
      crear(
        "div",
        { class: "pie" },
        numero,
        crear("h3", {}, abrirBoton),
        crear("p", { class: "rotulo", texto: [p.categoria, p.año].filter(Boolean).join(" · ") })
      )
    );
    const tarjeta = { proyecto: p, nodo, numero, boton: abrirBoton, conImagen: false };
    abrirBoton.addEventListener("click", () => abrir(p));
    $("rejilla").append(nodo);
    return tarjeta;
  });

  let filtro = "Todos";
  let clavesFiltro = "";
  let pendientes = tarjetas.length;

  function actualizar() {
    const disponibles = tarjetas.filter((t) => guias || t.conImagen);
    disponibles.forEach((t, i) => {
      t.numero.textContent = String(i + 1).padStart(2, "0");
      if (!guias && !t.proyecto.titulo) t.boton.textContent = `Proyecto ${t.numero.textContent}`;
    });

    const categorias = [...new Set(disponibles.map((t) => t.proyecto.categoria).filter(Boolean))];
    if (filtro !== "Todos" && !categorias.includes(filtro)) filtro = "Todos";

    if (categorias.join("|") !== clavesFiltro) {
      clavesFiltro = categorias.join("|");
      const opciones = categorias.length > 1 ? ["Todos", ...categorias] : [];
      $("filtros").replaceChildren(
        ...opciones.map((nombre) => {
          const boton = crear("button", { type: "button", texto: nombre });
          boton.addEventListener("click", () => {
            filtro = nombre;
            actualizar();
          });
          return boton;
        })
      );
    }
    for (const boton of $("filtros").children) boton.setAttribute("aria-pressed", String(boton.textContent === filtro));

    for (const t of tarjetas) {
      t.nodo.hidden = !disponibles.includes(t) || (filtro !== "Todos" && t.proyecto.categoria !== filtro);
    }
    $("vacio").hidden = disponibles.length > 0 || pendientes > 0;
  }

  actualizar();

  for (const t of tarjetas) {
    portadaDe(t.proyecto).then((url) => {
      pendientes -= 1;
      if (url) {
        t.conImagen = true;
        const alt = t.proyecto.titulo || `Proyecto de ${t.proyecto.categoria}`;
        t.nodo.querySelector(".marco").replaceChildren(crear("img", { src: url, alt, loading: "lazy" }));
      }
      actualizar();
    });
  }

  /* ---------- Visor de proyecto ---------- */

  const visor = $("visor");
  let actual = null;
  let fotos = [];
  let indice = 0;

  const porHash = (hash) => proyectos.find((p) => `#${encodeURIComponent(p.id)}` === hash);
  const nombreDe = (p) => tarjetas.find((t) => t.proyecto === p).boton.textContent;

  async function abrir(p, { anotarEnHistorial = true } = {}) {
    actual = p;
    fotos = [];

    $("visor-categoria").textContent = [p.categoria, p.año].filter(Boolean).join(" · ");
    $("visor-titulo").textContent = nombreDe(p);
    const descripcion = p.descripcion || (guias ? `Escribe la descripción en datos.js, en el proyecto "${p.id}".` : "");
    $("visor-descripcion").textContent = descripcion;
    $("visor-descripcion").hidden = !descripcion;

    const ficha = Object.entries(p.ficha || {}).filter(([, valor]) => valor);
    $("visor-ficha").replaceChildren(
      ...ficha.flatMap(([clave, valor]) => [crear("dt", { class: "rotulo", texto: clave }), crear("dd", { texto: valor })])
    );
    $("visor-ficha").hidden = !ficha.length;

    $("visor-imagen").replaceChildren();
    $("miniaturas").replaceChildren();
    $("visor-controles").hidden = true;

    if (!visor.open) visor.showModal();
    visor.scrollTop = 0;
    if (anotarEnHistorial) history.pushState({ proyecto: p.id }, "", `#${encodeURIComponent(p.id)}`);

    const encontradas = await galeriaDe(p);
    if (actual !== p) return;
    fotos = encontradas;

    if (!fotos.length) {
      $("visor-imagen").append(hueco(`imagenes/${p.id}/  →  1.jpg, 2.jpg, 3.jpg`));
      return;
    }
    if (fotos.length > 1) {
      $("visor-controles").hidden = false;
      fotos.forEach((url, i) => {
        const boton = crear("button", { type: "button", "aria-label": `Ver imagen ${i + 1}` }, crear("img", { src: url, alt: "" }));
        boton.addEventListener("click", () => mostrar(i));
        $("miniaturas").append(boton);
      });
    }
    mostrar(0);
  }

  function mostrar(i) {
    if (!fotos.length) return;
    indice = (i + fotos.length) % fotos.length;
    $("visor-imagen").replaceChildren(crear("img", { src: fotos[indice], alt: `${nombreDe(actual)}, imagen ${indice + 1}` }));
    $("contador").textContent = `${indice + 1} / ${fotos.length}`;
    [...$("miniaturas").children].forEach((boton, n) => boton.setAttribute("aria-current", String(n === indice)));
  }

  $("cerrar").addEventListener("click", () => visor.close());
  $("anterior").addEventListener("click", () => mostrar(indice - 1));
  $("siguiente").addEventListener("click", () => mostrar(indice + 1));

  visor.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") mostrar(indice - 1);
    if (e.key === "ArrowRight") mostrar(indice + 1);
  });

  // Deslizar con el dedo para pasar de imagen.
  let inicioX = null;
  $("visor-imagen").addEventListener("pointerdown", (e) => (inicioX = e.clientX));
  $("visor-imagen").addEventListener("pointerup", (e) => {
    if (inicioX === null) return;
    const recorrido = e.clientX - inicioX;
    inicioX = null;
    if (Math.abs(recorrido) > 45) mostrar(indice + (recorrido < 0 ? 1 : -1));
  });

  // El botón "atrás" del navegador cierra el visor, y cada proyecto tiene su enlace.
  visor.addEventListener("close", () => {
    if (history.state && history.state.proyecto) history.back();
    else if (porHash(location.hash)) history.replaceState(null, "", location.pathname + location.search);
  });
  window.addEventListener("popstate", () => {
    const p = porHash(location.hash);
    if (p) abrir(p, { anotarEnHistorial: false });
    else if (visor.open) visor.close();
  });
  if (porHash(location.hash)) abrir(porHash(location.hash), { anotarEnHistorial: false });

  /* ---------- Dibujo de la portada: una casa a medio imprimir ---------- */

  function dibujo() {
    const SVG = "http://www.w3.org/2000/svg";
    const COS = Math.cos(Math.PI / 6);
    // Medidas de la casa: ancho, fondo, alto del muro, alto del tejado, grosor y altura ya impresa.
    const W = 12, F = 8, H = 6, T = 3.5, G = 0.5, Z = 4;
    const P = (x, y, z) => [(x - y) * COS, (x + y) * 0.5 - z];

    const svg = document.createElementNS(SVG, "svg");
    svg.setAttribute("class", "dibujo");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "Dibujo técnico de una casa a medio imprimir en 3D, con sus cotas");

    const poner = (etiqueta, atributos) => {
      const nodo = document.createElementNS(SVG, etiqueta);
      for (const [k, v] of Object.entries(atributos)) nodo.setAttribute(k, v);
      svg.append(nodo);
      return nodo;
    };
    const trazo = (puntos, clase, cerrado = false, extra = {}) =>
      poner("path", {
        d: "M" + puntos.map((p) => P(...p).map((n) => n.toFixed(3)).join(" ")).join("L") + (cerrado ? "Z" : ""),
        class: clase,
        fill: "none",
        ...extra,
      });
    const texto = (x, y, contenido, giro = 0, ancla = "middle") => {
      poner("text", { x, y, "text-anchor": ancla, transform: `rotate(${giro} ${x} ${y})` }).textContent = contenido;
    };

    // Base de la impresora.
    for (let x = -3; x <= W + 3; x += 1.5) trazo([[x, -3, 0], [x, F + 3, 0]], "cama");
    for (let y = -3; y <= F + 3; y += 1.4) trazo([[-3, y, 0], [W + 3, y, 0]], "cama");

    // Caras visibles (tapan la rejilla de detrás).
    trazo([[0, 0, Z], [W, 0, Z], [W, F, Z], [0, F, Z]], "cara", true);
    trazo([[0, F, 0], [W, F, 0], [W, F, Z], [0, F, Z]], "cara", true);
    trazo([[W, 0, 0], [W, F, 0], [W, F, Z], [W, 0, Z]], "cara", true);

    // Huecos: [desde, hasta, altura inferior, altura superior].
    const frente = [[2, 4, 0, 3.4], [6, 10, 1.8, 4.6]];
    const lado = [[2.4, 5.6, 2.2, 4.8]];
    const tramos = (largo, huecos, z) => {
      const partes = [];
      let desde = 0;
      for (const [a, b, abajo, arriba] of huecos) {
        if (z > abajo && z < arriba) {
          partes.push([desde, a]);
          desde = b;
        }
      }
      partes.push([desde, largo]);
      return partes;
    };

    // Capas ya impresas.
    for (let n = 1, z = 0.25; z < Z; n++, z += 0.25) {
      const espera = { style: `--espera:${n * 70}ms` };
      for (const [a, b] of tramos(W, frente, z)) trazo([[a, F, z], [b, F, z]], "capa", false, espera);
      for (const [a, b] of tramos(F, lado, z)) trazo([[W, a, z], [W, b, z]], "capa", false, espera);
    }

    // Aristas y ventanas: continuas si ya están impresas, discontinuas si no.
    trazo([[0, F, Z], [0, F, 0], [W, F, 0], [W, 0, 0], [W, 0, Z]], "arista");
    trazo([[W, F, 0], [W, F, Z]], "arista");
    const ventana = (punto, [a, b, abajo, arriba]) => {
      const alto = Math.min(arriba, Z);
      trazo([punto(a, alto), punto(a, abajo), punto(b, abajo), punto(b, alto)], "arista");
      if (arriba > Z) trazo([punto(a, Z), punto(a, arriba), punto(b, arriba), punto(b, Z)], "fantasma");
      else trazo([punto(a, arriba), punto(b, arriba)], "arista");
    };
    frente.forEach((h) => ventana((u, z) => [u, F, z], h));
    lado.forEach((h) => ventana((u, z) => [W, u, z], h));

    // Sección de la capa que se está imprimiendo.
    const pieza = (x1, x2, y1, y2) => trazo([[x1, y1, Z], [x2, y1, Z], [x2, y2, Z], [x1, y2, Z]], "actual al-final", true);
    pieza(0, W, 0, G);
    pieza(0, G, G, F - G);
    pieza(W - G, W, G, lado[0][0]);
    pieza(W - G, W, lado[0][1], F);
    pieza(0, frente[1][0], F - G, F);
    pieza(frente[1][1], W - G, F - G, F);

    // Parte pendiente: muros y tejado.
    for (const [x, y] of [[0, 0], [0, F], [W, 0], [W, F]]) trazo([[x, y, Z], [x, y, H]], "fantasma");
    trazo([[0, 0, H], [W, 0, H], [W, F, H], [0, F, H]], "fantasma", true);
    trazo([[0, 0, H], [0, F / 2, H + T], [0, F, H]], "fantasma");
    trazo([[W, 0, H], [W, F / 2, H + T], [W, F, H]], "fantasma");
    trazo([[0, F / 2, H + T], [W, F / 2, H + T]], "fantasma");

    // Filamento recién depositado y boquilla.
    trazo([[0.3, F - G / 2, Z], [3.4, F - G / 2, Z]], "filamento al-final");
    const [bx, by] = P(3.4, F - G / 2, Z);
    poner("path", { class: "filamento al-final", d: `M${bx} ${by - 1.9}C${bx} ${by - 4} ${bx - 2.6} ${by - 3.4} ${bx - 3.4} ${by - 5.2}` });
    poner("path", {
      class: "boquilla al-final",
      d: `M${bx - 0.1} ${by - 0.1}h.2l.3 -.55h.2v-.3h-.2v-.15h.35v-.9h-1.5v.9h.35v.15h-.2v.3h.2z`,
    });

    // Cotas.
    const marca = (p) => {
      const [x, y] = P(...p);
      poner("path", { class: "cota", d: `M${x - 0.2} ${y + 0.2}L${x + 0.2} ${y - 0.2}` });
    };
    const cota = (a, b, ext) => {
      trazo([a, b], "cota");
      marca(a);
      marca(b);
      ext.forEach((e) => trazo(e, "cota"));
    };
    cota([0, F + 1.8, 0], [W, F + 1.8, 0], [[[0, F + 0.3, 0], [0, F + 2.1, 0]], [[W, F + 0.3, 0], [W, F + 2.1, 0]]]);
    cota([W + 1.8, 0, 0], [W + 1.8, F, 0], [[[W + 0.3, 0, 0], [W + 2.1, 0, 0]], [[W + 0.3, F, 0], [W + 2.1, F, 0]]]);
    cota([0, F + 1.8, 0], [0, F + 1.8, H + T], [[[0, F / 2 + 0.3, H + T], [0, F + 2.1, H + T]]]);

    const [ax, ay] = P(W / 2, F + 2.5, 0);
    texto(ax, ay + 0.15, "120", 30);
    const [cx, cy] = P(W + 2.5, F / 2, 0);
    texto(cx, cy + 0.15, "80", -30);
    const [hx, hy] = P(0, F + 1.8, (H + T) / 2);
    texto(hx - 0.35, hy, "95", -90);

    const derecha = P(W + 3, -3, 0)[0];
    texto(derecha, -5.9, "CAPA 160 / 380", 0, "end");
    texto(derecha, -4.9, "Z 40.00 mm", 0, "end");

    // Encuadre calculado a partir de la escena.
    const izquierda = P(-3, F + 3, 0)[0];
    const arriba = P(0, F / 2, H + T)[1] - 0.8;
    const abajo = P(W + 3, F + 3, 0)[1];
    svg.setAttribute("viewBox", `${izquierda} ${arriba} ${derecha - izquierda + 0.2} ${abajo - arriba + 0.2}`);
    return svg;
  }
})();
