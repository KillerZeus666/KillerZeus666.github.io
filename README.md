# Katheryn Guasca · Portafolio web

**Ingeniera de Sistemas · Full-Stack & Cloud / Datos & BI** (Pontificia Universidad Javeriana, Bogotá).

Sitio: https://killerzeus666.github.io

## Destacados
- Bilingüe ES/EN: el idioma elegido se guarda y actualiza `<html lang>`, el título y los metadatos.
- Diseño oscuro de alto contraste, responsivo de 360px a escritorio.
- Sección de proyectos destacados: KNET, NISAR Hazard Watch, VITA+ y Looksoon.
- Accesible: navegación por teclado, `:focus-visible`, `prefers-reduced-motion` y formulario con validación en línea.
- SEO y Open Graph para que el enlace muestre una vista previa al compartirlo.

## Stack
Angular 16 · TypeScript · CSS (variables de diseño) · EmailJS · Font Awesome · Google Fonts (Inter, Space Grotesk)

## Estructura
```
/                 ← build de producción que publica GitHub Pages (no editar a mano)
/proyecto         ← código fuente Angular
  src/app/i18n.ts ← todos los textos ES/EN y los datos de proyectos
  src/assets/     ← imágenes locales (imgkt.jpg)
  scripts/deploy.mjs
```

## Desarrollo y despliegue
```bash
cd proyecto
npm install
npm start          # http://localhost:4200
npm run deploy     # compila y copia dist/proyecto a la raíz del repo
```
Después haz commit y push de la raíz para publicar en GitHub Pages.
