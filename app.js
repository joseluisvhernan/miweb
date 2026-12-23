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

  // Imagen de una pieza: admite "cama.jpg" o solo "cama".
  function imagenDePieza(p, pieza) {
    const nombre = String(pieza.imagen || "");
    const base = `${carpeta(p)}/piezas/`;
    return /\.\w{3,4}$/.test(nombre) ? existe(base + encodeURIComponent(nombre)) : buscar(base + encodeURIComponent(nombre));
  }

  function hueco(ruta) {
    const caja = crear("div", { class: "hueco" });
    caja.innerHTML =
      '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5 41 14.500v19L24 43 7 33.500v-19z M7 14.500 24 24l17-9.500 M24 24v19"/></svg>';
    if (guias) caja.append(crear("code", { texto: ruta }));
    return caja;
  }

  /* ---------- Textos ---------- */

  for (const nodo of document.querySelectorAll("[data-campo]")) {
    const valor = datos[nodo.dataset.campo] || (nodo.dataset.campo === "nombreCorto" ? datos.nombre : "");
    nodo.textContent = valor || "";
    nodo.hidden = !valor;
  }
  document.title = [datos.nombre, datos.profesion].filter(Boolean).join(" · ");
  $("anio").textContent = new Date().getFullYear();

  const detalles = [datos.ubicacion, datos.disponibilidad].filter(Boolean).join(" · ");
  $("detalles").textContent = detalles;
  $("detalles").hidden = !detalles;

  /* ---------- WhatsApp ---------- */

  const contacto = datos.contacto || {};
  const cifras = String(contacto.whatsapp || "").replace(/\D/g, "");
  const numero = cifras && `+${String(contacto.whatsapp).trim().replace(/^\+/, "")}`;
  const enlaceWhatsApp = (mensaje) => `https://wa.me/${cifras}?text=${encodeURIComponent(mensaje)}`;

  for (const enlace of document.querySelectorAll("[data-whatsapp]")) {
    enlace.hidden = !cifras;
    if (!cifras) continue;
    enlace.href = enlaceWhatsApp("Hola, vi tu portafolio y quiero consultarte.");
    const texto = enlace.querySelector("[data-numero]");
    if (texto) texto.textContent = numero;
  }

  // El botón flotante se esconde en la portada y en el contacto, que ya tienen el suyo.
  if ("IntersectionObserver" in window) {
    const aLaVista = new Set();
    const observador = new IntersectionObserver((cambios) => {
      for (const c of cambios) c.isIntersecting ? aLaVista.add(c.target) : aLaVista.delete(c.target);
      $("flotante").classList.toggle("oculto", aLaVista.size > 0);
    });
    observador.observe(document.querySelector(".portada"));
    observador.observe($("contacto"));
  }

  /* ---------- Servicios, proceso y sobre mí ---------- */

  const ICONOS = {
    pieza: "M12 3 20 7.500v9L12 21 4 16.500v-9z M4 7.500 12 12l8-4.500 M12 12v9",
    mecanica:
      "M12 8.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7z M10.300 2.500h3.400l.5 2.600 1.700.7 2.200-1.500 2.400 2.400-1.500 2.200.7 1.700 2.600.5v3.400l-2.600.5-.7 1.700 1.500 2.200-2.400 2.400-2.200-1.500-1.700.7-.5 2.600h-3.400l-.5-2.600-1.700-.7-2.200 1.500-2.400-2.400 1.500-2.200-.7-1.700-2.600-.5v-3.400l2.600-.5.7-1.700-1.500-2.200 2.400-2.400 2.200 1.500 1.700-.7z",
    planos: "M3 3h18v18H3z M3 13h7 M10 3v6 M10 13v8 M15 13h6 M15 13v4",
    maqueta: "M2 21h20 M4 21V8l7-4v17 M11 9h9v12 M7 10.500v1 M7 14.500v1 M14 12.500h3 M14 16.500h3",
  };

  function icono(nombre) {
    const SVG = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(SVG, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    const trazo = document.createElementNS(SVG, "path");
    trazo.setAttribute("d", ICONOS[nombre] || ICONOS.pieza);
    svg.append(trazo);
    return svg;
  }

  function lista(destino, elementos, antes) {
    for (const e of elementos || []) {
      $(destino).append(crear("li", {}, antes && antes(e), crear("h3", { texto: e.titulo }), crear("p", { texto: e.texto })));
    }
    $(destino).closest("section").hidden = !(elementos || []).length;
  }
  lista("lista-servicios", datos.servicios, (s) => icono(s.icono));
  lista("proceso", datos.proceso);

  for (const parrafo of datos.sobreMi || []) $("sobre-texto").append(crear("p", { texto: parrafo }));
  for (const nombre of datos.herramientas || []) $("herramientas").append(crear("li", { texto: nombre }));

  const foto = $("foto");
  if (guias) {
    foto.append(hueco("imagenes/foto.jpg"));
    foto.hidden = false;
    $("sobre").classList.remove("sin-foto");
  }
  buscar("imagenes/foto").then((url) => {
    if (!url) return;
    foto.replaceChildren(crear("img", { src: url, alt: datos.nombre }));
    foto.hidden = false;
    $("sobre").classList.remove("sin-foto");
  });

  /* ---------- Contacto ---------- */

  const sinProtocolo = (url) => String(url || "").replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  const canales = [
    ["Correo", contacto.correo && `mailto:${contacto.correo}`, contacto.correo],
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

  const nombreDe = (p) => p.titulo || "Proyecto";

  const tarjetas = proyectos.map((p) => {
    const marco = crear("div", { class: "marco" }, hueco(`imagenes/${p.id}/1.jpg`));
    const boton = crear("button", { type: "button", "aria-haspopup": "dialog", texto: nombreDe(p) });
    const nodo = crear(
      "li",
      { class: "proyecto" },
      marco,
      crear(
        "div",
        { class: "pie" },
        crear("h3", {}, boton),
        crear("p", { class: "categoria", texto: [p.categoria, p.año].filter(Boolean).join(" · ") }),
        crear("span", { class: "ver", "aria-hidden": "true", texto: "Ver diseño →" })
      )
    );
    const tarjeta = { proyecto: p, nodo, conImagen: false };
    boton.addEventListener("click", () => abrir(p));
    $("rejilla").append(nodo);
    return tarjeta;
  });

  // Última casilla de la rejilla: invitación a escribir.
  if (cifras) {
    $("rejilla").append(
      crear(
        "li",
        { class: "llamada" },
        crear("p", { texto: "¿Tienes una idea o necesitas una pieza?" }),
        crear("a", {
          class: "boton principal",
          href: enlaceWhatsApp("Hola, vi tu portafolio y quiero consultarte por una pieza."),
          target: "_blank",
          rel: "noopener",
          texto: "Escríbeme",
        })
      )
    );
  }

  let filtro = "Todos";
  let clavesFiltro = "";
  let pendientes = tarjetas.length;

  const disponibles = () => tarjetas.filter((t) => guias || t.conImagen);

  function actualizar() {
    const conContenido = disponibles();
    const categorias = [...new Set(conContenido.map((t) => t.proyecto.categoria).filter(Boolean))];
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

    const visibles = conContenido.filter((t) => filtro === "Todos" || t.proyecto.categoria === filtro);
    for (const t of tarjetas) {
      t.nodo.hidden = !visibles.includes(t);
      t.nodo.classList.toggle("destacado", filtro === "Todos" && visibles.length > 3 && t === visibles[0]);
    }
    $("vacio").hidden = conContenido.length > 0 || pendientes > 0;
  }

  actualizar();

  for (const t of tarjetas) {
    portadaDe(t.proyecto).then((url) => {
      pendientes -= 1;
      if (url) {
        t.conImagen = true;
        t.nodo.querySelector(".marco").replaceChildren(crear("img", { src: url, alt: nombreDe(t.proyecto), loading: "lazy" }));
      }
      actualizar();
      if (actual) ponerOtros(actual);
    });
  }

  /* ---------- Círculos de la portada ---------- */

  for (const id of datos.portada || []) {
    const p = proyectos.find((x) => x.id === id);
    if (!p) continue;
    const boton = crear("button", { type: "button", "aria-haspopup": "dialog", "aria-label": `Ver el diseño ${nombreDe(p)}` });
    const circulo = crear("div", { class: "circulo" }, boton, crear("span", { "aria-hidden": "true", texto: nombreDe(p) }));
    boton.addEventListener("click", () => abrir(p));
    $("circulos").append(circulo);
    // Usa "circulo.jpg" (recorte cuadrado) y, si no existe, la portada del proyecto.
    existe(`${carpeta(p)}/circulo.jpg`)
      .then((url) => url || portadaDe(p))
      .then((url) => (url ? boton.append(crear("img", { src: url, alt: "" })) : circulo.remove()));
  }

  /* ---------- Visor de proyecto ---------- */

  const visor = $("visor");
  let actual = null;
  let fotos = [];
  let indice = 0;

  const porHash = (hash) => proyectos.find((p) => `#${encodeURIComponent(p.id)}` === hash);

  function vecino(p, paso) {
    const lista = disponibles().map((t) => t.proyecto);
    const i = lista.indexOf(p);
    if (i === -1 || lista.length < 2) return null;
    return lista[(i + paso + lista.length) % lista.length];
  }

  function ponerOtros(p) {
    for (const [id, paso] of [["proyecto-anterior", -1], ["proyecto-siguiente", 1]]) {
      const otro = vecino(p, paso);
      $(id).hidden = !otro;
      if (otro) $(id).querySelector("strong").textContent = nombreDe(otro);
    }
  }

  async function ponerPiezas(p) {
    const piezas = p.piezas || [];
    $("piezas").replaceChildren();
    $("visor-piezas").hidden = true;
    const imagenes = await Promise.all(piezas.map((pieza) => imagenDePieza(p, pieza)));
    if (actual !== p) return;
    piezas.forEach((pieza, i) => {
      if (!imagenes[i] && !guias) return;
      const imagen = imagenes[i]
        ? crear("img", { src: imagenes[i], alt: pieza.nombre })
        : hueco(`imagenes/${p.id}/piezas/${pieza.imagen}`);
      $("piezas").append(
        crear("li", {}, crear("div", { class: "pieza-imagen" }, imagen), crear("h4", { texto: pieza.nombre }), crear("p", { texto: pieza.texto }))
      );
    });
    $("visor-piezas").hidden = !$("piezas").children.length;
  }

  async function abrir(p, { historial = "nuevo" } = {}) {
    actual = p;
    fotos = [];

    $("visor-categoria").textContent = [p.categoria, p.año].filter(Boolean).join(" · ");
    $("visor-titulo").textContent = nombreDe(p);

    const parrafos = [].concat(p.descripcion || []).filter(Boolean);
    if (!parrafos.length && guias) parrafos.push(`Escribe la descripción en datos.js, en el proyecto "${p.id}".`);
    $("visor-descripcion").replaceChildren(...parrafos.map((texto) => crear("p", { texto })));

    const ficha = Object.entries(p.ficha || {}).filter(([, valor]) => valor);
    $("visor-ficha").replaceChildren(
      ...ficha.flatMap(([clave, valor]) => [crear("dt", { texto: clave }), crear("dd", { texto: valor })])
    );
    $("visor-ficha").hidden = !ficha.length;

    const consultar = $("visor-consultar");
    consultar.hidden = !cifras;
    if (cifras) consultar.href = enlaceWhatsApp(`Hola, vi tu diseño "${nombreDe(p)}" en tu portafolio y quiero consultarte.`);

    $("visor-imagen").replaceChildren();
    $("miniaturas").replaceChildren();
    $("visor-controles").hidden = true;
    ponerOtros(p);
    ponerPiezas(p);

    if (!visor.open) visor.showModal();
    visor.scrollTop = 0;
    $("visor-titulo").focus({ preventScroll: true });
    const ancla = `#${encodeURIComponent(p.id)}`;
    if (historial === "nuevo") history.pushState({ proyecto: p.id }, "", ancla);
    else if (historial === "cambiar") history.replaceState(history.state && { proyecto: p.id }, "", ancla);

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
  $("proyecto-anterior").addEventListener("click", () => abrir(vecino(actual, -1), { historial: "cambiar" }));
  $("proyecto-siguiente").addEventListener("click", () => abrir(vecino(actual, 1), { historial: "cambiar" }));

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
    if (p) abrir(p, { historial: "ninguno" });
    else if (visor.open) visor.close();
  });
  if (porHash(location.hash)) abrir(porHash(location.hash), { historial: "ninguno" });
})();
