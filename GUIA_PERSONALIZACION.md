# Guía de Personalización - Gamer Lanus

Esta guía te muestra exactamente dónde y cómo personalizar tu página web con tu logo, información de contacto y productos.

---

## 1. CAMBIAR EL LOGO

### Ubicación del archivo: `client/src/components/Header.tsx`

**Busca esta sección (línea ~36):**

```tsx
{/* Logo */}
<div className="flex-shrink-0">
  <h1 className="text-display text-xl md:text-2xl font-bold tracking-tight">
    <span className="text-foreground">COMPRA</span>
    <span className="text-primary">GAMER</span>
  </h1>
</div>
```

**Reemplázalo por:**

```tsx
{/* Logo */}
<div className="flex-shrink-0">
  <img 
    src="/logo-gamer-lanus.png" 
    alt="Gamer Lanus" 
    className="h-12 w-auto"
  />
</div>
```

**Luego:**
1. Coloca tu archivo de logo en la carpeta: `client/public/logo-gamer-lanus.png`
2. Ajusta el tamaño con `h-12` (puedes cambiar a `h-10`, `h-14`, `h-16` según necesites)

---

## 2. CAMBIAR NOMBRE Y DATOS DE CONTACTO

### Ubicación: `client/src/pages/Home.tsx`

**Busca la sección del Footer (línea ~290) y reemplaza:**

```tsx
<h3 className="text-display text-xl font-bold mb-4 text-foreground">
  <span className="text-foreground">COMPRA</span>
  <span className="text-primary">GAMER</span>
</h3>
```

**Por:**

```tsx
<h3 className="text-display text-xl font-bold mb-4 text-foreground">
  <span className="text-foreground">GAMER</span>
  <span className="text-primary">LANUS</span>
</h3>
```

**Para agregar tus datos de contacto, busca esta sección en el footer y actualiza:**

```tsx
<div>
  <h4 className="text-display font-bold mb-4 text-foreground">¿Trabajá con nosotros?</h4>
  <p className="text-sm text-muted-foreground mb-4">
    Envianos tu CV
  </p>
</div>
```

**Reemplázalo por:**

```tsx
<div>
  <h4 className="text-display font-bold mb-4 text-foreground">Contacto</h4>
  <ul className="space-y-2 text-sm text-muted-foreground">
    <li>📧 <a href="mailto:gamerlanuss@gmail.com" className="hover:text-primary">gamerlanuss@gmail.com</a></li>
    <li>📱 <a href="https://wa.me/541122855283" className="hover:text-primary">+54 11 2285-5283</a></li>
    <li>📸 <a href="https://instagram.com/Gamer_lanus" className="hover:text-primary">@Gamer_lanus</a></li>
  </ul>
</div>
```

---

## 3. AGREGAR TUS PRODUCTOS

### Ubicación: `client/src/pages/Home.tsx`

**Busca la sección "Featured Products" (línea ~50):**

```tsx
const featuredProducts = [
  {
    image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=400&h=400&fit=crop",
    title: "Auriculares Inalámbricos Logitech G435 Wireless 2.4GHz Bluetooth",
    price: "232.950",
    badge: "DESTACADO"
  },
  // ... más productos
];
```

**Para agregar TUS productos, reemplaza con tu información:**

```tsx
const featuredProducts = [
  {
    image: "URL_DE_TU_IMAGEN_1",
    title: "Nombre de tu producto 1",
    price: "15000",
    badge: "DESTACADO"
  },
  {
    image: "URL_DE_TU_IMAGEN_2",
    title: "Nombre de tu producto 2",
    price: "25000",
  },
  {
    image: "URL_DE_TU_IMAGEN_3",
    title: "Nombre de tu producto 3",
    price: "8500",
    badge: "OFERTA"
  },
];
```

**Ejemplo completo:**

```tsx
const featuredProducts = [
  {
    image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=400&h=400&fit=crop",
    title: "Auriculares Gamer RGB Inalámbricos",
    price: "15000",
    badge: "DESTACADO"
  },
  {
    image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=400&fit=crop",
    title: "Teclado Mecánico Gaming RGB",
    price: "25000",
  },
  {
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop",
    title: "Mouse Gaming 6400 DPI",
    price: "8500",
    oldPrice: "12000",
  },
  {
    image: "https://images.unsplash.com/photo-1623998021450-85c29c644e0d?w=400&h=400&fit=crop",
    title: "Headset Profesional Gaming",
    price: "18500",
  },
];
```

---

## 4. AGREGAR PRODUCTOS A OTRAS SECCIONES

### Sección "Últimas Novedades"

**Busca (línea ~60):**

```tsx
const newProducts = [
  {
    image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=400&h=400&fit=crop",
    title: "SSD Gamer Razer Negra y Verde 1TB",
    price: "226.150",
  },
  // ...
];
```

**Personaliza con tus productos nuevos:**

```tsx
const newProducts = [
  {
    image: "URL_DE_IMAGEN",
    title: "Tu producto nuevo 1",
    price: "20000",
  },
  {
    image: "URL_DE_IMAGEN",
    title: "Tu producto nuevo 2",
    price: "30000",
  },
];
```

---

## 5. CAMBIAR CATEGORÍAS

**Busca la sección "Categories" (línea ~70):**

```tsx
const categories = [
  { name: "PROCESADORES", image: "URL_IMAGEN" },
  { name: "PLACAS DE VIDEO", image: "URL_IMAGEN" },
  // ...
];
```

**Personaliza con tus categorías:**

```tsx
const categories = [
  { name: "AURICULARES", image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=400&h=400&fit=crop" },
  { name: "TECLADOS", image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=400&fit=crop" },
  { name: "MOUSES", image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop" },
  { name: "MONITORES", image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=400&fit=crop" },
];
```

---

## 6. CAMBIAR MARCAS

**Busca en el Footer (línea ~280):**

```tsx
{["intel", "CORSAIR", "ASUS", "EVGA", "Lian Li"].map((brand, index) => (
```

**Reemplaza con tus marcas:**

```tsx
{["LOGITECH", "RAZER", "CORSAIR", "STEELSERIES", "HYPERX"].map((brand, index) => (
```

---

## 7. CÓMO OBTENER URLs DE IMÁGENES

Tienes varias opciones:

### Opción 1: Usar Unsplash (GRATIS)
- Ve a https://unsplash.com
- Busca el producto que quieres
- Copia la URL de la imagen
- Usa ese URL en tu código

### Opción 2: Subir tus propias imágenes
1. Coloca tus imágenes en: `client/public/images/`
2. Usa la ruta: `/images/tu-imagen.jpg`

### Opción 3: Usar URLs directas
Si tienes un servidor o hosting, usa la URL completa de tu imagen

---

## 8. CAMBIAR COLORES

Si quieres cambiar los colores rojo/naranja por otros:

**Ubicación: `client/src/index.css`**

**Busca (línea ~50):**

```css
:root {
  /* Gaming Maximalista Theme - Dark base with red/orange accents */
  --primary: oklch(0.55 0.22 25); /* Red #e63946 */
  --secondary: oklch(0.62 0.18 45); /* Orange #ff6b35 */
```

**Cambia los valores oklch por otros colores. Ejemplos:**

- Azul: `oklch(0.55 0.22 250)`
- Verde: `oklch(0.55 0.22 150)`
- Púrpura: `oklch(0.55 0.22 300)`

---

## 9. CAMBIAR TEXTOS PRINCIPALES

### Hero Banner

**Busca (línea ~86):**

```tsx
<h2 className="text-display text-3xl md:text-5xl lg:text-6xl font-bold mb-4 text-foreground leading-tight">
  ARRANCÁ EL AÑO<br />
  <span className="text-primary">MEJOR EQUIPADO</span>
</h2>
```

**Personaliza:**

```tsx
<h2 className="text-display text-3xl md:text-5xl lg:text-6xl font-bold mb-4 text-foreground leading-tight">
  EQUÍPATE CON<br />
  <span className="text-primary">GAMER LANUS</span>
</h2>
```

---

## 10. ESTRUCTURA DE CARPETAS

```
client/
├── public/
│   ├── logo-gamer-lanus.png    ← Tu logo aquí
│   └── images/                 ← Tus imágenes de productos
│       ├── producto1.jpg
│       ├── producto2.jpg
│       └── ...
├── src/
│   ├── pages/
│   │   └── Home.tsx            ← Edita aquí los productos
│   ├── components/
│   │   ├── Header.tsx          ← Edita aquí el logo
│   │   └── ProductCard.tsx
│   ├── index.css               ← Edita aquí los colores
│   └── App.tsx
└── index.html
```

---

## 11. CÓMO GUARDAR Y PUBLICAR

1. **Guarda tus cambios** en los archivos
2. **Abre el navegador** en `http://localhost:3000` para ver los cambios
3. **Cuando esté listo**, contacta para publicar tu sitio

---

## RESUMEN RÁPIDO

| Qué cambiar | Dónde | Línea aprox. |
|---|---|---|
| Logo | `Header.tsx` | 36 |
| Nombre tienda | `Home.tsx` | 290 |
| Contacto | `Home.tsx` | 300 |
| Productos destacados | `Home.tsx` | 50 |
| Productos nuevos | `Home.tsx` | 60 |
| Categorías | `Home.tsx` | 70 |
| Marcas | `Home.tsx` | 280 |
| Colores | `index.css` | 50 |
| Textos principales | `Home.tsx` | 86 |

---

¿Necesitas ayuda con algo específico? Pregunta en cualquier momento.
