# Cómo añadir contenido al juego

No hay que tocar código: **crea un `.json` en la carpeta y el juego lo carga solo.**

| Carpeta | Qué es |
| --- | --- |
| `offers/` | Ofertas que aparecen en el portal falso (y los emails que envían al candidatarse) |
| `emails/` | Emails sueltos (bienvenida, spam, newsletters…) |

## Textos traducibles

Cualquier texto puede ser un string simple (igual en todos los idiomas) o un objeto con un texto por idioma:

```json
"title": { "es": "Desarrollador Junior", "en": "Junior Developer" }
```

Si falta el idioma del jugador, se usa `en`, luego `es`, luego el primero que exista.

## Oferta (`offers/*.json`)

```json
{
  "id": "mi-oferta",                      // obligatorio, único
  "emoji": "🧑‍💻",
  "company": "Mi Empresa",                // obligatorio
  "title": { "es": "...", "en": "..." },  // obligatorio
  "location": "Madrid",
  "type": "Jornada completa",
  "salary": "20.000 €",
  "posted": "Hace 2 horas",
  "applicants": 120,
  "tags": ["React", "Pasión"],
  "description": "Texto largo. Admite saltos de línea con \\n y {{name}}, {{email}}, {{company}}, {{title}}",  // obligatorio
  "requirements": ["Req 1", "Req 2"],
  "emails": [
    {
      "delaySeconds": 10,
      "fromName": "Recursos Humanos",
      "fromAddress": "rrhh@empresa.example",
      "subject": "Re: {{title}}",
      "body": "Hola {{name}}, ..."
    }
  ]
}
```

### Emails de una oferta

- Se envían a la bandeja del jugador **al pulsar «Candidatarme»**, tras `delaySeconds` segundos (por defecto 0).
- Puedes poner varios para crear una historia: confirmación a los 5 s, entrevista a los 60 s, rechazo a los 120 s…
- `fromAddress` es opcional (por defecto `careers@<empresa>.example`).
- Variables: `{{name}}`, `{{email}}` (el email aleatorio del jugador), `{{company}}`, `{{title}}`.
- Si el jugador cierra la pestaña, los emails pendientes llegan igualmente al volver (con su hora correcta).

## Email suelto (`emails/*.json`)

Igual que un email de oferta pero con `id` obligatorio. Por defecto se envía **al empezar la partida** (`"trigger": "start"`).

```json
{ "id": "welcome", "delaySeconds": 1, "fromName": "Equipo", "subject": "Hola", "body": "..." }
```

## Idiomas de la interfaz

Los textos de la UI están en `src/locales/<codigo>.json`. Para añadir un idioma:
copia `en.json` a `fr.json`, traduce los valores y cambia `meta.name` (`"Français"`).
Aparecerá solo en el selector de idioma.
