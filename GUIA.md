# Cómo completar tu portafolio

## 1. Descárgalo

[Descarga el ZIP](https://github.com/joseluisvhernan/miweb/archive/refs/heads/arena/8684685f-miweb.zip), descomprímelo y abre `index.html` con doble clic. Ese es tu portafolio, en tu computadora.

## 2. Pon tus imágenes

Copia cada imagen en su carpeta, cámbiale el nombre y recarga la página.

| Qué | Carpeta | Nombre |
|---|---|---|
| Imagen grande de inicio | `imagenes/` | `portada.jpg` |
| Tu foto | `imagenes/` | `foto.jpg` |
| Proyecto 1 | `imagenes/proyecto-01/` | `1.jpg` (portada), `2.jpg`, `3.jpg`… |
| Proyectos 2 a 6 | `imagenes/proyecto-02/` … `06/` | igual |

- También sirven `.png` y `.webp`. Las fotos `.HEIC` del iPhone no: expórtalas como JPG.
- En Windows, si no ves las extensiones, escribe solo `1`, no `1.jpg`.
- No saltes números: si falta el 2, el 3 no aparece.
- Lo ideal: unos 2000 px de ancho y menos de 1 MB por imagen.
- Si te gusta el dibujo de la casa, no subas `portada.jpg`.
- Publica solo trabajos que tengas permiso de mostrar, sobre todo si eran de un cliente o un estudio.

## 3. Escribe tus textos

Abre `datos.js` con el Bloc de notas (o TextEdit) y rellena:

- el título, año, descripción y ficha de cada proyecto;
- tu contacto, al menos un correo: GitHub no tiene mensajes privados.

Guarda y recarga. Si aparece un aviso de error, revisa las comillas y las comas cerca de la línea indicada.

**Si ejerces en Quebec y no eres miembro del [OAQ](https://www.oaq.com/protection-du-public-2/exercice-illegal-et-usurpation-de-titre/)**, no puedes presentarte como arquitecto. Cambia `profesion` (por ejemplo, `"Diseñador 3D · Formación en arquitectura"`), revisa la especialidad "Arquitectura" y confirma con el OAQ qué proyectos puedes mostrar.

Cuando todo esté listo, cambia `mostrarGuias: true` por `mostrarGuias: false`.

## 4. Publícalo

1. Abre [subir archivos en `joseluisvhernan.github.io`](https://github.com/joseluisvhernan/joseluisvhernan.github.io/upload/main).
2. Arrastra `index.html`, `datos.js`, `app.js`, `estilos.css` y las carpetas `fuentes` e `imagenes`. Lo demás no hace falta. GitHub admite hasta 100 archivos por subida.
3. Pulsa **Commit changes**.
4. [Borra `index.md`](https://github.com/joseluisvhernan/joseluisvhernan.github.io/delete/main/index.md), el texto de ejemplo anterior.
5. Espera unos minutos y abre https://joseluisvhernan.github.io

Para actualizarlo, vuelve a subir los archivos que hayas cambiado.
