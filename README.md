# Evaluación Final — Computación en Internet 3

Frontend en **Next.js 16** (App Router). Es el mismo proyecto DashStudents que trabajamos en clase: la autenticación, los estudiantes y los componentes base **ya funcionan**. Úsalos como referencia del estilo de código que se espera.

Tu trabajo es construir la sección **`programs`** (programas académicos), completando los 4 retos marcados con `// TODO`.

## Tiempo estimado

2 horas.

## Requisitos e instalación

- Node.js 20.9+, pnpm y Docker.

1. Levanta la API (carpeta `2026-2-parcial-final-api`, sigue su README) y carga los datos: `GET http://localhost:9000/api/seed`.
2. En este proyecto:

   ```bash
   pnpm install
   cp .env.example .env.local
   pnpm dev          # http://localhost:3000
   ```

| Rol | Email | Contraseña |
|---|---|---|
| admin | `admin@icesi.edu.co` | `Admin12345` |
| teacher | `teacher@icesi.edu.co` | `Teacher12345` |

> Este proyecto usa Next.js 16 con `cacheComponents`. Si dudas de una API, consulta `node_modules/next/dist/docs/`.

## Dónde trabajar

Busca los comentarios `// TODO` en `app/(dashboard)/programs/`, `components/programs/`, `lib/program-api.ts` y `proxy.ts`.

Ya te entregamos `interfaces/program.interface.ts`, `components/SearchInput.tsx`, los links del `Sidebar` y la página `/programs/new`. Puedes crear los archivos que necesites.

**Reglas generales**

- Las llamadas a la API se hacen **solo en el servidor** (Server Components y Server Actions).
- Los textos entre comillas deben aparecer **exactamente** así (sin tildes, como el resto del proyecto).
- Los botones de los formularios deben ser de tipo `submit`.

---

## Reto 1 — Lista de programas

`/programs` · `GET /api/program`

- [ ] `getPrograms()` en `lib/program-api.ts` usa `"use cache"`, `cacheLife` y `cacheTag("programs")`. Pide todos con `limit`.
- [ ] La página es un Server Component y muestra una tabla con nombre, código y créditos. El nombre es un link a `/programs/[id]`.
- [ ] `?q=` filtra por **nombre o código**, sin distinguir mayúsculas. Escribir en el buscador actualiza la URL.
- [ ] Paginación de **6 por página** con `?page=`, usando `Paginator`; cambiar de página conserva `q`.
- [ ] Debajo de la tabla se muestra el total filtrado: `"N programas"`.
- [ ] Sin resultados: `"No se encontraron programas"`.
- [ ] Mientras carga se ve un fallback de `Suspense`.

## Reto 2 — Detalle del programa

`/programs/[id]` · `GET /api/program/:id`

- [ ] Muestra nombre, código, créditos y los estudiantes (nombre y email).
- [ ] Sin estudiantes: `"Este programa no tiene estudiantes"`.
- [ ] `getProgram(id)` está cacheado con las etiquetas `"programs"` y `program-${id}`.
- [ ] `generateMetadata` pone el nombre del programa como título de la pestaña.
- [ ] Si el programa no existe **o** el id no es un UUID, se usa `notFound()` y `not-found.tsx` muestra `"Programa no encontrado"` con un link a `/programs`.

## Reto 3 — Crear programa

`/programs/new` · `POST /api/program`

- [ ] `ProgramForm` es un Client Component con `useActionState`; campos `name`, `code`, `credits`.
- [ ] El botón muestra un estado de envío (`"Creando programa..."`).
- [ ] La Server Action obtiene el token en el servidor; sin token redirige a `/login?from=/programs/new`.
- [ ] Errores en el formulario: `409` → `"Ya existe un programa con ese nombre o codigo"`; `403` → `"Solo un administrador puede crear programas"`; `400` → el mensaje de la API. `401` → redirige a login.
- [ ] Al crear, invalida la lista con `updateTag` y redirige al detalle del programa nuevo.

## Reto 4 — Asignar estudiantes y proteger rutas

`PATCH /api/program/:id/students`

- [ ] En el detalle, un formulario con un checkbox por cada estudiante que **no** está en el programa (`name="studentIds"`, `value` = id).
- [ ] La Server Action recibe el id del programa con `bind` y obtiene el token en el servidor.
- [ ] Sin selección: `"Selecciona al menos un estudiante"`. `403` → `"Solo un administrador puede asignar estudiantes"`.
- [ ] Al asignar, el detalle muestra los estudiantes **sin recargar la página**, y asignaciones sucesivas se acumulan.
- [ ] `proxy.ts` protege `/programs`, `/programs/new` y `/programs/[id]`: sin sesión redirige a `/login?from=<ruta>`.

---

## Entrega

Haz commit y push a tu repositorio de GitHub Classroom antes de que termine el tiempo. Se revisará el último commit dentro del horario. **No subas tu `.env.local`.**

## Cuestionario

Responde además [QUIZ.md](QUIZ.md).
