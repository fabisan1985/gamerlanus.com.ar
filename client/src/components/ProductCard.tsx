/**
 * ProductCard Component - Gamer Lanus
 * Design: Vibrant Neon Gaming Theme
 * - Gradient backgrounds with cyan/magenta/yellow
 * - Neon borders and glow effects
 * - Smooth hover animations
 * - Quick add to cart button
 */

import { ShoppingCart, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";
import { useState } from "react";

interface ProductCardProps {
  image: string;
  title: string;
  price: string;
  oldPrice?: string;
  badge?: string;
  category?: string;
  id?: string;
  onAddToCart?: () => void;
}

export default function ProductCard({
  image,
  title,
  price,
  oldPrice,
  badge,
  category,
  id,
  onAddToCart,
}: ProductCardProps) {
  const { addItem } = useCart();
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlist();
  const [isAdding, setIsAdding] = useState(false);
  const isFavorited = id ? isInWishlist(id) : false;

  const handleToggleFavorite = () => {
    if (!id) return;
    
    if (isFavorited) {
      removeFromWishlist(id);
    } else {
      addToWishlist({
        id,
        title,
        price,
        image,
        category: category || 'Sin categoría',
        addedAt: Date.now(),
      });
    }
  };

  const handleAddToCart = () => {
    if (!id) return;

    setIsAdding(true);
    addItem({
      id,
      title,
      price,
      quantity: 1,
      image,
      category: category || 'Sin categoría',
    });

    // Llamar callback si existe
    if (onAddToCart) {
      onAddToCart();
    }

    // Feedback visual
    setTimeout(() => setIsAdding(false), 300);
  };
  const discount = oldPrice
    ? Math.round(((Number(oldPrice) - Number(price)) / Number(oldPrice)) * 100)
    : 0;

  return (
    <div className="group relative bg-gradient-to-br from-[#1a0a2e] to-[#16213e] rounded-xl overflow-hidden border-2 border-cyan-500/20 hover:border-rose-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-rose-500/30">
      {/* Image container */}
      <div className="relative h-48 md:h-56 overflow-hidden bg-[#0f3460]">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />

        {/* Favorite button */}
        <button
          onClick={handleToggleFavorite}
          className="absolute top-3 right-3 p-2 rounded-full bg-background/80 backdrop-blur hover:bg-background transition-all duration-300 z-10"
        >
          <Heart
            className={`w-5 h-5 transition-all duration-300 ${
              isFavorited
                ? 'fill-rose-500 text-rose-500 shadow-lg shadow-rose-500/50'
                : 'text-rose-400 hover:text-rose-500'
            }`}
          />
        </button>

        {/* Badge */}
        {badge && (
          <div className="absolute top-14 right-3 bg-gradient-to-r from-cyan-500 to-rose-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg shadow-cyan-500/50">
            {badge}
          </div>
        )}

        {/* Discount badge */}
        {discount > 0 && (
          <div className="absolute top-14 left-3 bg-gradient-to-r from-yellow-400 to-yellow-500 text-background px-2 py-1 rounded-lg text-xs font-bold shadow-lg shadow-yellow-400/50">
            -{discount}%
          </div>
        )}

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
          <Button
            size="sm"
            onClick={handleAddToCart}
            disabled={isAdding || !id}
            className="bg-gradient-to-r from-cyan-500 to-rose-500 hover:from-cyan-400 hover:to-rose-400 text-background font-bold shadow-lg shadow-cyan-500/50 disabled:opacity-50"
          >
            <ShoppingCart className={`w-4 h-4 mr-2 ${isAdding ? 'animate-bounce' : ''}`} />
            {isAdding ? 'Agregando...' : 'Agregar'}
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {category && (
          <p className="text-xs text-yellow-400 mb-1 uppercase tracking-wider">
            {category}
          </p>
        )}

        <h3 className="font-bold text-sm md:text-base text-foreground mb-3 line-clamp-2 group-hover:text-cyan-300 transition-colors">
          {title}
        </h3>

        {/* Price section */}
        <div className="flex items-center gap-2">
          <span className="text-lg md:text-xl font-bold bg-gradient-to-r from-cyan-400 to-rose-500 bg-clip-text text-transparent">
            ${price}
          </span>
          {oldPrice && (
            <span className="text-xs md:text-sm text-muted-foreground line-through">
              ${oldPrice}
            </span>
          )}
        </div>

        {/* Stock indicator */}
        <div className="mt-3 flex items-center gap-2">
          <div className="flex-1 h-1 bg-[#0f3460] rounded-full overflow-hidden">
            <div className="h-full w-3/4 bg-gradient-to-r from-cyan-500 to-rose-500"></div>
          </div>
          <span className="text-xs text-muted-foreground font-rajdhani">Stock</span>
        </div>
      </div>
    </div>
  );
}
