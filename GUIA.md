# Cómo completar tu portafolio

## 1. Descárgalo

[Descarga el ZIP](https://github.com/joseluisvhernan/miweb/archive/refs/heads/arena/8684685f-miweb.zip), descomprímelo y abre `index.html` con doble clic. Ese es tu portafolio, en tu computadora.

## 2. Tus imágenes

Cada proyecto tiene su carpeta dentro de `imagenes/`:

- `1.jpg`, `2.jpg`, `3.jpg`…: las imágenes del diseño. La `1.jpg` es la portada.
- `piezas/`: las imágenes de la sección "Piezas y detalles". Cada una se anota en `datos.js`, con su nombre y una frase.
- `circulo.jpg` (opcional): imagen cuadrada para los círculos de la portada. Si no está, se usa la `1.jpg`.

| Proyecto | Carpeta | Imágenes | Piezas |
|---|---|---|---|
| Casa Nube | `casa-nube/` | 5 | 7 |
| Auto de carreras | `auto-carreras/` | 2 | 6 |
| Tren navideño con cajones | `tren-navidad/` | 1 | 4 |
| Caja tocadiscos | `caja-tocadiscos/` | 2 | 4 |
| Letrero Kul Kiuts | `letrero-kulkiuts/` | 5 | 3 |
| Medalleros de tenis de mesa | `medalleros/` | 3 | 2 |
| Llavero manzana | `llavero-manzana/` | 2 | 3 |
| Placa RAV4 | `placa-rav4/` | 2 | 2 |
| Modelo de rifle clásico | `rifle/` | 2 | 4 |
| Suela de calzado | `suela/` | 2 | 3 |
| Base con piezas encajadas | `base-encajada/` | 1 | — |

**Añadir imágenes a un proyecto:** cópialas en su carpeta con el número siguiente y recarga la página.

**Añadir un proyecto:** crea una carpeta nueva (sin espacios ni acentos, por ejemplo `lampara`), pon dentro `1.jpg`, `2.jpg`… y en `datos.js` copia un bloque de proyecto y cambia su `id` (el nombre de la carpeta) y sus textos.

**Círculos de la portada:** la lista `portada` de `datos.js` dice qué proyectos salen y en qué orden (hasta 7; el cuarto va en el centro).

**Tu foto:** guárdala como `imagenes/foto.jpg` y aparecerá en "Sobre mí".

- También sirven `.png` y `.webp`. Las fotos `.HEIC` del iPhone no: expórtalas como JPG.
- En Windows, si no ves las extensiones, escribe solo `1`, no `1.jpg`.
- No saltes números: si falta el 2, el 3 no aparece.
- Lo ideal: unos 2000 px de ancho y menos de 1 MB por imagen. Las actuales son más pequeñas; si tienes renders de mayor resolución, sustitúyelas. En las piezas es donde más se nota.
- Publica solo trabajos que tengas permiso de mostrar, sobre todo si eran de un cliente, un estudio o una marca. Vender objetos con logotipos o personajes de otros (Toyota, por ejemplo) suele requerir su autorización.

## 3. Revisa tus textos

Abre `datos.js` con el Bloc de notas (o TextEdit):

- revisa el título, la descripción y las piezas de cada proyecto, y completa año, material y dimensiones;
- revisa los servicios y "Cómo trabajo";
- completa tu contacto: ya está tu WhatsApp; conviene añadir también un correo.

Guarda y recarga. Si aparece un aviso de error, revisa las comillas y las comas cerca de la línea indicada.

**Si ejerces en Quebec y no eres miembro del [OAQ](https://www.oaq.com/protection-du-public-2/exercice-illegal-et-usurpation-de-titre/)**, no puedes presentarte como arquitecto. Cambia `profesion` (por ejemplo, `"Diseñador 3D · Formación en arquitectura"`), la `presentacion` y `sobreMi`, revisa los servicios de arquitectura y confirma con el OAQ qué puedes ofrecer y mostrar.

Si al añadir algo no aparece, cambia `mostrarGuias: false` por `true`: la página mostrará qué imagen falta. Vuelve a `false` antes de publicar.

## 4. Publica tu página

**Se activa una sola vez:**

1. Abre [Settings → Pages](https://github.com/joseluisvhernan/miweb/settings/pages) con tu sesión de GitHub iniciada.
2. En **Source**, elige **Deploy from a branch**.
3. En **Branch**, elige `arena/8684685f-miweb` y la carpeta `/ (root)`, y pulsa **Save**.
4. Espera unos minutos y abre **https://joseluisvhernan.github.io/miweb/**

La página se publica desde esa rama: **no la borres**, o dejará de verse.

Para actualizarla, guarda los cambios en esa rama desde la web de GitHub:

- **Textos:** [edita `datos.js`](https://github.com/joseluisvhernan/miweb/edit/arena/8684685f-miweb/datos.js) y pulsa **Commit changes**.
- **Imágenes:** [abre la carpeta `imagenes`](https://github.com/joseluisvhernan/miweb/tree/arena/8684685f-miweb/imagenes), entra en la del proyecto y usa **Add file → Upload files**.

Los cambios tardan unos minutos en verse.

Para dejar de publicarla: [Settings → Pages](https://github.com/joseluisvhernan/miweb/settings/pages) → **Unpublish site** (en el menú ⋯).

`imagenes/compartir.jpg` es la vista previa que aparece al enviar el enlace por WhatsApp o redes.
