import { X, Heart, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../context/StoreContext';
import { Product } from '../types';

interface WishlistProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Wishlist({ isOpen, onClose }: WishlistProps) {
  const { wishlist, toggleWishlist, addToCart } = useStore();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-stone-900/20 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-[70] flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-stone-100">
              <h2 className="text-xl font-medium text-stone-900">Sevimli</h2>
              <button onClick={onClose} className="p-2 text-stone-400 hover:text-stone-900 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6">
              {wishlist.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-stone-500 gap-4">
                  <Heart className="w-12 h-12 text-stone-300 mb-2" strokeWidth={1} />
                  <p>Sevimli mahsulotlar yo'q</p>
                  <button onClick={onClose} className="px-6 py-2 bg-stone-900 text-white rounded-full text-sm">
                    Katalogga qaytish
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  {wishlist.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <div className="w-24 h-24 rounded-2xl overflow-hidden bg-stone-100 shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex flex-col justify-center flex-1">
                        <p className="text-xs text-stone-400 mb-1">{item.category}</p>
                        <h3 className="text-sm font-medium text-stone-900 mb-2">{item.name}</h3>
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-semibold text-stone-900">{item.price.toLocaleString('uz-UZ')} UZS</p>
                          <button 
                            onClick={() => toggleWishlist(item)}
                            className="p-1.5 text-stone-400 hover:text-rose-500 bg-stone-100 rounded-lg"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
