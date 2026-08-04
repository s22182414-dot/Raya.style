import { X, Search as SearchIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { products } from '../data';
import { useStore } from '../context/StoreContext';

interface SearchProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Search({ isOpen, onClose }: SearchProps) {
  const [query, setQuery] = useState('');
  const { addToCart } = useStore();

  const filteredProducts = query
    ? products.filter(p => p.name.toLowerCase().includes(query.toLowerCase()) || p.category.toLowerCase().includes(query.toLowerCase()))
    : [];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-stone-900/40 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="fixed top-20 left-4 right-4 md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-2xl bg-white shadow-2xl rounded-3xl z-[70] overflow-hidden"
          >
            <div className="flex items-center gap-4 p-4 border-b border-stone-100">
              <SearchIcon className="w-5 h-5 text-stone-400 shrink-0 ml-2" />
              <input
                autoFocus
                type="text"
                placeholder="Mahsulot qidirish..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="flex-1 text-base sm:text-lg bg-transparent border-none outline-none text-stone-900 placeholder:text-stone-400"
              />
              <button onClick={onClose} className="p-2 text-stone-400 hover:text-stone-900 transition-colors shrink-0">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="max-h-[60vh] overflow-y-auto p-2">
              {query && filteredProducts.length === 0 ? (
                <div className="p-8 text-center text-stone-500">
                  "{query}" bo'yicha hech narsa topilmadi
                </div>
              ) : (
                <div className="flex flex-col gap-1 p-2">
                  {filteredProducts.map((item) => (
                    <div key={item.id} className="flex gap-4 p-2 hover:bg-stone-50 rounded-2xl transition-colors items-center">
                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-stone-100 shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex flex-col justify-center flex-1">
                        <h3 className="text-sm font-medium text-stone-900 line-clamp-1">{item.name}</h3>
                        <p className="text-sm font-semibold text-stone-900">{item.price.toLocaleString('uz-UZ')} UZS</p>
                      </div>
                      <button 
                        onClick={() => {
                          addToCart(item);
                          onClose();
                        }}
                        className="text-xs font-medium bg-stone-100 hover:bg-stone-200 text-stone-900 px-4 py-2 rounded-xl transition-colors"
                      >
                        Savatga
                      </button>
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
