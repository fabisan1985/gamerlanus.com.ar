import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { X, Minus, Plus, Trash2, MessageCircle } from 'lucide-react';
import { useState } from 'react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, removeItem, updateQuantity, getTotalPrice, clearCart } = useCart();
  const [isLoading, setIsLoading] = useState(false);

  const totalPrice = getTotalPrice();
  const whatsappNumber = '541122855283'; // Número de WhatsApp con código de país

  const generateWhatsAppMessage = () => {
    if (items.length === 0) return '';

    let message = '🛒 *Pedido desde Gamer Lanus*\n\n';
    message += '*Productos:*\n';

    items.forEach((item, index) => {
      const price = parseInt(item.price) || 0;
      const itemTotal = price * item.quantity;
      message += `${index + 1}. ${item.title}\n`;
      message += `   Cantidad: ${item.quantity} x $${price.toLocaleString('es-AR')}\n`;
      message += `   Subtotal: $${itemTotal.toLocaleString('es-AR')}\n\n`;
    });

    message += `*Total: $${totalPrice.toLocaleString('es-AR')}*\n\n`;
    message += '---\n';
    message += 'Por favor confirma tu pedido y datos de envío.';

    return message;
  };

  const handleSendToWhatsApp = () => {
    if (items.length === 0) return;

    setIsLoading(true);
    const message = generateWhatsAppMessage();
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    // Abrir WhatsApp
    window.open(whatsappUrl, '_blank');

    // Limpiar carrito después de enviar
    setTimeout(() => {
      clearCart();
      onClose();
      setIsLoading(false);
    }, 500);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-gradient-to-b from-[#1a0a2e] to-[#0f3460] border-l-2 border-cyan-500/30 z-50 flex flex-col shadow-2xl shadow-cyan-500/20">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b-2 border-cyan-500/20">
          <h2 className="text-xl font-bold">
            <span className="text-cyan-400">MI</span>
            <span className="text-rose-500"> CARRITO</span>
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-cyan-500/20 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-cyan-400" />
          </button>
        </div>

        {/* Items list */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="text-6xl mb-4">🛍️</div>
              <p className="text-muted-foreground">Tu carrito está vacío</p>
              <p className="text-sm text-muted-foreground mt-2">
                Agrega productos para comenzar
              </p>
            </div>
          ) : (
            items.map((item) => {
              const price = parseInt(item.price) || 0;
              const itemTotal = price * item.quantity;

              return (
                <div
                  key={item.id}
                  className="bg-[#0f3460]/50 border border-cyan-500/20 rounded-lg p-3 hover:border-cyan-500/50 transition-colors"
                >
                  {/* Product info */}
                  <div className="flex gap-3 mb-3">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-16 h-16 rounded object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-bold text-foreground truncate">
                        {item.title}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {item.category}
                      </p>
                      <p className="text-sm font-bold text-cyan-400 mt-1">
                        ${price.toLocaleString('es-AR')}
                      </p>
                    </div>
                  </div>

                  {/* Quantity controls */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 bg-[#1a0a2e] rounded px-2 py-1">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="p-1 hover:text-cyan-400 transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-6 text-center font-bold">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="p-1 hover:text-cyan-400 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Subtotal</p>
                      <p className="font-bold text-rose-400">
                        ${itemTotal.toLocaleString('es-AR')}
                      </p>
                    </div>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-2 hover:bg-rose-500/20 rounded transition-colors text-rose-400 hover:text-rose-300"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t-2 border-cyan-500/20 p-4 space-y-4">
            {/* Total */}
            <div className="bg-gradient-to-r from-cyan-500/10 to-rose-500/10 rounded-lg p-4 border border-cyan-500/20">
              <div className="flex justify-between items-center mb-2">
                <span className="text-muted-foreground">Subtotal:</span>
                <span className="font-bold">
                  ${totalPrice.toLocaleString('es-AR')}
                </span>
              </div>
              <div className="flex justify-between items-center text-lg font-bold">
                <span className="text-cyan-400">TOTAL:</span>
                <span className="text-rose-400">
                  ${totalPrice.toLocaleString('es-AR')}
                </span>
              </div>
            </div>

            {/* Buttons */}
            <Button
              onClick={handleSendToWhatsApp}
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              {isLoading ? 'Enviando...' : 'Enviar por WhatsApp'}
            </Button>

            <Button
              onClick={onClose}
              variant="outline"
              className="w-full border-cyan-500 text-cyan-400 hover:bg-cyan-500/10"
            >
              Seguir comprando
            </Button>
          </div>
        )}
      </div>
    </>
  );
}
