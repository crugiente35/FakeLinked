# FakeLinked · Simulador de búsqueda de empleo para juniors

Juego web que simula un navegador con dos pestañas:

- **FakeLinked** – portal parodia de LinkedIn con ofertas absurdas (y alguna buena).
- **PigeonMail** – tu bandeja de correo falsa, con un **email aleatorio** generado al empezar. Las ofertas te escriben ahí al candidatarte.

Hecho con **React + TypeScript + Vite** y **i18next** (internacionalización).

## Características

- 🌐 **Multi-idioma**: UI y contenido traducibles (incluye `es` y `en`). Añadir un idioma = añadir un JSON.
- 📂 **Ofertas por carpeta**: suelta un `.json` en `src/content/offers/` y aparece en el portal. Ver [`src/content/README.md`](src/content/README.md).
- ✉️ **Las ofertas envían correos** al email falso del jugador (con retraso configurable).
- 💾 **Guardado automático** de la sesión en `localStorage` (email, candidaturas, bandeja, idioma).
- 👋 Mensaje de bienvenida la primera vez («Bienvenido a buscar trabajo para un junior»).
- ↺ Menú ⋮ → «Reiniciar partida» genera un email nuevo.

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # genera dist/
npm run preview
```

## Publicar en GitHub Pages

1. Crea un repositorio en GitHub y sube el proyecto a la rama `main`:
   ```bash
   git init && git add . && git commit -m "Primer commit"
   git branch -M main
   git remote add origin https://github.com/<usuario>/<repo>.git
   git push -u origin main
   ```
2. En GitHub: **Settings → Pages → Source: GitHub Actions**.
3. Cada `push` a `main` ejecuta `.github/workflows/deploy.yml` y publica el juego en
   `https://<usuario>.github.io/<repo>/`.

(`vite.config.ts` usa `base: './'`, así que funciona con cualquier nombre de repositorio.)

## Estructura

```
src/
  content/
    offers/      ← una oferta por archivo .json
    emails/      ← emails sueltos (bienvenida, spam…)
  locales/       ← un archivo por idioma de la interfaz
  lib/           ← catálogo (carga carpetas), identidad aleatoria, guardado, traducción
  store/         ← estado del juego + reloj de entrega de emails
  components/    ← BrowserFrame, JobsApp, MailApp, WelcomeModal
```

## Actualizar el juego

- **Nuevas ofertas/emails/idiomas**: solo archivos JSON (sin tocar código).
- **Cambios de formato guardado**: sube `version` en `src/lib/storage.ts` y `src/types.ts` para invalidar partidas antiguas.
- **Dependencias**: `npm update` (o Dependabot/Renovate en GitHub).

> Los dominios de correo del juego usan `.example`, reservado para ejemplos: nunca son direcciones reales.

## Disclaimer
Juego creado como broma (todo, menos este mensaje ha sido creado por Claude) mientras juego a la version real de la busqueda de empleo.
Podeis hacer forks y añadir nuevas ofertas, idiomas, etc.