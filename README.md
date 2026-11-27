# Repuestos Moto

Sitio web de una tienda de repuestos de moto de La Plata. Se pueden ver los productos, agregarlos al carrito, leer reseñas de clientes y mandar un mensaje desde el formulario de contacto. Es el proyecto final del curso de Front-End.

Sitio en vivo: https://brunozanetti09.github.io/Proyecto-Curso-Front---End-JS/

## Qué se puede hacer

- **Inicio**: presentación de la tienda con una galería de productos.
- **Productos**: el catálogo se trae de [Fake Store API](https://fakestoreapi.com/) con `fetch` y se muestra en cards con Flexbox. A esos productos se les suman tres repuestos propios cargados en el código, porque la API no guarda productos nuevos (sus POST son simulados). Los precios están en dólares porque así vienen de la API.
- **Carrito**: se pueden agregar productos, sumar o restar unidades, eliminar uno, vaciar todo y ver el total actualizado. El contador del menú se actualiza solo. El carrito se guarda en `localStorage`, así que no se pierde al recargar la página. El botón "Finalizar compra" simula la compra.
- **Reseñas**: opiniones de clientes organizadas con Grid.
- **Nosotros**: la historia de la tienda.
- **Contacto**: formulario en un modal (nombre, correo y mensaje). Se valida con JavaScript antes de enviarse y el envío se hace con [Formspree](https://formspree.io/).

## Tecnologías

- HTML5 con etiquetas semánticas (`header`, `nav`, `main`, `section`, `article`, `footer`)
- CSS3: Flexbox, Grid, media queries y fuentes de Google Fonts (Barlow)
- JavaScript sin librerías: `fetch`, manipulación del DOM y `localStorage`
- Font Awesome para los íconos
- Fake Store API y Formspree

## Cómo verlo en tu compu

Clonás el repositorio y abrís `index.html` en el navegador. No hace falta instalar nada, pero sí tener internet, porque los productos, las fuentes y los íconos se cargan desde la web.