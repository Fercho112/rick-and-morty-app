# Rick & Morty App

Explorador de personajes de Rick and Morty con búsqueda, paginación y gestión de favoritos.

## Stack

React · Vite · Tailwind CSS · Context API · Rick and Morty API

## Correr el proyecto

```bash
npm install
npm run dev
```

## Funcionalidades

**Requeridas**
- Lista de personajes con los primeros 20 resultados de la API
- Modal de detalles al hacer clic en una tarjeta — se cierra con el botón o haciendo clic fuera
- Botón de favorito en cada tarjeta, con feedback visual (estrella amarilla cuando está activo)
- Sección de favoritos separada con su propio estado vacío

**Deseables**
- Paginación completa sobre los 826 personajes disponibles
- Búsqueda en tiempo real contra el endpoint `/character?name=` — no es un filtro local, busca en toda la API
- Arquitectura modular por componentes con responsabilidad única
- Estado global con Context API para favoritos y modal

## Decisiones técnicas

**AbortController + debounce**
Cada vez que el usuario cambia de página o escribe en el buscador, se cancela el request anterior antes de mandar el nuevo. Esto resuelve un problema "común", una respuesta lenta de otra página que puede llegar después y ocupar un lugar que no le corresponde, o un error en la búsqueda no se muestre. El debounce de 800ms reduce la frecuencia de peticiones y evita llegar al límite de la API con clicks rápidos.

**404 no es un error**
Cuando la búsqueda no encuentra resultados, la API devuelve 404. Ese caso se maneja en la capa de API como resultado vacío, no como error.

**Context API**
El estado de favoritos y del modal vive en un Context global. Cualquier componente que necesite saber si un personaje es favorito, o abrir el modal, lo consume directamente sin depender de sus padres.

## Easter eggs

- **Búsqueda sin resultados** — Morty aparece para informarte que tu búsqueda fue en vano.
- **Error inesperado** — Evil Morty sale a escena.
- **Pantalla de carga** — pequeño guiño para los que sí leen lo que aparece mientras esperan
