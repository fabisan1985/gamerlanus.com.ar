/**
 * Home Page - Gamer Lanus
 * Design: Vibrant Neon Gaming Theme
 * - Cyan, Rose, Yellow color scheme
 * - Neon effects and glows
 * - Informática & Juguetes sections
 * - Búsqueda y filtros en tiempo real
 */

import Header from "@/components/Header";
import ProductCard from "@/components/ProductCard";
import CartDrawer from "@/components/CartDrawer";
import WishlistDrawer from "@/components/WishlistDrawer";
import ProductFilters from "@/components/ProductFilters";
import { ChevronLeft, ChevronRight, Star, Zap, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useProductFilter, getUniqueCategories, getPriceRange, type Product } from "@/hooks/useProductFilter";

const heroImage = "https://private-us-east-1.manuscdn.com/sessionFile/lr1WoH6hbO8tZIj0EjqOCU/sandbox/4OOjufM3O5ZO3GkxNUXDP4-img-1_1771159113000_na1fn_Z2FtZXItbGFudXMtaGVyby1nYW1pbmc.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80";

const toysImage = "https://private-us-east-1.manuscdn.com/sessionFile/lr1WoH6hbO8tZIj0EjqOCU/sandbox/4OOjufM3O5ZO3GkxNUXDP4-img-2_1771159128000_na1fn_Z2FtZXItbGFudXMtdG95cy1zZWN0aW9u.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80";

const pcImage = "https://private-us-east-1.manuscdn.com/sessionFile/lr1WoH6hbO8tZIj0EjqOCU/sandbox/4OOjufM3O5ZO3GkxNUXDP4-img-3_1771159106000_na1fn_Z2FtZXItbGFudXMtY2F0ZWdvcnktcGM.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80";

const peripheralsImage = "https://private-us-east-1.manuscdn.com/sessionFile/lr1WoH6hbO8tZIj0EjqOCU/sandbox/4OOjufM3O5ZO3GkxNUXDP4-img-4_1771159106000_na1fn_Z2FtZXItbGFudXMtY2F0ZWdvcnktcGVyaXBoZXJhbHM.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80";

const toyCategoryImage = "https://private-us-east-1.manuscdn.com/sessionFile/lr1WoH6hbO8tZIj0EjqOCU/sandbox/4OOjufM3O5ZO3GkxNUXDP4-img-5_1771159120000_na1fn_Z2FtZXItbGFudXMtY2F0ZWdvcnktdG95cw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80";

// Productos reales de Tiendanube - Periféricos y Accesorios
const informaticaProducts = [
  {
    image: "https://dcdn-us.mitiendanube.com/stores/006/170/562/products/whatsapp-image-2025-06-28-at-15-28-12-c3727ddce92a6a8bab17511364902788-480-0.webp",
    title: "NKB-9107 // TECLADO MECÁNICO MULTIMEDIA RETROILUMINADO LED",
    price: "49000",
    badge: "DESTACADO",
    category: "Teclados"
  },
  {
    image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=400&fit=crop",
    title: "NOGA 8608 RGB GABINETE GAMER LED RGB COOLERS",
    price: "80000",
    badge: "OFERTA",
    category: "Gabinetes"
  },
  {
    image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=400&h=400&fit=crop",
    title: "NOGA NKB-9800 COMBO INALÁMBRICO 2.4G TECLADO + MOUSE",
    price: "30000",
    category: "Combos"
  },
  {
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop",
    title: "NOGA HORIZON S MOUSEPAD RGB",
    price: "16000",
    category: "Mousepads"
  },
  {
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=400&fit=crop",
    title: "NGA-90UD FUENTE UNIVERSAL PARA NOTEBOOKS",
    price: "40000",
    category: "Accesorios"
  },
  {
    image: "https://dcdn-us.mitiendanube.com/stores/006/170/562/products/89180-producto-joy-ps2-8975d8d9850b400da817511332363353-480-0.webp",
    title: "NG-MI9 MICRÓFONO INALÁMBRICO PARA CELULAR",
    price: "10000",
    category: "Micrófonos"
  },
];

// Productos reales de Tiendanube - Joysticks y Controles
const joystickProducts = [
  {
    image: "https://images.unsplash.com/photo-1586182191311-37fde95d4c38?w=400&h=400&fit=crop",
    title: "NOGA NG-4400X // JOYSTICK INALÁMBRICO PARA P4 NEGRO",
    price: "49000",
    badge: "POPULAR",
    category: "Joysticks"
  },
  {
    image: "https://images.unsplash.com/photo-1586182191311-37fde95d4c38?w=400&h=400&fit=crop",
    title: "NOGA NG-4400X // JOYSTICK INALÁMBRICO PARA P4 ROSA",
    price: "49000",
    category: "Joysticks"
  },
  {
    image: "https://images.unsplash.com/photo-1587829490301-51d440af01bb?w=400&h=400&fit=crop",
    title: "NG-4550X // JOYSTICK INALÁMBRICO PARA PC + P4",
    price: "49000",
    oldPrice: "55000",
    category: "Joysticks"
  },
  {
    image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=400&h=400&fit=crop",
    title: "JOYSTICK PS2 CON CABLE (GENERICO)",
    price: "12000",
    category: "Joysticks"
  },
  {
    image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=400&fit=crop",
    title: "JOYSTICK PS3 GENERICO BLUETOOTH",
    price: "22000",
    category: "Joysticks"
  },
  {
    image: "https://images.unsplash.com/photo-1587829490301-51d440af01bb?w=400&h=400&fit=crop",
    title: "JOYSTICK XBOX 360 INALAMBRICO GENERICO",
    price: "30000",
    category: "Joysticks"
  },
];

// Productos de Auriculares
const headphoneProducts = [
  {
    image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=400&h=400&fit=crop",
    title: "NG-BTWINS 38 // AURICULARES TWINS TOUCH CONTROL",
    price: "18000",
    category: "Auriculares"
  },
  {
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop",
    title: "NOGA NGX-BTWINS 2 // AURICULARES LOW LATENCY IDEAL PARA GAMING",
    price: "18000",
    badge: "GAMING",
    category: "Auriculares"
  },
  {
    image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=400&fit=crop",
    title: "NOGA NG-BTWINS 33 // AURICULARES TRUE WIRELESS STEREO BT EARBUDS TÁCTILES",
    price: "15000",
    category: "Auriculares"
  },
  {
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=400&fit=crop",
    title: "NOGA NG-BTWINS 37 TWINS TOUCH CONTROL",
    price: "16000",
    category: "Auriculares"
  },
  {
    image: "https://images.unsplash.com/photo-1587829490301-51d440af01bb?w=400&h=400&fit=crop",
    title: "NOGA NG-BTWINS 25 // AURICULARES TRUE WIRELESS STEREO BT EARBUDS",
    price: "12000",
    category: "Auriculares"
  },
  {
    image: "https://images.unsplash.com/photo-1586182191311-37fde95d4c38?w=400&h=400&fit=crop",
    title: "NOGA NG-922BT AURICULARES ARIS BLUETOOTH",
    price: "22000",
    category: "Auriculares"
  },
];

// Productos reales de Tiendanube - Juguetes
const toyProducts = [
  {
    image: "https://dcdn-us.mitiendanube.com/stores/006/170/562/products/whatsapp-image-2025-06-28-at-15-28-12-c3727ddce92a6a8bab17511364902788-480-0.webp",
    title: "SOBRES DE CARTAS POKEMON, SONIC, DRAGON BALL X2",
    price: "1000",
    badge: "NUEVO",
    category: "Cartas"
  },
  {
    image: "https://images.unsplash.com/photo-1586182191311-37fde95d4c38?w=400&h=400&fit=crop",
    title: "Drone E88 Pro",
    price: "40000",
    oldPrice: "45000",
    badge: "OFERTA",
    category: "Drones"
  },
  {
    image: "https://images.unsplash.com/photo-1586182191311-37fde95d4c38?w=400&h=400&fit=crop",
    title: "CONSOLA GAME STICK",
    price: "39000",
    category: "Consolas"
  },
  {
    image: "https://images.unsplash.com/photo-1587829490301-51d440af01bb?w=400&h=400&fit=crop",
    title: "TV BOX CON MAGIS INSTALADO",
    price: "39000",
    category: "TV Box"
  },
  {
    image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=400&h=400&fit=crop",
    title: "NOGA NKB-350 COMBO GAMER TECLADO + MOUSE",
    price: "12000",
    category: "Combos"
  },
  {
    image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=400&fit=crop",
    title: "NOGA S5700 COMBO INALÁMBRICO 2.4G TECLADO + MOUSE",
    price: "25000",
    category: "Combos"
  },
];

const categories = [
  { name: "PERIFÉRICOS", image: peripheralsImage, color: "from-cyan-500 to-blue-500" },
  { name: "JOYSTICKS", image: "https://images.unsplash.com/photo-1587829490301-51d440af01bb?w=400&h=400&fit=crop", color: "from-rose-500 to-pink-500" },
  { name: "AURICULARES", image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=400&h=400&fit=crop", color: "from-yellow-400 to-orange-400" },
  { name: "JUGUETES", image: toyCategoryImage, color: "from-cyan-400 to-rose-400" },
];

export default function Home() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Combinar todos los productos
  const allProducts = [
    ...informaticaProducts,
    ...joystickProducts,
    ...headphoneProducts,
    ...toyProducts,
  ] as Product[];

  // Obtener categorías y rango de precios
  const allCategories = getUniqueCategories(allProducts);
  const { min: minPrice, max: maxPrice } = getPriceRange(allProducts);
  const [priceRange, setPriceRange] = useState<[number, number]>([minPrice, maxPrice]);

  // Filtrar productos
  const filteredProducts = useProductFilter(allProducts, {
    searchQuery,
    selectedCategory,
    minPrice: priceRange[0],
    maxPrice: priceRange[1],
  });

  const isFiltering = searchQuery || selectedCategory || priceRange[0] !== minPrice || priceRange[1] !== maxPrice;

  return (
    <div className="min-h-screen bg-background">
      <Header 
        onCartClick={() => setIsCartOpen(true)}
        onWishlistClick={() => setIsWishlistOpen(true)}
        onSearch={setSearchQuery}
        searchQuery={searchQuery}
      />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <WishlistDrawer isOpen={isWishlistOpen} onClose={() => setIsWishlistOpen(false)} onAddToCart={() => setIsCartOpen(true)} />

      {isFiltering ? (
        // Vista de búsqueda y filtros
        <section className="bg-gradient-to-b from-[#16213e]/50 to-background py-8 border-b-2 border-cyan-500/20 min-h-screen">
          <div className="container">
            <div className="flex flex-col md:flex-row gap-6">
              {/* Filters Sidebar */}
              <div className="md:w-64 flex-shrink-0">
                <ProductFilters
                  categories={allCategories}
                  minPrice={minPrice}
                  maxPrice={maxPrice}
                  selectedCategory={selectedCategory}
                  priceRange={priceRange}
                  onCategoryChange={setSelectedCategory}
                  onPriceChange={setPriceRange}
                  isOpen={true}
                />
              </div>

              {/* Results */}
              <div className="flex-1">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-foreground mb-2">
                    Resultados de búsqueda
                  </h2>
                  <p className="text-muted-foreground">
                    {filteredProducts.length} producto{filteredProducts.length !== 1 ? 's' : ''} encontrado{filteredProducts.length !== 1 ? 's' : ''}
                    {searchQuery && ` para "${searchQuery}"`}
                    {selectedCategory && ` en ${selectedCategory}`}
                  </p>
                </div>

                {filteredProducts.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                    {filteredProducts.map((product: any, index: number) => (
                      <ProductCard
                        key={index}
                        id={`filtered-${index}`}
                        {...product}
                        onAddToCart={() => setIsCartOpen(true)}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-lg text-muted-foreground mb-4">No se encontraron productos</p>
                    <Button
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedCategory(null);
                        setPriceRange([minPrice, maxPrice]);
                      }}
                      className="bg-gradient-to-r from-cyan-500 to-rose-500 hover:from-cyan-400 hover:to-rose-400 text-background font-bold"
                    >
                      Ver todos los productos
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      ) : (
        <>
          {/* Hero Section */}
          <section className="relative py-12 md:py-20 overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url('${heroImage}')`,
                backgroundAttachment: "fixed",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />

            <div className="container relative py-12 md:py-16 lg:py-24">
              <div className="max-w-2xl">
                <h2 className="text-display text-3xl md:text-5xl lg:text-6xl font-bold mb-4 text-foreground leading-tight">
                  EQUÍPATE CON<br />
                  <span className="gradient-text">GAMER LANUS</span>
                </h2>
                <p className="text-base md:text-lg text-cyan-300 mb-6 md:mb-8">
                  Informática Gaming de alta gama + Juguetes y Coleccionables
                </p>
                <Button size="lg" className="bg-gradient-to-r from-cyan-500 to-rose-500 hover:from-cyan-400 hover:to-rose-400 text-background font-bold text-base md:text-lg px-6 md:px-8 py-4 md:py-6 glow-cyan">
                  Explorar Catálogo
                </Button>
              </div>
            </div>
          </section>

          {/* Features Bar */}
          <section className="bg-gradient-to-r from-[#1a0a2e]/80 to-[#16213e]/80 border-y-2 border-cyan-500/30 py-4 md:py-6 backdrop-blur-sm">
            <div className="container">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                <div className="flex items-center gap-4 p-3 rounded-lg bg-cyan-500/5 border border-cyan-500/20">
                  <div className="bg-cyan-500/20 p-3 rounded-lg">
                    <Zap className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm md:text-base text-cyan-300">Envíos Rápidos</h3>
                    <p className="text-xs md:text-sm text-muted-foreground">24-48 horas en CABA</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-3 rounded-lg bg-rose-500/5 border border-rose-500/20">
                  <div className="bg-rose-500/20 p-3 rounded-lg">
                    <Star className="w-6 h-6 text-rose-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm md:text-base text-rose-300">Garantía Oficial</h3>
                    <p className="text-xs md:text-sm text-muted-foreground">Todos nuestros productos</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-3 rounded-lg bg-yellow-500/5 border border-yellow-500/20">
                  <div className="bg-yellow-500/20 p-3 rounded-lg">
                    <Gift className="w-6 h-6 text-yellow-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm md:text-base text-yellow-300">Ofertas Especiales</h3>
                    <p className="text-xs md:text-sm text-muted-foreground">Descuentos exclusivos</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Periféricos Section */}
          <section className="py-12 bg-background">
            <div className="container">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-display text-2xl md:text-3xl font-bold text-foreground">
                  🖥️ <span className="gradient-text">PERIFÉRICOS</span>
                </h2>
                <div className="flex gap-2">
                  <button className="bg-gradient-to-r from-cyan-500/20 to-cyan-500/10 border-2 border-cyan-500/30 p-2 rounded hover:border-cyan-500 transition-colors">
                    <ChevronLeft className="w-5 h-5 text-cyan-400" />
                  </button>
                  <button className="bg-gradient-to-r from-cyan-500/20 to-cyan-500/10 border-2 border-cyan-500/30 p-2 rounded hover:border-cyan-500 transition-colors">
                    <ChevronRight className="w-5 h-5 text-cyan-400" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {informaticaProducts.map((product: any, index: number) => (
                  <ProductCard key={index} id={`informatica-${index}`} {...product} onAddToCart={() => setIsCartOpen(true)} />
                ))}
              </div>
            </div>
          </section>

          {/* Joysticks Section */}
          <section className="py-12 bg-gradient-to-b from-[#16213e]/50 to-background">
            <div className="container">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-display text-2xl md:text-3xl font-bold text-foreground">
                  🎮 <span className="gradient-text">JOYSTICKS Y CONTROLES</span>
                </h2>
                <div className="flex gap-2">
                  <button className="bg-gradient-to-r from-rose-500/20 to-rose-500/10 border-2 border-rose-500/30 p-2 rounded hover:border-rose-500 transition-colors">
                    <ChevronLeft className="w-5 h-5 text-rose-400" />
                  </button>
                  <button className="bg-gradient-to-r from-rose-500/20 to-rose-500/10 border-2 border-rose-500/30 p-2 rounded hover:border-rose-500 transition-colors">
                    <ChevronRight className="w-5 h-5 text-rose-400" />
                  </button>
                </div>
              </div>          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {joystickProducts.map((product: any, index: number) => (
                  <ProductCard key={index} id={`joystick-${index}`} {...product} onAddToCart={() => setIsCartOpen(true)} />
                ))}
              </div>
            </div>
          </section>

          {/* Categorías Section */}
          <section className="py-12 bg-background">
            <div className="container">
              <h2 className="text-display text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">
                Explora Nuestras <span className="gradient-text">Categorías</span>
              </h2>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {categories.map((category: any, index: number) => (
                  <div
                    key={index}
                    className="group relative h-40 md:h-48 rounded-xl overflow-hidden cursor-pointer"
                  >
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-b from-transparent to-background/90 group-hover:from-background/20 transition-all`} />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <h3 className="text-display font-bold text-center text-foreground text-sm md:text-base group-hover:scale-110 transition-transform">
                        {category.name}
                      </h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Auriculares Section */}
          <section className="py-12 bg-gradient-to-b from-[#16213e]/50 to-background">
            <div className="container">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-display text-2xl md:text-3xl font-bold text-foreground">
                  🎧 <span className="gradient-text">AURICULARES</span>
                </h2>
                <div className="flex gap-2">
                  <button className="bg-gradient-to-r from-yellow-500/20 to-yellow-500/10 border-2 border-yellow-500/30 p-2 rounded hover:border-yellow-500 transition-colors">
                    <ChevronLeft className="w-5 h-5 text-yellow-400" />
                  </button>
                  <button className="bg-gradient-to-r from-yellow-500/20 to-yellow-500/10 border-2 border-yellow-500/30 p-2 rounded hover:border-yellow-500 transition-colors">
                    <ChevronRight className="w-5 h-5 text-yellow-400" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {headphoneProducts.map((product: any, index: number) => (
                  <ProductCard key={index} id={`auriculares-${index}`} {...product} onAddToCart={() => setIsCartOpen(true)} />
                ))}
              </div>
            </div>
          </section>

          {/* Juguetes Section */}
          <section className="py-12 bg-background">
            <div className="container">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-display text-2xl md:text-3xl font-bold text-foreground">
                  🎲 <span className="gradient-text">JUGUETES & COLECCIONABLES</span>
                </h2>
                <div className="flex gap-2">
                  <button className="bg-gradient-to-r from-cyan-500/20 to-cyan-500/10 border-2 border-cyan-500/30 p-2 rounded hover:border-cyan-500 transition-colors">
                    <ChevronLeft className="w-5 h-5 text-cyan-400" />
                  </button>
                  <button className="bg-gradient-to-r from-cyan-500/20 to-cyan-500/10 border-2 border-cyan-500/30 p-2 rounded hover:border-cyan-500 transition-colors">
                    <ChevronRight className="w-5 h-5 text-cyan-400" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {toyProducts.map((product: any, index: number) => (
                  <ProductCard key={index} id={`toy-${index}`} {...product} onAddToCart={() => setIsCartOpen(true)} />
                ))}
              </div>
            </div>
          </section>

          {/* Toys Banner */}
          <section className="relative py-12 md:py-20 overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url('${toysImage}')`,
                backgroundAttachment: "fixed",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />

            <div className="container relative py-12 md:py-16 lg:py-24">
              <div className="max-w-2xl">
                <h2 className="text-display text-3xl md:text-5xl lg:text-6xl font-bold mb-4 text-foreground leading-tight">
                  COLECCIONA Y<br />
                  <span className="gradient-text">DIVIÉRTETE</span>
                </h2>
                <p className="text-base md:text-lg text-rose-300 mb-6 md:mb-8">
                  Drones, Consolas, Cartas y mucho más
                </p>
                <Button size="lg" className="bg-gradient-to-r from-rose-500 to-yellow-500 hover:from-rose-400 hover:to-yellow-400 text-background font-bold text-base md:text-lg px-6 md:px-8 py-4 md:py-6">
                  Ver Juguetes
                </Button>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="bg-gradient-to-r from-[#1a0a2e] via-[#16213e] to-[#0f3460] border-t-2 border-cyan-500/30 py-12 md:py-16">
            <div className="container">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                <div>
                  <h3 className="font-bold text-cyan-400 mb-4">Sobre Nosotros</h3>
                  <p className="text-sm text-muted-foreground">
                    Gamer Lanus es tu tienda de confianza para informática gaming y juguetes de calidad.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-rose-400 mb-4">Contacto</h3>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li>📞 WhatsApp: 1122855283</li>
                    <li>📧 Email: gamerlanuss@gmail.com</li>
                    <li>📍 CABA, Argentina</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-yellow-400 mb-4">Síguenos</h3>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li>📱 Instagram: @Gamer_lanus</li>
                    <li>💬 WhatsApp: Contacto directo</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-cyan-400 mb-4">Información</h3>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li><a href="#" className="hover:text-cyan-400 transition-colors">Términos y condiciones</a></li>
                    <li><a href="#" className="hover:text-cyan-400 transition-colors">Política de privacidad</a></li>
                  </ul>
                </div>
              </div>

              <div className="border-t border-cyan-500/20 pt-8 text-center text-sm text-muted-foreground">
                <p>&copy; 2026 Gamer Lanus. Todos los derechos reservados.</p>
              </div>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}
