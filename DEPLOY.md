# Despliegue: GitHub + Netlify (con anonimato cuidado)

Guía paso a paso para poner tu blog "Cuaderno HSST" online, gratis, y sin filtrar tu identidad real. Tiempo estimado: 20–30 minutos la primera vez.

> **Aviso de oro**: el riesgo de anonimato más típico es el **email** que Git pone en cada commit. Por defecto Git usa el email real de tu cuenta. La regla 1, 2 y 3 es: usa el email "noreply" que GitHub te genera. Está explicado en el paso 2. **No saltes ese paso.**

---

## Paso 1 · Preparar tu cuenta de GitHub para el anonimato

Vas a usar una cuenta de GitHub que ya tienes. Antes de subir nada, revisa estas cuatro cosas:

### 1.1. Display name
Ve a https://github.com/settings/profile

- **Name**: cámbialo a `Little Shrimp` (o déjalo en blanco). Que NO aparezca tu nombre real.
- **Bio**: si pone "Manuel ..." o algo así, bórralo.
- **Avatar**: si es una foto tuya, súbele otra (un dibujo, un emoji, una foto neutra) o quítala.
- **Location, company, website**: vacío o algo neutro.

### 1.2. Email privado en commits  ⚠️ CRÍTICO
Ve a https://github.com/settings/emails

- Activa la casilla **"Keep my email addresses private"**.
- Activa también **"Block command line pushes that expose my email"**. Esto te salva de meter la pata.

Justo debajo aparecerá tu **email noreply**, con esta pinta:
```
12345678+Little-Shrimp@users.noreply.github.com
```
**Cópialo entero**. Lo vas a necesitar en el paso 4.

### 1.3. Visibilidad del repositorio
Cuando crees el repo en el paso 3, **puedes elegir privado o público**:
- **Privado**: solo tú lo ves. Netlify lo despliega igual. Es lo más seguro.
- **Público**: cualquiera puede leer el código y los posts en GitHub. Es OK si el contenido ya es lo que vas a publicar.

> Mi recomendación: **privado**. El blog se ve público a través de Netlify; no hace falta exponer el repo.

---

## Paso 2 · Crear el repositorio en GitHub

1. Ve a https://github.com/new
2. Rellena:
   - **Repository name**: `cuaderno-hsst` (o como quieras).
   - **Description**: opcional. Algo neutro tipo *"A small notebook"*. No incluyas HSST si quieres dificultar la búsqueda.
   - **Visibility**: `Private` (recomendado).
   - **NO** marques "Add a README", "Add .gitignore" ni "Add license" — ya están en tu carpeta local y daría conflicto.
3. Click en **Create repository**.

GitHub te enseñará una página con comandos tipo `git init`, `git remote add`, etc. **Ignora esos comandos** — los míos del paso 4 son más completos.

---

## Paso 3 · Configurar Git en tu carpeta local

Abre **Terminal** (Mac) y navega a la carpeta del proyecto:

```bash
cd "/Users/monkiky/Documents/Claude/Projects/Journalling"
```

Inicializa Git **solo para este repo** (no toca tus otras configuraciones de Git):

```bash
git init
git branch -M main
```

---

## Paso 4 · Configurar tu identidad SOLO para este repo  ⚠️

Aquí está la trampa de anonimato. Vas a configurar el nombre y email **solo para esta carpeta**, no globalmente. Sustituye el email de abajo por el que copiaste en el paso 1.2.

```bash
git config user.name "Little Shrimp"
git config user.email "12345678+Little-Shrimp@users.noreply.github.com"
```

> ⚠️ **OJO**: si en lugar de `git config` pones `git config --global`, estarías cambiando tu identidad para TODOS tus repos. No lo hagas. Sin `--global` solo afecta a este repo.

Verifica que se ha guardado bien:

```bash
git config user.name
git config user.email
```

Debe responder `Little Shrimp` y el email noreply. Si te aparece tu email real, **no continúes**: vuelve al paso 1.2.

---

## Paso 5 · Primer commit y push

```bash
git add .
git commit -m "Initial commit"
```

Ahora conecta con GitHub. En la página del repo recién creado, copia la URL HTTPS (algo como `https://github.com/TU-USUARIO/cuaderno-hsst.git`).

```bash
git remote add origin https://github.com/TU-USUARIO/cuaderno-hsst.git
git push -u origin main
```

Te pedirá login. Usa tu usuario y un **personal access token** como contraseña (https://github.com/settings/tokens — crea uno con scope `repo`).

Cuando termine, ve a la página del repo en GitHub y verifica:
- Aparecen los archivos.
- El commit dice "Initial commit" con autor **Little Shrimp**.
- Click en el commit y mira el email del autor — debe ser el `noreply`, no tu email real.

---

## Paso 6 · Desplegar en Netlify

1. Ve a https://app.netlify.com/signup y crea cuenta. Puedes registrarte con tu GitHub (más rápido) o con email separado (más anónimo).
   - Si te registras con GitHub, recuerda revisar que tu **display name** en Netlify diga "Little Shrimp" y no tu nombre real (Settings → User settings → Profile).
2. En el dashboard de Netlify, click **Add new site → Import an existing project**.
3. Elige **GitHub** como proveedor y autoriza Netlify a leer tu repo.
4. Selecciona el repo `cuaderno-hsst`.
5. Configuración de build (déjalo todo en blanco — es un sitio estático puro):
   - **Branch to deploy**: `main`
   - **Build command**: vacío
   - **Publish directory**: vacío (raíz del repo)
6. Click **Deploy**.

En 30 segundos tendrás una URL tipo `https://random-name-12345.netlify.app`.

### Cambiar la URL a algo más bonito
Site configuration → Site details → Change site name → `cuaderno-hsst` (o el que esté libre). Tu URL pasa a ser `https://cuaderno-hsst.netlify.app`.

---

## Paso 7 · Activar analítica (Cloudflare Web Analytics — gratis, sin cookies)

1. Ve a https://dash.cloudflare.com/sign-up y crea cuenta (puede ser con el mismo email alias).
2. En el menú lateral: **Analytics & Logs → Web Analytics**.
3. **Add a site**, mete tu URL de Netlify.
4. Cloudflare te dará un snippet `<script>`.
5. Abre `index.html` en tu editor (o desde la carpeta del proyecto) y busca este bloque cerca del `<head>`:

   ```html
   <!-- Cloudflare Web Analytics: ... -->
   ```

   Descomenta la línea y pega tu **token** dentro de `data-cf-beacon`.

6. **Repite** el mismo snippet en `posts/welcome.html` y en cualquier post nuevo (para que se contabilice cada página).

7. Guarda, commit, push:
   ```bash
   git add .
   git commit -m "Add analytics"
   git push
   ```

   Netlify redespliega solo en ~30 segundos.

---

## Paso 8 · Flujo diario: publicar un post nuevo

1. Copia `posts/_template.html` a `posts/2026-06-mi-post.html`.
2. Edita el archivo: título, fecha, contenido en ES y/o EN.
3. Añade una `<article class="post-card">` nueva en `diary-7715e0e6bc62/index.html` (tu índice PRIVADO). **No en el `index.html` público** — la portada pública no muestra listado a propósito.
4. En la terminal:
   ```bash
   cd "/Users/monkiky/Documents/Claude/Projects/Journalling"
   git add .
   git commit -m "Add post: mi-post"
   git push
   ```
5. Netlify se entera y redespliega solo. En menos de un minuto está online.

> Si te resulta engorroso usar terminal cada vez, dime — te puedo configurar un alias o un script `./publish.sh` que haga add+commit+push en un solo comando.

---

## Checklist final de anonimato

Después del primer push, comprueba todo esto:

- [ ] El repo en GitHub no menciona tu nombre real en ninguna parte (README, commits, código).
- [ ] Click en cualquier commit → autor es **Little Shrimp** y email `@users.noreply.github.com`.
- [ ] Tu perfil de GitHub no muestra tu nombre real ni tu foto.
- [ ] Tu perfil de Netlify no muestra tu nombre real.
- [ ] Si compartes el link, lo haces desde una cuenta (Reddit, Mastodon, etc.) que no esté ligada a tu nombre real.
- [ ] Disclaimer al pie del sitio activado (ya está en `index.html`, sección *Sobre*).

Si todo esto está marcado, vas bien.

---

## Si algo falla

- **`git push` rechazado por exposición de email**: significa que la casilla de "block command line pushes that expose my email" funcionó y te ha protegido. Vuelve al paso 4 y corrige el `git config user.email` con el noreply.
- **Netlify dice "page not found"**: revisa que `index.html` esté en la raíz del repo (no dentro de una subcarpeta).
- **El selector ES/EN no cambia el idioma**: abre la consola del navegador (F12), debe decir si `i18n.js` o `app.js` no se cargó. Probablemente sea un error de ruta.

Cualquier cosa, me avisas con el error exacto.
