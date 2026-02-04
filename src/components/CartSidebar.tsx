import { CartItem } from "@/data/products";
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: number, delta: number) => void;
  onRemoveItem: (productId: number) => void;
}

const CartSidebar = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
}: CartSidebarProps) => {
  const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <>
      {/* Premium Backdrop Blur */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[60] transition-opacity duration-500"
          onClick={onClose}
        />
      )}

      {/* High-End Sidebar */}
      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-[420px] bg-white z-[70] shadow-[-20px_0_50px_rgba(0,0,0,0.1)] transition-transform duration-500 ease-in-out flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Luxury Header */}
        <div className="px-8 py-6 border-b border-rose-50 flex items-center justify-between bg-white">
          <div className="flex flex-col">
            <h2 className="font-serif text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
              Shopping Bag
              <span className="text-sm font-sans font-medium text-rose-500 bg-rose-50 px-3 py-0.5 rounded-full">
                {totalItems}
              </span>
            </h2>
            <p className="text-[10px] uppercase tracking-[0.2em] text-slate-400 mt-1">Cranberry Beauty Exclusive</p>
          </div>
          <button
            onClick={onClose}
            className="p-2.5 rounded-full hover:bg-rose-50 text-slate-400 hover:text-rose-600 transition-all"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Cart Content */}
        <div className="flex-1 overflow-y-auto px-8 py-6 space-y-8 scrollbar-thin scrollbar-thumb-rose-100">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-24 h-24 bg-rose-50 rounded-full flex items-center justify-center">
                <ShoppingBag className="w-10 h-10 text-rose-200" />
              </div>
              <div>
                <p className="font-serif text-xl font-medium text-slate-800">Your bag is empty</p>
                <p className="text-sm text-slate-400 mt-2 max-w-[200px] mx-auto">
                  Add some glow to your bag and reveal your radiance.
                </p>
              </div>
              <Button onClick={onClose} variant="outline" className="rounded-full border-rose-200 text-rose-600 px-8">
                Start Shopping
              </Button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="group relative flex gap-5 border-b border-gray-50 pb-6 last:border-0">
                {/* Product Image - Large & Sharp */}
                <div className="w-24 h-28 bg-gray-50 rounded-2xl overflow-hidden flex-shrink-0 border border-gray-100 shadow-sm">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Info & Logic */}
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div>
                    <div className="flex justify-between items-start">
                      <p className="text-[10px] font-bold text-rose-500 uppercase tracking-widest leading-none">
                        {item.brand}
                      </p>
                      <button 
                        onClick={() => onRemoveItem(item.id)}
                        className="text-slate-300 hover:text-rose-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <h3 className="text-sm font-semibold text-slate-800 mt-1 line-clamp-2 leading-snug">
                      {item.name}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    {/* Minimalist Stepper */}
                    <div className="flex items-center border border-gray-200 rounded-full p-1 bg-gray-50/50">
                      <button
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="p-1 rounded-full hover:bg-white hover:shadow-sm text-slate-500 transition-all"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center text-xs font-bold text-slate-700">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="p-1 rounded-full hover:bg-white hover:shadow-sm text-slate-500 transition-all"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <p className="font-serif font-bold text-slate-900">
                      ₹{item.price.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Premium Checkout Section */}
        {cartItems.length > 0 && (
          <div className="bg-white border-t border-rose-50 p-8 pt-6 space-y-6 shadow-[0_-15px_30px_rgba(0,0,0,0.03)]">
            {/* Trust Signal */}
            <div className="flex items-center justify-center gap-2 py-2 bg-emerald-50/50 rounded-lg text-emerald-700">
              <ShieldCheck className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Secure Checkout Guaranteed</span>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-400">Estimated Total</span>
                <span className="text-slate-400 line-through text-xs">₹{(subtotal + 500).toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-end">
                <span className="font-serif text-lg font-bold text-slate-900">Subtotal</span>
                <span className="font-serif text-3xl font-black text-rose-600">
                  ₹{subtotal.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <Button className="w-full bg-slate-900 hover:bg-rose-600 text-white h-16 rounded-2xl font-bold text-base transition-all group shadow-xl shadow-slate-200">
                Complete Purchase
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <button
                onClick={onClose}
                className="w-full text-center text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 hover:text-rose-500 transition-colors"
              >
                ← Continue Shopping
              </button>
            </div>
          </div>
        )}
      </aside>
    </>
  );
};

export default CartSidebar;