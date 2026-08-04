import { X, Plus, Minus, Heart, Check, ChevronRight, ChevronDown, ChevronUp, MessageSquare, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Product } from '../types';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
  const { cart, addToCart, removeFromCart, toggleWishlist, wishlist } = useStore();
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('White');
  const [isReviewsOpen, setIsReviewsOpen] = useState(true);
  const [reviews, setReviews] = useState<{id: string, author: string, text: string, date: string}[]>([
    { id: '1', author: 'Sardorbek M.', text: 'Juda sifatli va qulay mahsulot ekan. Oladiganlarga tavsiya qilaman!', date: 'Bugun, 14:20' },
    { id: '2', author: 'Madina K.', text: 'Rangi va matosi xuddi rasmdagidek. Yetkazib berish ham tez bo\'ldi.', date: 'Kecha' },
    { id: '3', author: 'Jasur A.', text: 'Narxiga arziydi, kiyganda juda qulay seziladi.', date: '2 kun oldin' },
    { id: '4', author: 'Nilufar R.', text: 'O\'lchami aynan mos keldi. Rahmat!', date: '3 kun oldin' },
    { id: '5', author: 'Shoxrux T.', text: 'Juda zo\'r, yana xarid qilaman.', date: '4 kun oldin' }
  ]);
  const [newReview, setNewReview] = useState('');

  if (!product) return null;

  const isWishlisted = wishlist.some((p) => p.id === product.id);
  const cartCount = cart.filter((p) => p.id === product.id).length;

  const handleDecrease = () => {
    const index = cart.findIndex((p) => p.id === product.id);
    if (index !== -1) {
      removeFromCart(index);
    }
  };

  const handleIncrease = () => {
    addToCart(product);
  };

  const handleAddReview = () => {
    if (!newReview.trim()) return;
    const review = {
      id: Date.now().toString(),
      author: 'Siz',
      text: newReview.trim(),
      date: 'Hozir'
    };
    setReviews([review, ...reviews]);
    setNewReview('');
  };

  const sizes = ['XS', 'S', 'M', 'L', 'XL'];
  const colors = ['White', 'Black', 'Beige'];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-stone-900/40 backdrop-blur-sm z-[80]"
          />
          <motion.div
            initial={{ opacity: 0, y: '100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 max-h-[90vh] md:top-1/2 md:bottom-auto md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[850px] md:max-w-[92vw] md:max-h-[88vh] md:h-auto bg-white rounded-t-3xl md:rounded-3xl shadow-2xl z-[90] overflow-hidden flex flex-col md:flex-row"
          >
            {/* Mobile handle */}
            <div className="w-12 h-1.5 bg-stone-200 rounded-full mx-auto mt-3 mb-1 md:hidden shrink-0" />
            
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm text-stone-500 hover:text-stone-900 rounded-full z-10 md:bg-stone-100"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Image Section */}
            <div className="relative w-full md:w-1/2 h-[260px] sm:h-[300px] md:h-auto bg-stone-100 shrink-0">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
              {product.isNew && (
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-stone-900 text-xs font-medium px-3 py-1.5 rounded-full shadow-sm">
                  YANGI
                </div>
              )}
            </div>

            {/* Details Section */}
            <div className="flex-1 overflow-y-auto max-h-[calc(90vh-270px)] md:max-h-[88vh] p-5 md:p-8 flex flex-col gap-5 md:gap-6">
              <div>
                <p className="text-sm font-medium text-stone-400 uppercase tracking-wider mb-2">{product.category}</p>
                <h2 className="text-2xl md:text-3xl font-medium text-stone-900 mb-2">{product.name}</h2>
                <p className="text-xl md:text-2xl font-semibold text-stone-900">
                  {product.price.toLocaleString('uz-UZ')} UZS
                </p>
              </div>

              <div className="h-px w-full bg-stone-100" />

              <div>
                <h4 className="text-sm font-medium text-stone-900 mb-3">O'lcham: {selectedSize}</h4>
                <div className="flex flex-wrap gap-2">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-12 h-12 rounded-xl text-sm font-medium transition-colors ${
                        selectedSize === size
                          ? 'bg-stone-900 text-white'
                          : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-stone-900 mb-3">Rang: {selectedColor}</h4>
                <div className="flex gap-2">
                  {colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                        selectedColor === color
                          ? 'border-2 border-stone-900 text-stone-900'
                          : 'border-2 border-transparent bg-stone-100 text-stone-600 hover:bg-stone-200'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-auto pt-6 flex gap-3">
                {cartCount === 0 ? (
                  <button 
                    onClick={handleIncrease}
                    className="flex-1 py-4 text-sm font-medium rounded-2xl flex items-center justify-center gap-2 bg-stone-900 text-white hover:bg-stone-800 transition-colors shadow-sm active:scale-[0.99]"
                  >
                    <Plus className="w-5 h-5" />
                    Savatga qo'shish
                  </button>
                ) : (
                  <div className="flex-1 bg-stone-100 rounded-2xl p-1.5 flex items-center justify-between border border-stone-200">
                    <button 
                      onClick={handleDecrease}
                      className="w-11 h-11 bg-white rounded-xl flex items-center justify-center text-stone-700 hover:bg-stone-200 hover:text-stone-900 transition-colors shadow-xs active:scale-95"
                      title="Kamaytirish"
                    >
                      <Minus className="w-5 h-5" />
                    </button>
                    
                    <div className="flex items-center gap-2 px-3">
                      <ShoppingBag className="w-4 h-4 text-stone-500" />
                      <span className="text-sm font-semibold text-stone-900">{cartCount} dona</span>
                    </div>

                    <button 
                      onClick={handleIncrease}
                      className="w-11 h-11 bg-stone-900 text-white rounded-xl flex items-center justify-center hover:bg-stone-800 transition-colors shadow-xs active:scale-95"
                      title="O'shirish"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                )}

                <button 
                  onClick={() => toggleWishlist(product)}
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors border-2 shrink-0 ${
                    isWishlisted 
                      ? 'border-rose-500 bg-rose-50 text-rose-500' 
                      : 'border-stone-200 text-stone-400 hover:border-rose-200 hover:text-rose-500'
                  }`}
                >
                  <Heart className="w-6 h-6" fill={isWishlisted ? 'currentColor' : 'none'} />
                </button>
              </div>
              
              <div className="h-px w-full bg-stone-100" />
              
              {/* Reviews Section */}
              <div className="flex flex-col gap-3">
                <button 
                  onClick={() => setIsReviewsOpen(!isReviewsOpen)}
                  className="flex items-center justify-between w-full py-2 group text-left"
                >
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-stone-500" />
                    <h4 className="text-sm font-medium text-stone-900">Sharxlar ({reviews.length})</h4>
                  </div>
                  <div className="p-1 rounded-lg bg-stone-100 text-stone-500 group-hover:text-stone-900 group-hover:bg-stone-200 transition-colors">
                    {isReviewsOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>
                
                <AnimatePresence>
                  {isReviewsOpen && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="flex flex-col gap-4"
                    >
                      <div className="flex flex-col gap-3 max-h-[220px] overflow-y-auto pr-2 overflow-x-hidden scrollbar-thin [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-stone-100 [&::-webkit-scrollbar-thumb]:bg-stone-300 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-stone-400">
                        {reviews.length === 0 ? (
                          <p className="text-sm text-stone-500 italic">Hali sharxlar yo'q. Birinchi bo'lib sharx yozing!</p>
                        ) : (
                          reviews.map(review => (
                            <div key={review.id} className="bg-stone-50 p-3.5 rounded-2xl border border-stone-100 shrink-0">
                              <div className="flex justify-between items-start mb-1.5">
                                <span className="font-medium text-xs text-stone-900">{review.author}</span>
                                <span className="text-[10px] text-stone-400">{review.date}</span>
                              </div>
                              <p className="text-xs text-stone-600 leading-relaxed">{review.text}</p>
                            </div>
                          ))
                        )}
                      </div>

                      <div className="flex gap-2">
                        <input 
                          type="text" 
                          placeholder="Fikringizni yozing..." 
                          value={newReview}
                          onChange={(e) => setNewReview(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleAddReview();
                          }}
                          className="flex-1 bg-stone-100 border-none rounded-xl px-3.5 py-2.5 text-xs text-stone-900 outline-none placeholder:text-stone-400 focus:ring-2 focus:ring-stone-200"
                        />
                        <button 
                          onClick={handleAddReview}
                          disabled={!newReview.trim()}
                          className="bg-stone-900 text-white px-3.5 py-2.5 rounded-xl text-xs font-medium hover:bg-stone-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shrink-0"
                        >
                          Yuborish
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
