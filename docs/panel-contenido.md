# Panel de contenido (/admin)

El sitio usa [Sveltia CMS](https://sveltiacms.app/) para editar todo el
contenido desde el navegador, sin base de datos. Cada guardado hace un commit a
GitHub y Netlify vuelve a desplegar el sitio automáticamente.

- Panel: `https://studiosgustav.com/admin/`
- Configuración: `public/admin/config.yml`

## Qué se puede editar

| Sección del panel | Archivo | Contenido |
| --- | --- | --- |
| Ajustes del sitio | `src/content/site/site.md` | Marca, lema, correo, teléfono, WhatsApp, ubicación, redes y SEO |
| Inicio | `src/content/hero/hero.md` | Etiqueta, títulos, descripción, botones e imagen de fondo |
| Portafolio (encabezado) | `src/content/portfolio/portfolio.md` | Etiqueta, título y descripción de la sección |
| Videos del portafolio | `src/content/videos/*.md` | Un archivo por video |
| Encabezado de servicios | `src/content/services/services.md` | Etiqueta, título y descripción |
| Servicios | `src/content/services/items/*.md` | Un archivo por servicio, con **Orden** |
| Sobre mí | `src/content/about/about.md` | Foto, nombre, rol, frase, párrafos y cualidades |
| Encabezado de galería | `src/content/gallery/gallery.md` | Etiqueta y título |
| Galería | `src/content/gallery/items/*.md` | Una foto por archivo, con **Orden** |
| Encabezado de proceso | `src/content/process/process.md` | Etiqueta, título y descripción |
| Proceso | `src/content/process/items/*.md` | Una etapa por archivo, con **Orden** |
| Contacto | `src/content/contact/contact.md` | Encabezado y etiquetas de contacto |

Imágenes:

- Fotos de la galería: `public/gallery/` → se sirven en `/gallery/...`
- Portadas de videos: `public/images/portfolio/`
- Fotos del hero y de "Sobre mí": `public/images/`

Los íconos se eligen de una lista (no hace falta escribir clases). Los colores
también: cada elemento tiene un selector `Color`.

Servicios, fotos de la galería y etapas del proceso son un archivo por elemento.
El campo **Orden** (1, 2, 3…) define la posición en la página: se ordenan de
menor a mayor.

## Requisitos (una sola vez)

### 1. Cuenta de GitHub con acceso al repositorio

Gustavo necesita una cuenta de GitHub y permiso de escritura en
`daljo25/gustavstudio`. En GitHub: **Settings → Collaborators → Add people**,
invitarlo y aceptar la invitación desde su correo.

### 2. OAuth App de GitHub

1. Entrar en <https://github.com/settings/applications/new> (o, si el repo
   pertenece a una organización, en la configuración de la organización).
2. Completar:
   - **Application name**: `GUSTAV STUDIOS CMS`
   - **Homepage URL**: `https://studiosgustav.com`
   - **Authorization callback URL**: `https://api.netlify.com/auth/done`
3. **Register application**.
4. Copiar el **Client ID** y generar un **Client Secret**.

### 3. Conectar el proveedor en Netlify

1. Netlify → el sitio → **Project configuration → Security → OAuth**.
   (No es la sección *Identity*.)
2. **Install provider → GitHub**, pegar Client ID y Client Secret, guardar.

Con esto el botón "Iniciar sesión con GitHub" del panel funciona. No hace falta
configurar `base_url` en `config.yml`: Sveltia usa Netlify como cliente OAuth.

## Uso diario

1. Entrar a `https://studiosgustav.com/admin/`.
2. **Iniciar sesión con GitHub**.
3. Elegir la sección en el menú lateral y editar.
4. **Save** (o **Publish**): el CMS hace el commit y Netlify redespliega en
   aproximadamente un minuto.

### Enlaces de video soportados

YouTube, Instagram (reels y posts), TikTok, Vimeo y archivos `.mp4`. Si se deja
vacío, la tarjeta muestra solo la portada.

### Título del hero con palabra destacada

En `Inicio → Título, línea 1`, el texto entre corchetes se pinta con el color de
marca:

```
Transformo [ideas] en
```

## Pruebas locales

Con el servidor de desarrollo (`pnpm dev`) se puede abrir
<http://localhost:4321/admin/> y usar **Trabajar con un repositorio local**,
que edita los archivos del proyecto sin tocar GitHub. Requiere un navegador con
File System Access API (Chrome, Edge o Brave).

## Si el login falla

- **"No tiene acceso a este repositorio"**: la cuenta no es colaboradora del
  repo o la invitación no fue aceptada.
- **Error de OAuth / site no encontrado**: revisar que el callback sea
  `https://api.netlify.com/auth/done` y que el proveedor esté instalado en
  Netlify. Si el panel se sirve desde un dominio distinto al principal del
  sitio en Netlify, agregar `site_domain: studiosgustav.com` en `backend`.
- Las imágenes viajan en el commit. Conviene subirlas ya optimizadas
  (JPG/PNG livianos o WebP).
