import { Button } from "@/components/ui/button";
import { ShoppingCart, Search, User, Menu, Heart } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";

interface HeaderProps {
  onCartClick?: () => void;
  onWishlistClick?: () => void;
  onSearch?: (query: string) => void;
  searchQuery?: string;
}

export default function Header({ onCartClick, onWishlistClick, onSearch, searchQuery = '' }: HeaderProps) {
  const { getTotalItems } = useCart();
  const { getTotalItems: getWishlistItems } = useWishlist();
  const totalItems = getTotalItems();
  const wishlistItems = getWishlistItems();
  return (
    <header className="bg-gradient-to-r from-[#1a0a2e] via-[#16213e] to-[#0f3460] border-b-2 border-cyan-500/30 sticky top-0 z-50 shadow-lg shadow-cyan-500/10">
      {/* Top promotional bar */}
      <div className="bg-gradient-to-r from-cyan-500/20 via-rose-500/20 to-yellow-400/20 py-2 text-center">
        <p className="text-sm font-bold text-cyan-300">
          🎮 ENVÍO GRATIS EN COMPRAS MAYORES A $50.000 | GARANTÍA OFICIAL
        </p>
      </div>

      {/* Main header */}
      <div className="container py-4">
        <div className="flex items-center gap-4 md:gap-8">
          {/* Logo */}
          <div className="flex-shrink-0">
            <div className="flex items-center gap-2">
              <img src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663358575086/gmTYqZofYNGzLVTc.jpg" alt="Gamer Lanus" className="h-12 w-12 rounded-lg object-cover" />
              <div>
                <h1 className="text-display text-lg md:text-xl font-bold tracking-tight">
                  <span className="text-cyan-400">GAMER</span>
                  <span className="text-rose-500"> LANUS</span>
                </h1>
                <p className="text-xs text-yellow-400 font-rajdhani">Informática & Juguetes</p>
              </div>
            </div>
          </div>

          {/* Search bar */}
          <div className="flex-1 max-w-2xl hidden sm:block">
            <div className="relative">
              <input
                type="text"
                placeholder="Buscar productos..."
                value={searchQuery}
                onChange={(e) => onSearch?.(e.target.value)}
                className="w-full px-4 py-2 bg-[#0f3460] border-2 border-cyan-500/30 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-cyan-500 focus:shadow-lg focus:shadow-cyan-500/30 transition-all"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 text-cyan-400 hover:text-cyan-300 transition-colors">
                <Search className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-3 md:gap-4">
            <button className="text-foreground hover:text-cyan-400 transition-colors hidden lg:flex items-center gap-2">
              <User className="w-5 h-5" />
              <span className="text-sm font-rajdhani">Ingresá</span>
            </button>

            {/* Wishlist */}
            <Button
              onClick={onWishlistClick}
              variant="outline"
              size="sm"
              className="bg-gradient-to-r from-rose-500/20 to-yellow-500/20 border-2 border-rose-500 text-rose-300 hover:bg-rose-500 hover:text-background hover:border-rose-400 transition-all font-bold flex-shrink-0 relative"
            >
              <Heart className="w-4 h-4 md:w-5 md:h-5 md:mr-2" />
              <span className="hidden sm:inline">Deseos</span>
              {wishlistItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-500 to-rose-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {wishlistItems}
                </span>
              )}
            </Button>

            {/* Cart */}
            <Button
              onClick={onCartClick}
              variant="outline"
              size="sm"
              className="bg-gradient-to-r from-cyan-500/20 to-rose-500/20 border-2 border-cyan-500 text-cyan-300 hover:bg-cyan-500 hover:text-background hover:border-cyan-400 transition-all font-bold glow-cyan flex-shrink-0 relative"
            >
              <ShoppingCart className="w-4 h-4 md:w-5 md:h-5 md:mr-2" />
              <span className="hidden sm:inline">Carrito</span>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-gradient-to-r from-rose-500 to-yellow-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-gradient-to-r from-[#0f3460]/80 to-[#1a0a2e]/80 border-t-2 border-cyan-500/20 backdrop-blur-sm overflow-x-auto">
        <div className="container">
          <ul className="flex items-center gap-4 md:gap-8 py-3 text-sm font-bold text-display whitespace-nowrap">
            <li>
              <a href="#" className="text-cyan-300 hover:text-cyan-100 transition-colors">
                Informática
              </a>
            </li>
            <li>
              <a href="#" className="text-rose-300 hover:text-rose-100 transition-colors">
                Periféricos
              </a>
            </li>
            <li>
              <a href="#" className="text-yellow-300 hover:text-yellow-100 transition-colors">
                Juguetes
              </a>
            </li>
            <li>
              <a href="#" className="text-cyan-300 hover:text-cyan-100 transition-colors">
                Ofertas
              </a>
            </li>
            <li>
              <a href="#" className="text-rose-300 hover:text-rose-100 transition-colors">
                Contacto
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
