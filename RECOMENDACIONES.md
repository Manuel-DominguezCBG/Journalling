# Recomendaciones para tu blog HSST (bilingüe y semi-anónimo)

> Documento de arranque. Pensado para ti, Manuel. Léelo y dime con qué partes te quedas y cuáles cambiamos.

---

## 1. La gran decisión: plataforma

Tus prioridades son: (1) analítica de visitas, (2) anonimato controlado, (3) bilingüe ES/EN, (4) poco mantenimiento. Cruzando esos cuatro filtros, te recomiendo dos caminos. Te doy mi favorito primero.

### Opción A (mi recomendación): sitio estático en GitHub/Netlify + analítica privada

Un sitio estático es solo archivos HTML/CSS/JS. Lo subes a un servicio gratuito como **Netlify** o **Vercel** o **Cloudflare Pages** y queda online en minutos, gratis, con HTTPS y dominio incluido (`tu-blog.netlify.app`). Cuando quieras, le pones un dominio propio (`hsst-diary.com`, por ejemplo) por unos 10 €/año.

Por qué es bueno para tu caso:

- **Anonimato real**: no necesitas crear una cuenta con tu nombre. Puedes registrarte con un email alias (`protonmail`, `tutanota`, `simplelogin`).
- **Coste**: 0 €. Si compras dominio, ~10–15 €/año.
- **Analítica**: enchufas un script tipo **Plausible** (~9 €/mes) o **Umami Cloud** (gratis hasta 100k visitas/mes) o **Cloudflare Web Analytics** (gratis), y tienes panel con visitas, países, referrers y dispositivos. Sin cookies, sin banner de consentimiento, **GDPR-compliant** sin papeleo.
- **Bilingüe**: lo estructuramos con un selector ES/EN en la cabecera. Te dejo el prototipo abajo.
- **Mantenimiento**: cuando quieras publicar, escribes un archivo Markdown y haces "push". Te puedo dejar el flujo automatizado.

### Opción B (más cómoda, menos control): Ghost o Substack

- **Substack**: cuenta gratis, editor cómodo desde el navegador, envía newsletter automáticamente, analítica básica incluida. *Pero*: el branding de Substack es muy visible, es difícil tener dos idiomas en una sola publicación (lo habitual es abrir dos), y el SEO es flojito.
- **Ghost** (en `ghost.org`): más profesional, analítica decente, soporte de miembros/newsletter. Coste: ~9 $/mes el plan más bajo. Bilingüe lo puedes hacer con etiquetas o dos sitios.

### Lo que descarto y por qué

- **WordPress.com gratis**: la analítica es escasa, el editor es lento y el plan free mete anuncios.
- **Medium**: cero control del look, el algoritmo decide quién te lee, y monetizar/exportar es un dolor.
- **Blogger**: viejo, abandonado y con cero personalidad.

**Mi voto**: empezamos con la Opción A (te dejo el prototipo ya hecho abajo), y si en 2-3 meses ves que el flujo "escribir un .md y hacer push" no es para ti, migramos a Ghost. La migración es indolora.

---

## 2. Anonimato: cómo mantener "amigos sí, desconocidos no"

Tu objetivo es muy concreto y muy lograble. Estas son las reglas que te recomiendo grabar:

### Lo que SÍ puedes hacer

- Usar un **seudónimo** consistente. Sugerencias: algo neutro y un poco evocador. Si quieres opciones te lanzo: *M. Velasco*, *El Becario Eterno*, *Sci-Trainee*, *Mariposa Clínica*, *Cuaderno HSST*. Que sea fácil de recordar para amigos pero no Googleable a tu nombre real.
- Mencionar **el programa HSST** y **el área general** (bioinformatics, clinical biochem, medical physics, genomics…). Esto es información pública del NHS y no te identifica.
- Hablar de tipos de situaciones, dinámicas humanas, frustraciones del sistema de formación. Eso es lo que hace tu blog útil para otros trainees.

### Lo que NO debes hacer

- Nombrar **hospitales, trusts, departamentos o supervisores**. Aunque les cambies el nombre, evita combinaciones de detalles ("el hospital con la nueva ala de cardiología y máquina X") que reduzcan los candidatos a uno.
- Detalles **identificativos de pacientes**. NHS Caldicott + GDPR. Aunque sea ficcionalizado, una historia con una rareza clínica + edad + género + lugar puede re-identificar. La regla práctica: si lo escribirías en una pizarra de la oficina sin nombres, está bien; si solo lo cuentas susurrando, no va al blog.
- Fechas exactas. Habla de "hace unos meses" en lugar de "el 14 de marzo de 2026". Las fechas exactas, combinadas con rotaciones HSST, te ubican.
- Fotos tuyas, de tu lugar de trabajo o de pantallas con metadatos.
- Compartir el blog desde tu LinkedIn o tu Twitter personal con tu nombre real. Si quieres difusión, crea cuentas con el mismo seudónimo.

### Higiene digital básica

- Email de registro: alias dedicado (no tu Gmail principal).
- Dominio: si compras uno, usa **WHOIS privacy** (gratis con Namecheap, Porkbun).
- Hosting: Netlify/Vercel/Cloudflare están bien. No alojes en un servidor con tu nombre.
- Disclaimer al pie: *"Este blog refleja experiencias personales reordenadas y ficcionalizadas para preservar la confidencialidad. No representa la opinión de ninguna institución."*

---

## 3. Analítica: qué métrica importa y cuál es ruido

Quieres datos. Bien. Lo que de verdad te va a servir:

- **Visitas únicas por post**: te dice qué temas calan.
- **Tiempo en página / scroll depth**: te dice si la gente lee o sale rebotada.
- **Referrers**: de dónde viene la gente (Reddit, LinkedIn, búsqueda directa).
- **Países / idiomas**: te ayuda a decidir cuánto invertir en cada idioma.

Lo que **no** vale la pena obsesionarse:

- Páginas por sesión (en un blog suelen ser 1-2; es normal).
- Tasa de rebote (mismo motivo: la gente lee y se va, no es malo).

**Mi propuesta**: empieza con **Cloudflare Web Analytics** (gratis, sin cookies, sin banner) o **Umami Cloud** (gratis hasta 100k visitas, dashboard más bonito). Cuando crezcas, valoramos Plausible.

---

## 4. Estructura bilingüe: el truco para no doblar trabajo

La trampa más común: mantener dos sitios paralelos. Acabas escribiendo solo en uno y el otro se queda muerto.

Mi recomendación operativa:

1. **Escribe primero en el idioma que te salga**. Si la historia es de la oficina, probablemente inglés. Si es reflexiva o emocional, probablemente español.
2. **No traduzcas todo**. Traduce solo los posts "ancla" (los que crees que te van a leer en ambos sitios).
3. **Etiqueta cada post con su idioma** y muestra ambos en el feed con una banderita ES/EN. El lector elige.
4. Si un post solo existe en un idioma, no aparece un "Traducción no disponible". Simplemente no aparece cuando el toggle está en el otro idioma.

El prototipo ya implementa este patrón.

---

## 5. Estructura del contenido: cómo organizarlo

Te sugiero **categorías** (pocas, claras), no etiquetas (que se vuelven caóticas):

- **Diario** — entradas más libres, sentimiento del momento.
- **Experiencias buenas** — para no quemarte y recordar por qué.
- **Experiencias difíciles** — lo que duele, lo que enseña.
- **Reflexiones HSST** — sobre el programa, la formación, el sistema.
- **Para futuros trainees** — consejos prácticos. Esto es lo que más se compartirá.

Calendario sugerido para no quemarte: **un post cada 2-3 semanas**. Mejor pocos y buenos que diarios y forzados.

---

## 6. SEO y descubrimiento (sin venderse al diablo)

- Títulos descriptivos en lugar de poéticos. "Lo que nadie te cuenta del primer año de HSST" > "Aquel septiembre". Puedes usar ambos: título descriptivo + subtítulo evocador.
- Una frase de introducción que resuma. Google la usa como meta-description.
- Si escribes en inglés sobre HSST, vas a tener competencia muy baja en el SEO. Hay poco contenido honesto al respecto. Aprovéchalo.
- Comparte en r/HSST, r/UKClinicalScientists, comunidades de NSHCS. Ahí está tu público.

---

## 7. Próximos pasos

Te he montado:

1. Este documento.
2. Un **prototipo del blog** (HTML/CSS/JS, bilingüe, listo para analítica) en la carpeta del proyecto.
3. Una **plantilla de post** y un **post de bienvenida de ejemplo** en ES/EN.

Lo que necesitamos decidir contigo en la próxima vuelta:

- **Seudónimo** (te di opciones arriba).
- **Nombre del blog**. Sugerencias: *Notes from a Trainee*, *Cuaderno HSST*, *Bata y Café*, *The Specialist Years*, *Diario de Bata*.
- **Tema del primer post real**. Cuéntame una experiencia (buena o mala) y te ayudo a darle forma.

---
