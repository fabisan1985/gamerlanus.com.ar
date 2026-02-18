import { useState } from 'react';
import { X, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ProductFiltersProps {
  categories: string[];
  minPrice: number;
  maxPrice: number;
  selectedCategory: string | null;
  priceRange: [number, number];
  onCategoryChange: (category: string | null) => void;
  onPriceChange: (range: [number, number]) => void;
  onClose?: () => void;
  isOpen?: boolean;
}

export default function ProductFilters({
  categories,
  minPrice,
  maxPrice,
  selectedCategory,
  priceRange,
  onCategoryChange,
  onPriceChange,
  onClose,
  isOpen = true,
}: ProductFiltersProps) {
  const [localPriceRange, setLocalPriceRange] = useState<[number, number]>(priceRange);

  const handlePriceChange = (newRange: [number, number]) => {
    setLocalPriceRange(newRange);
    onPriceChange(newRange);
  };

  const handleResetFilters = () => {
    onCategoryChange(null);
    handlePriceChange([minPrice, maxPrice]);
  };

  const hasActiveFilters = selectedCategory !== null || 
    localPriceRange[0] !== minPrice || 
    localPriceRange[1] !== maxPrice;

  if (!isOpen) return null;

  return (
    <div className="bg-gradient-to-b from-[#1a0a2e] to-[#16213e] rounded-lg border-2 border-cyan-500/20 p-4 md:p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-foreground">
          <span className="text-cyan-400">FILTROS</span>
        </h3>
        {onClose && (
          <button
            onClick={onClose}
            className="md:hidden p-2 hover:bg-cyan-500/20 rounded transition-colors"
          >
            <X className="w-5 h-5 text-cyan-400" />
          </button>
        )}
      </div>

      {/* Categorías */}
      <div className="mb-6">
        <h4 className="font-bold text-foreground mb-3 flex items-center gap-2">
          <span className="text-rose-400">●</span> Categorías
        </h4>
        <div className="space-y-2">
          <button
            onClick={() => onCategoryChange(null)}
            className={`w-full text-left px-3 py-2 rounded transition-colors ${
              selectedCategory === null
                ? 'bg-cyan-500/30 text-cyan-300 border border-cyan-500'
                : 'text-muted-foreground hover:bg-cyan-500/10'
            }`}
          >
            Todas las categorías
          </button>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={`w-full text-left px-3 py-2 rounded transition-colors ${
                selectedCategory === category
                  ? 'bg-rose-500/30 text-rose-300 border border-rose-500'
                  : 'text-muted-foreground hover:bg-rose-500/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Rango de Precios */}
      <div className="mb-6">
        <h4 className="font-bold text-foreground mb-3 flex items-center gap-2">
          <span className="text-yellow-400">●</span> Rango de Precios
        </h4>
        
        {/* Slider inputs */}
        <div className="space-y-3">
          <div>
            <label className="text-xs text-muted-foreground block mb-2">
              Precio mínimo: ${localPriceRange[0].toLocaleString('es-AR')}
            </label>
            <input
              type="range"
              min={minPrice}
              max={maxPrice}
              value={localPriceRange[0]}
              onChange={(e) => {
                const newMin = Math.min(parseInt(e.target.value), localPriceRange[1]);
                handlePriceChange([newMin, localPriceRange[1]]);
              }}
              className="w-full h-2 bg-[#0f3460] rounded-lg appearance-none cursor-pointer accent-cyan-500"
            />
          </div>

          <div>
            <label className="text-xs text-muted-foreground block mb-2">
              Precio máximo: ${localPriceRange[1].toLocaleString('es-AR')}
            </label>
            <input
              type="range"
              min={minPrice}
              max={maxPrice}
              value={localPriceRange[1]}
              onChange={(e) => {
                const newMax = Math.max(parseInt(e.target.value), localPriceRange[0]);
                handlePriceChange([localPriceRange[0], newMax]);
              }}
              className="w-full h-2 bg-[#0f3460] rounded-lg appearance-none cursor-pointer accent-rose-500"
            />
          </div>

          {/* Price range display */}
          <div className="bg-[#0f3460]/50 rounded px-3 py-2 border border-cyan-500/20">
            <p className="text-sm font-bold text-cyan-400">
              ${localPriceRange[0].toLocaleString('es-AR')} - ${localPriceRange[1].toLocaleString('es-AR')}
            </p>
          </div>
        </div>
      </div>

      {/* Reset Button */}
      {hasActiveFilters && (
        <Button
          onClick={handleResetFilters}
          variant="outline"
          className="w-full border-rose-500 text-rose-400 hover:bg-rose-500/10"
        >
          Limpiar filtros
        </Button>
      )}
    </div>
  );
}
