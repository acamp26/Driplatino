# Pruebas de compatibilidad y rendimiento (HU-10)

## Cambios de esta historia

| Área | Cambio |
|---|---|
| Rendimiento | Imágenes reducidas a 900 px de ancho: 838 KB → 599 KB en total (−29 %) |
| Rendimiento | `main.js` con `defer`; imagen de "antes y después" con carga diferida (`loading="lazy"`) |
| Rendimiento | Imagen principal con tamaño declarado y `fetchpriority="high"` para evitar saltos de diseño |
| Accesibilidad | Enlace "Saltar al contenido" y región `<main>` en inicio y registro |
| Accesibilidad | Botón del menú con `aria-expanded`; carrito como diálogo (`role="dialog"`) oculto a lectores cuando está cerrado |
| Accesibilidad | El carrito se cierra con **Esc** y devuelve el foco al botón 🛒 |
| Accesibilidad | Contorno visible al navegar con teclado y respeto a "reducir movimiento" del sistema |
| SEO | Meta descripción en la página de registro |

## Pruebas automáticas realizadas (servidor local)

| Prueba | Resultado |
|---|---|
| Catálogo muestra 4 productos y el carrito suma bien | ✅ |
| Carrito: oculto al cargar, visible al abrir, se cierra con Esc | ✅ |
| Menú móvil abre y cambia `aria-expanded` a `true` | ✅ |
| Registro: 7 errores con el formulario vacío; se envía con datos válidos y consentimiento | ✅ |
| Sin imágenes rotas ni errores en la consola | ✅ |
| Sin desplazamiento horizontal a 375 px (móvil) y en escritorio | ✅ |

## Pruebas manuales pendientes (equipo QA)

| Dispositivo / navegador | Responsable | Resultado |
|---|---|---|
| Chrome (Windows) | | |
| Edge (Windows) | | |
| Chrome (Android) | | |
| Safari (iPhone) | | |
| Lighthouse — Rendimiento (meta ≥ 85) | | |
| Lighthouse — Accesibilidad | | |
| Navegación solo con teclado (Tab, Enter, Esc) | | |
