import { ShoppingBag, Search as SearchIcon, Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { useStore } from '../context/StoreContext';
import Cart from './Cart';
import Wishlist from './Wishlist';
import Search from './Search';

export default function Header() {
  const { cart, wishlist } = useStore();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 w-full z-50 px-4 py-4 sm:px-6">
        <div className="max-w-5xl mx-auto glass-panel rounded-full px-6 py-3 flex items-center justify-between shadow-sm">
          
          {/* Left Navigation */}
          <nav className="hidden md:flex space-x-6 items-center flex-1">
            <a href="#katalog" className="text-stone-500 hover:text-stone-900 text-sm tracking-wide transition-colors">Yangi</a>
            <a href="#katalog" className="text-stone-500 hover:text-stone-900 text-sm tracking-wide transition-colors">Katalog</a>
            <a href="#batafsil" className="text-stone-500 hover:text-stone-900 text-sm tracking-wide transition-colors">Batafsil</a>
          </nav>
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center justify-center flex-1">
            <motion.a 
              href="#" 
              className="flex items-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <img src="/logo.png" alt="Raya Style Logo" className="w-8 h-8 rounded-full object-cover" />
              <span className="font-serif text-xl tracking-tight text-stone-900 font-medium">raya.style</span>
            </motion.a>
          </div>
          
          {/* Right Actions - Hidden on mobile */}
          <div className="hidden md:flex items-center justify-end flex-1 gap-2 sm:gap-3">
            <button 
              onClick={() => setIsSearchOpen(true)}
              className="p-2 text-stone-400 hover:text-rose-400 transition-colors"
            >
              <SearchIcon className="w-5 h-5" strokeWidth={1.5} />
            </button>
            <button 
              onClick={() => setIsWishlistOpen(true)}
              className="p-2 text-stone-400 hover:text-rose-400 transition-colors relative"
            >
              <Heart className="w-5 h-5" strokeWidth={1.5} />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-400 rounded-full border-2 border-white"></span>
              )}
            </button>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="p-2 text-stone-400 hover:text-rose-400 transition-colors relative"
            >
              <ShoppingBag className="w-5 h-5" strokeWidth={1.5} />
              {cart.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-400 rounded-full border-2 border-white"></span>
              )}
            </button>
          </div>
          
        </div>
      </header>

      {/* Mobile Bottom Navigation Bar - 3 Icons */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-[60] bg-white/95 backdrop-blur-md border-t border-stone-200/80 px-6 py-2.5 flex justify-around items-center shadow-lg pb-[calc(0.6rem+env(safe-area-inset-bottom))]">
        <button 
          onClick={() => setIsSearchOpen(true)}
          className="flex flex-col items-center gap-1 text-stone-600 hover:text-stone-900 active:scale-95 transition-all"
        >
          <SearchIcon className="w-5 h-5" strokeWidth={1.8} />
          <span className="text-[10px] font-medium tracking-tight">Qidiruv</span>
        </button>

        <button 
          onClick={() => setIsWishlistOpen(true)}
          className="flex flex-col items-center gap-1 text-stone-600 hover:text-rose-500 active:scale-95 transition-all relative"
        >
          <div className="relative">
            <Heart className="w-5 h-5" strokeWidth={1.8} />
            {wishlist.length > 0 && (
              <span className="absolute -top-1.5 -right-2.5 bg-rose-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full min-w-[16px] leading-none text-center shadow-xs">
                {wishlist.length}
              </span>
            )}
          </div>
          <span className="text-[10px] font-medium tracking-tight">Sevimlilar</span>
        </button>

        <button 
          onClick={() => setIsCartOpen(true)}
          className="flex flex-col items-center gap-1 text-stone-600 hover:text-stone-900 active:scale-95 transition-all relative"
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5" strokeWidth={1.8} />
            {cart.length > 0 && (
              <span className="absolute -top-1.5 -right-2.5 bg-stone-900 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full min-w-[16px] leading-none text-center shadow-xs">
                {cart.length}
              </span>
            )}
          </div>
          <span className="text-[10px] font-medium tracking-tight">Savat</span>
        </button>
      </nav>

      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <Wishlist isOpen={isWishlistOpen} onClose={() => setIsWishlistOpen(false)} />
      <Search isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
