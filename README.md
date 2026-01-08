# 🌮 Sanguchito - Menú Digital

Menú digital moderno y profesional para restaurante, construido con HTML, CSS y JavaScript puro.

## ✨ Características

- ✅ Diseño responsive y mobile-first
- ✅ Carga dinámica desde JSON
- ✅ Formato de precios con separador de miles
- ✅ Estilo elegante inspirado en menú artesanal
- ✅ Sin frameworks - solo HTML, CSS y JS vanilla
- ✅ Listo para deploy en Vercel

## 🚀 Deploy en Vercel

1. Sube el proyecto a un repositorio de GitHub
2. Importa el repositorio en [Vercel](https://vercel.com)
3. Deploy automático - sin configuración adicional necesaria

También puedes usar Vercel CLI:

```bash
npm i -g vercel
vercel
```

## 📝 Cómo cambiar precios

Edita el archivo `menu-data.json`:

```json
{
  "name": "Clásico Italiano",
  "description": "Jamón, queso mantecoso...",
  "price": 4500  ← Cambia este valor
}
```

Los precios se muestran automáticamente con formato de moneda chilena (CLP).

### Cambiar la moneda

En `app.js`, línea 13-18, modifica:

```javascript
const formatter = new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',  ← Cambia a 'USD', 'EUR', 'MXN', etc.
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
});
```

## 🍔 Cómo agregar platos

### Agregar un plato a una categoría existente

En `menu-data.json`, dentro del array `items` de la categoría:

```json
{
  "name": "Nuevo Plato",
  "description": "Descripción deliciosa del plato",
  "price": 5000
}
```

### Agregar una nueva categoría

En `menu-data.json`, dentro del array `categories`:

```json
{
  "name": "Bebidas",
  "items": [
    {
      "name": "Limonada Natural",
      "description": "Limones frescos, menta y jengibre",
      "price": 2500
    }
  ]
}
```

## 📁 Estructura del proyecto

```
sanguchito/
├── index.html          # Estructura HTML principal
├── styles.css          # Estilos visuales
├── app.js             # Lógica de carga del menú
├── menu-data.json     # Datos del menú (EDITABLE)
└── README.md          # Esta documentación
```

## 🎨 Personalización de colores

En `styles.css`, líneas 10-15, modifica las variables CSS:

```css
:root {
    --color-primary: #D87A56;        /* Color principal (terracota) */
    --color-primary-light: #E89672;  /* Variante más clara */
    --color-text: #2C2416;           /* Color del texto */
    --color-background: #FAF8F5;     /* Fondo de la página */
    --color-paper: #FFFFFF;          /* Fondo de las tarjetas */
}
```

## 🔧 Desarrollo local

Simplemente abre `index.html` en tu navegador, o usa un servidor local:

```bash
# Opción 1: Python
python -m http.server 8000

# Opción 2: Node.js
npx serve

# Opción 3: PHP
php -S localhost:8000
```

Luego visita `http://localhost:8000`

## 📱 Compatibilidad

- ✅ Chrome, Firefox, Safari, Edge (últimas 2 versiones)
- ✅ iOS Safari 12+
- ✅ Android Chrome 80+
- ✅ Funciona sin conexión después de la primera carga

## 💡 Tips

- **Precios actualizados**: Solo edita el JSON y recarga la página
- **Fotos de platos**: Puedes agregar un campo `"image": "url"` en cada item
- **Horarios**: Agrega información en el header editando `index.html`
- **Redes sociales**: Agrega enlaces en el footer

## 📄 Licencia

Código libre para uso comercial y personal.

---

**¿Preguntas?** Revisa el código comentado en `app.js` 🚀
