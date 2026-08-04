import { motion } from 'motion/react';
import { Heart, Plus, Check } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { useState } from 'react';

export default function ProductCard({ product, index, onClick }: { product: Product; index: number; key?: string | number; onClick?: () => void }) {
  const { addToCart, toggleWishlist, wishlist, cart } = useStore();
  const [isAdded, setIsAdded] = useState(false);
  
  const isWishlisted = wishlist.some((p) => p.id === product.id);
  
  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      className="group flex flex-col gap-4 cursor-pointer"
      onClick={onClick}
    >
      <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden bg-stone-100 card-hover-effect">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          referrerPolicy="no-referrer"
        />
        
        {/* Badges */}
        {product.isNew && (
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-stone-900 text-xs font-medium px-3 py-1.5 rounded-full shadow-sm z-10">
            YANGI
          </div>
        )}
        
        {/* Actions Overlay */}
        <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 translate-x-0 lg:translate-x-4 lg:group-hover:translate-x-0 transition-all duration-300">
          <button 
            onClick={handleWishlistClick}
            className={`w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm transition-colors ${
              isWishlisted ? 'text-rose-500' : 'text-stone-600 hover:text-rose-500'
            }`}
          >
            <Heart className="w-4 h-4" fill={isWishlisted ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>
      
      <div className="flex flex-col gap-1 px-2">
        <p className="text-xs font-medium text-stone-400 uppercase tracking-wider">{product.category}</p>
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-base text-stone-900 font-medium leading-tight">{product.name}</h3>
          <p className="text-base text-stone-900 font-semibold whitespace-nowrap">
            {product.price.toLocaleString('uz-UZ')}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
