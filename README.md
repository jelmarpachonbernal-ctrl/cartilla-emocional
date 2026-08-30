# Cartilla Emocional

Una pequeña aplicación web para hacer un *check-in* emocional diario: elige cómo
te sientes, añade una nota y revisa tu historial y tus estadísticas de
emociones. Los registros se guardan localmente en el navegador
(`localStorage`).

Construida con **Vite + React + TypeScript**.

## Requisitos

- Node.js 22+
- npm 10+

## Puesta en marcha

```bash
npm ci          # instalar dependencias (usa el package-lock.json)
npm run dev     # servidor de desarrollo en http://localhost:5173
```

## Scripts disponibles

| Script            | Descripción                                        |
| ----------------- | -------------------------------------------------- |
| `npm run dev`     | Servidor de desarrollo con recarga en caliente.    |
| `npm run build`   | Comprobación de tipos + build de producción.       |
| `npm run preview` | Sirve la build de producción localmente.           |
| `npm run lint`    | Ejecuta ESLint sobre el proyecto.                  |
| `npm test`        | Ejecuta la batería de pruebas con Vitest.          |

## Estructura

```
src/
  components/   Componentes de UI (formulario, diario, estadísticas)
  data/         Catálogo de emociones
  hooks/        Hook useCheckIns (estado + persistencia)
  lib/          Lógica pura y almacenamiento (con pruebas)
  test/         Configuración de pruebas
```

## Entorno de Cloud Agents

El archivo `.cursor/environment.json` configura el entorno de desarrollo:
instala dependencias con `npm ci` y levanta el servidor de desarrollo
(`npm run dev`) en el puerto `5173`.
