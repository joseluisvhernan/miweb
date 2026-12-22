# Cómo completar tu portafolio

## 1. Descárgalo

[Descarga el ZIP](https://github.com/joseluisvhernan/miweb/archive/refs/heads/arena/8684685f-miweb.zip), descomprímelo y abre `index.html` con doble clic. Ese es tu portafolio, en tu computadora.

## 2. Tus imágenes

Cada proyecto tiene su carpeta dentro de `imagenes/`. Los archivos se llaman `1.jpg` (la portada del proyecto), `2.jpg`, `3.jpg`…

| Proyecto | Carpeta | Imágenes |
|---|---|---|
| Casa Nube | `casa-nube/` | 5 |
| Tren navideño con cajones | `tren-navidad/` | 1 |
| Caja tocadiscos | `caja-tocadiscos/` | 2 |
| Letrero Kul Kiuts | `letrero-kulkiuts/` | 5 |
| Medalleros de tenis de mesa | `medalleros/` | 3 |
| Suela de calzado | `suela/` | 2 |
| Base con piezas encajadas | `base-encajada/` | 1 |

**Añadir imágenes a un proyecto:** cópialas en su carpeta con el número siguiente y recarga la página.

**Añadir un proyecto:** crea una carpeta nueva (sin espacios ni acentos, por ejemplo `lampara`), pon dentro `1.jpg`, `2.jpg`… y en `datos.js` copia un bloque de proyecto y cambia su `id` (el nombre de la carpeta) y sus textos.

**Imágenes sueltas** en `imagenes/`: `portada.jpg` es la imagen grande de inicio y `foto.jpg` es tu foto.

- También sirven `.png` y `.webp`. Las fotos `.HEIC` del iPhone no: expórtalas como JPG.
- En Windows, si no ves las extensiones, escribe solo `1`, no `1.jpg`.
- No saltes números: si falta el 2, el 3 no aparece.
- Lo ideal: unos 2000 px de ancho y menos de 1 MB por imagen. Las actuales son más pequeñas; si tienes renders de mayor resolución, sustitúyelas.
- Publica solo trabajos que tengas permiso de mostrar, sobre todo si eran de un cliente, un estudio o una marca.

## 3. Revisa tus textos

Abre `datos.js` con el Bloc de notas (o TextEdit):

- revisa el título y la descripción de cada proyecto, y completa año, material y dimensiones;
- completa tu contacto: ya está tu WhatsApp; conviene añadir también un correo.

Guarda y recarga. Si aparece un aviso de error, revisa las comillas y las comas cerca de la línea indicada.

**Si ejerces en Quebec y no eres miembro del [OAQ](https://www.oaq.com/protection-du-public-2/exercice-illegal-et-usurpation-de-titre/)**, no puedes presentarte como arquitecto. Cambia `profesion` (por ejemplo, `"Diseñador 3D · Formación en arquitectura"`), revisa la especialidad "Arquitectura" y confirma con el OAQ qué proyectos puedes mostrar.

Si al añadir algo no aparece, cambia `mostrarGuias: false` por `true`: la página mostrará qué imagen falta. Vuelve a `false` antes de publicar.

## 4. Publícalo

1. Abre [subir archivos en `joseluisvhernan.github.io`](https://github.com/joseluisvhernan/joseluisvhernan.github.io/upload/main).
2. Arrastra `index.html`, `datos.js`, `app.js`, `estilos.css` y las carpetas `fuentes` e `imagenes`. Lo demás no hace falta. GitHub admite hasta 100 archivos por subida.
3. Pulsa **Commit changes**.
4. [Borra `index.md`](https://github.com/joseluisvhernan/joseluisvhernan.github.io/delete/main/index.md), el texto de ejemplo anterior.
5. Espera unos minutos y abre https://joseluisvhernan.github.io

Para actualizarlo, vuelve a subir los archivos que hayas cambiado.
