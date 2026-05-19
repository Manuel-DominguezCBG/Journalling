# Cuaderno HSST

Blog bilingüe (ES/EN) y semi-anónimo sobre la formación HSST (Higher Specialist Scientist Training).

## Arquitectura de privacidad — léelo antes de tocar nada

El sitio tiene **tres capas**, diseñadas para que puedas compartir un post sin revelar los demás:

```
┌──────────────────────────────────────────────────────┐
│  PÚBLICO (lo que ve cualquiera que llegue al sitio)  │
│                                                       │
│  /  (index.html)                                      │
│      ↳ Hero + sobre + categorías. SIN listado.       │
│                                                       │
│  /posts/welcome.html                                  │
│  /posts/otro-post.html                                │
│      ↳ Posts aislados. Indexables en Google.         │
│      ↳ No enlazan a otros posts. Back link → /       │
└──────────────────────────────────────────────────────┘
┌──────────────────────────────────────────────────────┐
│  PRIVADO (solo tú conoces la URL)                    │
│                                                       │
│  /diary-7715e0e6bc62/                                 │
│      ↳ Listado completo de TODOS los posts.          │
│      ↳ Meta noindex + robots.txt Disallow.           │
│      ↳ No enlazada desde ningún sitio público.       │
└──────────────────────────────────────────────────────┘
```

**Tu URL secreta es:** `/diary-7715e0e6bc62/`

Guárdala en una nota privada. **No la pegues en redes sociales, no la enlaces desde
ningún sitio público, no la añadas a marcadores sincronizados con cuentas compartidas.**
Si crees que se ha filtrado, renombra la carpeta a otro slug aleatorio y push — la
URL vieja deja de existir al instante.

### Cómo se traduce esto en uso real

- **Compartes un post**: copias el link `https://tu-sitio.netlify.app/posts/welcome.html` y lo mandas. Esa persona solo ve ese post. Si curiosea la home, no encuentra el archivo.
- **Quieres ver tu archivo**: vas tú a `https://tu-sitio.netlify.app/diary-7715e0e6bc62/`. Allí está todo.

## Estructura de archivos

```
.
├── index.html                       ← portada PÚBLICA (sin listado)
├── posts/
│   ├── welcome.html                 ← post bilingüe de ejemplo
│   └── _template.html               ← plantilla (noindex)
├── diary-7715e0e6bc62/
│   └── index.html                   ← índice PRIVADO completo
├── assets/
│   ├── style.css
│   ├── i18n.js
│   └── app.js
├── robots.txt                       ← bloquea buscadores en /diary-*/
├── .gitignore
├── .gitattributes
├── RECOMENDACIONES.md               ← guía completa del proyecto
├── DEPLOY.md                        ← cómo subirlo a GitHub + Netlify
└── README.md                        ← este archivo
```

## Cómo ver el sitio en local

Abre `index.html` en tu navegador, o mejor levanta un servidor local:

```bash
cd "/Users/monkiky/Documents/Claude/Projects/Journalling"
python3 -m http.server 8000
```

Luego abre:
- Portada pública: http://localhost:8000/
- Un post: http://localhost:8000/posts/welcome.html
- Índice privado: http://localhost:8000/diary-7715e0e6bc62/

## Cómo publicar un post nuevo

1. Copia `posts/_template.html` a `posts/2026-06-mi-post.html` (la fecha en el nombre te ayuda a ordenarlos).
2. Edita el archivo: `<title>`, fecha, categoría, título, subtítulo y cuerpo. Mantén los bloques `data-only="es"` y/o `data-only="en"` según en qué idioma escribas; borra el que no uses.
3. Quita el `<meta name="robots" content="noindex...">` si quieres que Google lo encuentre. Déjalo si quieres que sea solo accesible por link directo.
4. Añade una tarjeta `<article class="post-card">` nueva en `diary-7715e0e6bc62/index.html` (NO en `index.html` público).
5. Push:
   ```bash
   git add . && git commit -m "Add post: mi-post" && git push
   ```
6. Netlify redespliega solo. En un minuto está online.

## Cómo cambiar el slug privado (si crees que se ha filtrado)

```bash
# Genera nuevo slug
python3 -c "import secrets; print('diary-' + secrets.token_hex(6))"

# Renombra la carpeta (sustituye XXXX por el nuevo slug)
mv diary-7715e0e6bc62 diary-XXXX

# Actualiza robots.txt para reflejar el nuevo slug
# Edita la línea "Disallow: /diary-7715e0e6bc62/"

git add -A && git commit -m "Rotate private slug" && git push
```

## Cómo activar la analítica

Mira `RECOMENDACIONES.md` sección 3 y `DEPLOY.md` paso 7. Resumen:

- **Cloudflare Web Analytics** (gratis, sin cookies, recomendado para empezar)
- **Umami Cloud** (gratis hasta 100k visitas)
- **Plausible** (~9 €/mes)

Pega el script en `index.html`, en cada archivo de `posts/` y en `diary-XXX/index.html` para tener datos completos.

## Cómo desplegarlo

Lee `DEPLOY.md`. Tienes la guía paso a paso para GitHub + Netlify gratis, con el énfasis en el email "noreply" de GitHub para que tus commits no filtren tu identidad.

## Mantenimiento del anonimato

Lee `RECOMENDACIONES.md` sección 2. En resumen:

- Email de registro con alias (ProtonMail, SimpleLogin).
- Si compras dominio, activa WHOIS privacy.
- No compartir desde redes a tu nombre real.
- En el contenido: sin nombres, sin lugares, sin fechas exactas, sin pacientes.
- La URL `/diary-XXX/` no se la enseñes a nadie y no la enlaces.
