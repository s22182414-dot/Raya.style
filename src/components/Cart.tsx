import { X, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../context/StoreContext';
import { Product } from '../types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Cart({ isOpen, onClose }: CartProps) {
  const { cart, removeFromCart } = useStore();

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
              <h2 className="text-xl font-medium text-stone-900">Savat</h2>
              <button onClick={onClose} className="p-2 text-stone-400 hover:text-stone-900 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-stone-500 gap-4">
                  <p>Savatingiz bo'sh</p>
                  <button onClick={onClose} className="px-6 py-2 bg-stone-900 text-white rounded-full text-sm">
                    Xaridni davom ettirish
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  {cart.map((item, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="w-24 h-24 rounded-2xl overflow-hidden bg-stone-100 shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex flex-col justify-center flex-1">
                        <p className="text-xs text-stone-400 mb-1">{item.category}</p>
                        <h3 className="text-sm font-medium text-stone-900 mb-2">{item.name}</h3>
                        <p className="text-sm font-semibold text-stone-900">{item.price.toLocaleString('uz-UZ')} UZS</p>
                      </div>
                      <button 
                        onClick={() => removeFromCart(index)}
                        className="p-2 text-stone-400 hover:text-rose-500 transition-colors self-start"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            {cart.length > 0 && (
              <div className="p-6 border-t border-stone-100 bg-stone-50">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-stone-500">Jami:</span>
                  <span className="text-xl font-semibold text-stone-900">
                    {cart.reduce((total, item) => total + item.price, 0).toLocaleString('uz-UZ')} UZS
                  </span>
                </div>
                <button className="w-full py-4 bg-stone-900 text-white rounded-2xl font-medium hover:bg-stone-800 transition-colors">
                  Rasmiylashtirish
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
