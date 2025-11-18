# Full Stack Open — Parte 7: Ejercicios de Custom Hooks

Este repositorio contiene los ejercicios de la Parte 7 del curso "Full Stack Open" (ejercicios centrados en hooks personalizados y uso de hooks en aplicaciones React).

## Proyectos dentro de este repositorio

- `country-hook/` — Ejercicio para practicar hooks personalizados y efectos: `useField` y `useCountry`.
- `routed-anecdotes/` — Ejercicio que añade enrutamiento con `react-router-dom` y uso de un hook `useField` con `reset`.
- `ultimate-hooks/` — Ejercicio que combina hooks personalizados con `axios` y `json-server`; incluye `useResource` para abstraer llamadas a APIs.

---

## Objetivos principales

- Crear y reutilizar hooks personalizados: `useField`, `useCountry` y `useResource`.
- Separar lógica de obtención y manipulación de datos en hooks para mejorar la reutilización.
- Usar efectos (`useEffect`) correctamente e identificar dependencias.
- Integrar enrutamiento (`react-router-dom`) para páginas y rutas dinámicas (p. ej. detalles de anécdotas).
- Emplear `axios` para peticiones HTTP y `json-server` como API falsa en el entorno de desarrollo.

---

## Resumen por proyecto

### `country-hook`

- Qué hace: Permite buscar un país por nombre a través de la API pública `https://restcountries.com/v2/name/{name}`.
- Hooks principales:
  - `useField(type)`: maneja el estado e `onChange` de los inputs (controlado).
  - `useCountry(name)`: realiza la petición a la API de países y devuelve un objeto con `found` y `data`.
- Archivos importantes:
  - `src/App.jsx`: implementación de los hooks y el componente `Country` para mostrar los datos.
- Uso: No necesita servidor local. Solo en frontend.

### `routed-anecdotes`

- Qué hace: App de anécdotas con rutas para la lista de anécdotas, creación, detalle y página "about".
- Hooks principales:
  - `useField(type)`: hook personalizado que incluye `reset()` para limpiar inputs.
- Características:
  - Uso de `react-router-dom` (Router, Routes, Route, useNavigate, useParams).
  - Componentización (p. ej. `Anecdote.jsx`) para renderizar una anécdota individual.
  - Notificación temporal cuando se crea una nueva anécdota (se borra después con `setTimeout`).
- Archivos importantes:
  - `src/App.jsx`
  - `src/components/Anecdote.jsx`
  - `src/hooks/index.js`

### `ultimate-hooks`

- Qué hace: Ejemplifica hooks que consumen recursos (API REST), con un `json-server` local para simular un backend.
- Hooks principales:
  - `useField(type)` — control simple de inputs.
  - `useResource(baseUrl)` — hook que hace GET para leer recursos y POST para crear nuevos. Devuelve `[resources, service]` donde `service` expone la función `create`.
- Características:
  - Usa `axios` para peticiones.
  - Incluye `db.json` con datos de ejemplo para `notes` y `persons`.
  - Script `npm run server` en `package.json` para iniciar `json-server` en el puerto `3005`.

---

## Tecnologías / dependencias clave

- React 18
- Vite
- axios (para peticiones HTTP)
- react-router-dom (en `routed-anecdotes`) — versión 7
- json-server (en `ultimate-hooks`) — para mock API

---

## Cómo ejecutar cada subproyecto (Windows / PowerShell)

Ejemplo de comandos básicos: (ejecutar cada proyecto desde su carpeta)

1. Abrir PowerShell y moverse al proyecto:

```pwsh
cd c:\Dev\Full-Stack-Open\part7\country-hook
npm install
npm run dev
```

2. Para `routed-anecdotes`:

```pwsh
cd c:\Dev\Full-Stack-Open\part7\routed-anecdotes
npm install
npm run dev
```

3. Para `ultimate-hooks` (requiere `json-server`):

```pwsh
cd c:\Dev\Full-Stack-Open\part7\ultimate-hooks
npm install
# Inicia el json-server (API falsa) en el puerto 3005
npm run server
# Luego en otra terminal ejecuta:
npm run dev
```

- `npm run build` en cada carpeta produce la versión de producción (Vite).

---

## Notas y recomendaciones

- `ultimate-hooks/useResource` está pensado para ilustrar cómo encapsular fetching y mutación en un hook que devuelve tanto el recurso como un servicio con métodos.
- `routed-anecdotes` muestra navegación y páginas dinámicas usando `useParams` y `useNavigate`.
- `country-hook/useCountry` demuestra un hook que hace fetch condicionalmente cuando hay un `name` y maneja estados `found`/`not found`.
- Considera extraer y reutilizar `useField` en todos los proyectos como una dependencia o paquete si se repite.
- Para pruebas locales de APIs, `json-server` es suficiente; para pruebas más realistas, considera una capa que maneje errores y suspensiones con `React Query` u otras soluciones.

---

## Sugerencias de mejora / posibles extensiones

- Añadir validación y control de errores más detallado (loading, error states) para las peticiones HTTP.
- Implementar tests unitarios (Jest + React Testing Library) para los hooks y componentes.
- Normalizar el hook `useField` para permitir `reset` en `country-hook` y `ultimate-hooks`, igual que `routed-anecdotes`.
- Añadir un README por subproyecto con instrucciones concretas y especificaciones de endpoints.

---

## Recursos y créditos

- Ejercicios inspirados en: Full Stack Open — Parte 7 (https://fullstackopen.com/es/)
- API pública usada: https://restcountries.com/

---

Si quieres, puedo:

- Añadir secciones con ejemplos de uso de cada hook (pequeños snippets).
- Añadir instrucciones de desarrollo/despliegue más extendidas o tests de CI.

¡Dime si prefieres que traduzca o amplíe alguna parte! 😊
