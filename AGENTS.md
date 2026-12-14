# AGENTS.md — Kodigo Music

App web tipo Spotify/Apple Music simplificada.

## Reglas del agente
- Haz SOLO lo que se pide. Nada extra.
- No toques archivos que no estén relacionados con la tarea.
- No instales dependencias sin permiso explícito.
- No leas archivos innecesarios; abre solo lo que la tarea requiere.
- No revises el historial de git a menos que se pida.
- Respuestas cortas, sin explicaciones largas.
- Al terminar cada tarea, entrega un resumen de 5 líneas máximo de lo que hiciste.

## Stack y restricciones
- React + Vite + JavaScript (NO TypeScript).
- react-router-dom para rutas.
- CSS normal con variables. NO Tailwind ni librerías de UI.
- Diseño responsive (mobile first).
- Estado con useState / useEffect (y hooks propios en src/hooks).
- Código simple, funcional y ordenado. Nada sobrecomplicado.

## Estructura
- `src/api/` — datos y funciones de acceso (canciones, géneros).
- `src/components/` — componentes reutilizables (SongCard, SearchBar, Navbar, formularios).
- `src/pages/` — páginas por ruta (Inicio, Biblioteca; extra: detalle de género).
- `src/hooks/` — hooks personalizados.
- `src/styles/` — CSS. `variables.css` es la única fuente de colores y fuentes.
- `references/` — capturas de diseño (solo lectura, fuera de src).

## Funcionalidades
1. Inicio: muestra música popular.
2. Barra de búsqueda: filtra por nombre o género mientras se escribe.
3. Página Biblioteca.
4. Rutas: `/` (Inicio) y `/biblioteca` (mínimo). Extra posterior: `/genero/:id`.
5. Tarjeta de canción: póster, nombre y autor.
6. Formulario (ej. agregar canción) con validaciones: no permite enviar campos vacíos y muestra errores.

## Uso de references/
- Solo consulta la imagen relevante y únicamente en tareas de estilos/UI.
  - `home.png` → Inicio
  - `biblioteca.png` → Biblioteca
  - `formularios.png` → Formularios
  - `detalle.png` → Detalle de género
- No abras imágenes en tareas de lógica o sin relación con UI.
- Son referencia visual, no código.

## Estilos
- Colores y fuentes se definen UNA sola vez en `src/styles/variables.css`.
- Los componentes usan `var(--...)`; nunca valores hardcodeados.
