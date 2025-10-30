# Pizzería Mamá Mía 🍕 — Hito 8 (Breve)

Aplicación React + Vite que simula una pizzería: catálogo, detalle, carrito y autenticación simulada.

## Qué incluye (Hito 8
- Rutas con React Router v6 (Home, Pizza, Cart, Login, Register, Profile, NotFound).
- useParams en `Pizza.jsx` para obtener `:id` y solicitar `GET /api/pizzas/:id`.
- Contexto de usuario con token simulado (`UserProvider`): `login`/`logout` y estado `token`.
- Navbar condicionado por `token` (Profile/Logout vs Login/Register).
- Botón Pagar deshabilitado si `token` es false (en `Cart.jsx`).
- Rutas protegidas: `/profile` requiere token; si hay token no permite `/login` ni `/register`.

## Ejecutar
1) Requisitos: Node 18+.
2) Instalar dependencias y correr en desarrollo.
3) Build de producción genera `docs/` (para GitHub Pages u hosting estático).

## Autor
Johanna Barrientos · Desafío Latam — Hito 8
