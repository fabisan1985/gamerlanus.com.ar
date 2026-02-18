# 🎮 Gamer Lanus - Tienda Online

Bienvenido a tu página web personalizada de Gamer Lanus. Este documento te guía paso a paso para instalar, personalizar y lanzar tu tienda online.

---

## 📋 CONTENIDO DEL PROYECTO

```
compragamer-replica/
├── client/                          # Código del sitio web
│   ├── public/                      # Archivos públicos (logo, imágenes)
│   ├── src/
│   │   ├── pages/Home.tsx          # Página principal (EDITA AQUÍ TUS PRODUCTOS)
│   │   ├── components/Header.tsx   # Header con logo (EDITA AQUÍ TU LOGO)
│   │   ├── index.css               # Estilos y colores
│   │   └── ...
│   └── index.html
├── package.json                     # Dependencias del proyecto
├── GUIA_PERSONALIZACION.md         # Guía detallada de cambios
└── README_GAMER_LANUS.md           # Este archivo
```

---

## 🚀 INSTALACIÓN RÁPIDA

### Paso 1: Descargar e instalar Node.js

1. Ve a https://nodejs.org/
2. Descarga la versión LTS (recomendada)
3. Instala siguiendo los pasos del instalador

### Paso 2: Descargar el proyecto

1. Descarga el archivo `compragamer-gamer-lanus.zip`
2. Descomprime en una carpeta (ej: `C:\Mis Documentos\gamer-lanus`)

### Paso 3: Instalar dependencias

1. Abre la terminal/cmd en la carpeta del proyecto
2. Ejecuta:

```bash
npm install
```

O si tienes pnpm:

```bash
pnpm install
```

### Paso 4: Ejecutar en desarrollo

```bash
npm run dev
```

Verás algo como:
```
➜  Local:   http://localhost:3000/
```

Abre esa URL en tu navegador. ¡Tu sitio está corriendo!

---

## 🎨 PERSONALIZACIÓN RÁPIDA

### 1️⃣ CAMBIAR EL LOGO

**Archivo:** `client/src/components/Header.tsx` (línea ~36)

**Busca:**
```tsx
<h1 className="text-display text-xl md:text-2xl font-bold tracking-tight">
  <span className="text-foreground">COMPRA</span>
  <span className="text-primary">GAMER</span>
</h1>
```

**Reemplaza por:**
```tsx
<img 
  src="/logo-gamer-lanus.png" 
  alt="Gamer Lanus" 
  className="h-12 w-auto"
/>
```

**Luego:** Coloca tu archivo de logo en `client/public/logo-gamer-lanus.png`

---

### 2️⃣ AGREGAR TUS PRODUCTOS

**Archivo:** `client/src/pages/Home.tsx` (línea ~50)

**Busca:**
```tsx
const featuredProducts = [
  {
    image: "https://images.unsplash.com/...",
    title: "Auriculares Inalámbricos...",
    price: "232.950",
    badge: "DESTACADO"
  },
  // más productos...
];
```

**Reemplaza con TUS productos:**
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
];
```

**Cómo obtener URLs de imágenes:**
- Ve a https://unsplash.com
- Busca "gaming headphones", "gaming keyboard", etc.
- Copia la URL de la imagen
- Pégala en tu código

---

### 3️⃣ CAMBIAR NOMBRE Y CONTACTO

**Archivo:** `client/src/pages/Home.tsx` (línea ~290 en el footer)

**Busca:**
```tsx
<h3 className="text-display text-xl font-bold mb-4 text-foreground">
  <span className="text-foreground">COMPRA</span>
  <span className="text-primary">GAMER</span>
</h3>
```

**Reemplaza:**
```tsx
<h3 className="text-display text-xl font-bold mb-4 text-foreground">
  <span className="text-foreground">GAMER</span>
  <span className="text-primary">LANUS</span>
</h3>
```

**Para agregar tus datos de contacto, busca:**
```tsx
<div>
  <h4 className="text-display font-bold mb-4 text-foreground">¿Trabajá con nosotros?</h4>
  <p className="text-sm text-muted-foreground mb-4">
    Envianos tu CV
  </p>
</div>
```

**Reemplaza:**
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

### 4️⃣ CAMBIAR CATEGORÍAS

**Archivo:** `client/src/pages/Home.tsx` (línea ~70)

**Busca:**
```tsx
const categories = [
  { name: "PROCESADORES", image: "..." },
  { name: "PLACAS DE VIDEO", image: "..." },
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

## 📝 EDITAR ARCHIVOS

### Con Visual Studio Code (RECOMENDADO)

1. Descarga VS Code: https://code.visualstudio.com/
2. Abre la carpeta del proyecto en VS Code
3. Edita los archivos directamente
4. Guarda (Ctrl+S)
5. El navegador se actualiza automáticamente

### Con Bloc de Notas

1. Click derecho en el archivo → Abrir con → Bloc de Notas
2. Realiza los cambios
3. Guarda (Ctrl+S)
4. Recarga el navegador (F5)

---

## 🔧 COMANDOS ÚTILES

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo (http://localhost:3000)
npm run dev

# Compilar para producción
npm run build

# Previsualizar la compilación
npm run preview

# Verificar errores de TypeScript
npm run check

# Formatear código
npm run format
```

---

## 📊 ESTRUCTURA DE DATOS DE PRODUCTOS

Cada producto tiene esta estructura:

```tsx
{
  image: "URL_DE_LA_IMAGEN",        // URL de la imagen del producto
  title: "Nombre del producto",      // Nombre que aparece en la tarjeta
  price: "15000",                    // Precio (sin símbolo $)
  oldPrice: "20000",                 // (OPCIONAL) Precio anterior si hay descuento
  badge: "DESTACADO"                 // (OPCIONAL) Badge que aparece en la esquina
}
```

**Ejemplos de badges:**
- `"DESTACADO"`
- `"OFERTA"`
- `"NUEVO"`
- `"AGOTADO"`

---

## 🎨 CAMBIAR COLORES

**Archivo:** `client/src/index.css` (línea ~50)

Los colores están definidos en formato OKLCH:

```css
--primary: oklch(0.55 0.22 25);      /* Rojo */
--secondary: oklch(0.62 0.18 45);    /* Naranja */
```

**Ejemplos de colores:**
- Azul: `oklch(0.55 0.22 250)`
- Verde: `oklch(0.55 0.22 150)`
- Púrpura: `oklch(0.55 0.22 300)`
- Rosa: `oklch(0.55 0.22 330)`

---

## 🌐 PUBLICAR TU SITIO

Cuando esté listo para publicar, tienes varias opciones:

### Opción 1: Vercel (GRATIS y fácil)
1. Ve a https://vercel.com
2. Conecta tu repositorio de GitHub
3. Vercel despliega automáticamente

### Opción 2: Netlify (GRATIS)
1. Ve a https://netlify.com
2. Arrastra y suelta tu carpeta `dist/`
3. Tu sitio está en línea

### Opción 3: Hosting tradicional
1. Ejecuta: `npm run build`
2. Sube la carpeta `dist/` a tu hosting
3. Configura el servidor para servir `index.html`

---

## 🐛 SOLUCIONAR PROBLEMAS

### El sitio no carga
- Asegúrate de ejecutar `npm run dev`
- Verifica que el puerto 3000 esté disponible
- Recarga el navegador (Ctrl+F5)

### Los cambios no se ven
- Guarda el archivo (Ctrl+S)
- Recarga el navegador (F5)
- Si persiste, reinicia con `npm run dev`

### Error: "npm: command not found"
- Node.js no está instalado
- Descarga e instala desde https://nodejs.org/

### Las imágenes no cargan
- Verifica que la URL sea correcta
- Prueba con una URL de Unsplash
- Asegúrate de que la URL sea accesible públicamente

---

## 📚 RECURSOS ÚTILES

- **Unsplash (imágenes gratis):** https://unsplash.com
- **Node.js:** https://nodejs.org/
- **VS Code:** https://code.visualstudio.com/
- **Documentación React:** https://react.dev
- **Tailwind CSS:** https://tailwindcss.com

---

## 💬 CONTACTO Y SOPORTE

Si tienes preguntas o necesitas ayuda:

- 📧 Email: gamerlanuss@gmail.com
- 📱 WhatsApp: +54 11 2285-5283
- 📸 Instagram: @Gamer_lanus

---

## ✅ CHECKLIST DE PERSONALIZACIÓN

- [ ] Cambié el logo
- [ ] Agregué mis productos destacados
- [ ] Cambié el nombre de la tienda
- [ ] Agregué mis datos de contacto
- [ ] Personalicé mis categorías
- [ ] Cambié los colores si lo deseé
- [ ] Probé todo en el navegador
- [ ] Estoy listo para publicar

---

¡Listo! Tu tienda online está personalizada y lista para usar. 🎮✨

Para más detalles, consulta **GUIA_PERSONALIZACION.md**
