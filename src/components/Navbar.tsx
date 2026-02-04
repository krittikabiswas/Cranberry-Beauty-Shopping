import { Search, ShoppingBag, Heart, User, Menu } from "lucide-react";

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  wishlistCount?: number;
}

const Navbar = ({ cartCount, onCartClick, searchQuery, onSearchChange, wishlistCount = 0 }: NavbarProps) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-pink-100 transition-all duration-300">
      {/* Utility Top Bar */}
      <div className="hidden md:block bg-red-50 py-1 text-center text-[11px] font-medium tracking-wider text-pink-600 uppercase">
        Free Shipping on orders over ₹499 | Use Code: KRITTIKA22
      </div>

      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-20 gap-8">
          
          <div className="flex items-center gap-4">
            <button className="md:hidden text-foreground" aria-label="Menu">
              <Menu className="w-6 h-6" />
            </button>
            <div 
              className="flex items-center gap-3 cursor-pointer group" 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <img 
                src="/cranberry.png" 
                alt="Cranberry Logo" 
                className="w-10 h-10 md:w-12 md:h-12 object-contain group-hover:scale-110 transition-transform duration-300"
              />
              <h1 className="font-serif text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-600 to-rose-800 tracking-tighter">
                Cranberry
              </h1>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-xl hidden md:block">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-pink-400 group-focus-within:text-pink-600 transition-colors" />
              <input
                type="text"
                placeholder="Search for cosmetics, brands, or products..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-12 pr-4 py-2.5 text-sm bg-gray-50 border border-gray-100 rounded-lg focus:outline-none focus:bg-white focus:ring-2 focus:ring-pink-100 focus:border-pink-300 transition-all"
              />
            </div>
          </div>

          {/* Action Icons */}
          <div className="flex items-center gap-1 md:gap-3">
            <button className="hidden sm:flex p-2 hover:bg-pink-50 rounded-full transition-colors text-gray-600 hover:text-pink-600">
              <User className="w-5 h-5" />
            </button>
            
            <button className="p-2 hover:bg-pink-50 rounded-full transition-colors text-gray-600 hover:text-pink-600 relative">
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-pink-500 rounded-full border-2 border-white"></span>
              )}
            </button>

            <button
              onClick={onCartClick}
              className="group relative flex items-center gap-2 p-2 md:pl-4 md:pr-3 bg-pink-600 hover:bg-pink-700 text-white rounded-full transition-all shadow-md hover:shadow-pink-200"
            >
              <span className="hidden md:block text-[10px] font-bold uppercase tracking-widest ml-1">Bag</span>
              <div className="relative">
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-3 -right-3 bg-white text-pink-600 text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center border-2 border-pink-600 shadow-sm animate-in zoom-in">
                    {cartCount > 99 ? '99+' : cartCount}
                  </span>
                )}
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden pb-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 text-sm bg-gray-50 border border-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-100"
            />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;