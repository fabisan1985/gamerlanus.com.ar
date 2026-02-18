import { useWishlist } from '@/contexts/WishlistContext';
import { X, Heart, Trash2, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onAddToCart?: () => void;
}

export default function WishlistDrawer({ isOpen, onClose, onAddToCart }: WishlistDrawerProps) {
  const { items, removeItem, clearWishlist } = useWishlist();
  const { addItem: addToCart } = useCart();

  const handleAddToCart = (item: any) => {
    addToCart({
      id: item.id,
      title: item.title,
      price: item.price,
      quantity: 1,
      image: item.image,
      category: item.category || 'Sin categoría',
    });
    removeItem(item.id);
    if (onAddToCart) {
      onAddToCart();
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-gradient-to-b from-[#1a0a2e] to-[#16213e] border-l-2 border-cyan-500/30 shadow-2xl shadow-cyan-500/20 z-50 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b-2 border-cyan-500/20">
          <div className="flex items-center gap-3">
            <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
            <h2 className="text-xl font-bold text-foreground">
              Lista de <span className="text-rose-500">Deseos</span>
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-cyan-500/10 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-cyan-400" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <Heart className="w-12 h-12 text-muted-foreground/50 mb-4" />
              <p className="text-muted-foreground mb-2">Tu lista de deseos está vacía</p>
              <p className="text-sm text-muted-foreground/70">
                Agrega productos haciendo clic en el icono de corazón
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 p-3 rounded-lg bg-[#0f3460]/50 border border-cyan-500/20 hover:border-cyan-500/50 transition-all group"
                >
                  {/* Image */}
                  <div className="flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden bg-[#0f3460]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-yellow-400 uppercase tracking-wider mb-1">
                      {item.category}
                    </p>
                    <h4 className="text-sm font-bold text-foreground line-clamp-2 mb-2">
                      {item.title}
                    </h4>
                    <p className="text-base font-bold bg-gradient-to-r from-cyan-400 to-rose-500 bg-clip-text text-transparent">
                      ${parseInt(item.price).toLocaleString('es-AR')}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => handleAddToCart(item)}
                      className="p-2 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/40 text-cyan-400 transition-colors"
                      title="Agregar al carrito"
                    >
                      <ShoppingCart className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-2 rounded-lg bg-rose-500/20 hover:bg-rose-500/40 text-rose-400 transition-colors"
                      title="Eliminar de lista de deseos"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t-2 border-cyan-500/20 p-4 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Total de artículos:</span>
              <span className="font-bold text-cyan-400">{items.length}</span>
            </div>
            <Button
              onClick={clearWishlist}
              variant="outline"
              className="w-full border-rose-500 text-rose-400 hover:bg-rose-500/10"
            >
              Limpiar lista
            </Button>
          </div>
        )}
      </div>
    </>
  );
}
