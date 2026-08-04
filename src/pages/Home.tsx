import { useState, useMemo } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import Footer from '../components/Footer';
import { products } from '../data';
import { Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../types';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const categories = useMemo(() => {
    const cats = products.map(p => p.category);
    return ['Barchasi', ...new Set(cats)];
  }, []);

  const filteredProducts = useMemo(() => {
    if (!selectedCategory || selectedCategory === 'Barchasi') {
      return products;
    }
    return products.filter(p => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="min-h-screen bg-stone-50 font-sans selection:bg-rose-200 selection:text-rose-900 flex flex-col overflow-x-hidden pb-20 md:pb-0">
      <Header />
      
      <main className="flex-1">
        <Hero />
        
        {/* Products Section */}
        <section id="katalog" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="flex flex-col items-center justify-center mb-16 text-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-stone-200 bg-white text-stone-600 text-xs font-medium mb-6 shadow-sm uppercase tracking-wider"
            >
              <Sparkles className="w-3 h-3 text-rose-400" />
              Trenddagi tovarlar
            </motion.div>
            <h2 className="text-4xl sm:text-5xl text-stone-900 font-serif mb-4">
              Sizga yoqishi mumkin
            </h2>
            <p className="text-stone-500 font-light max-w-xl">
              Eng ko'p sotilgan va ommabop sovg'alar kolleksiyasi
            </p>

            {/* Category Filter */}
            <div className="flex flex-wrap items-center justify-center gap-3 mt-10">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category === 'Barchasi' ? null : category)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                    (selectedCategory === category) || (!selectedCategory && category === 'Barchasi')
                      ? 'bg-stone-900 text-white shadow-md'
                      : 'bg-white text-stone-600 border border-stone-200 hover:border-stone-300 hover:bg-stone-50'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 min-h-[400px] content-start">
            {filteredProducts.map((product, index) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                index={index}
                onClick={() => setSelectedProduct(product)}
              />
            ))}
          </div>
        </section>
        
        <ProductModal 
          product={selectedProduct} 
          isOpen={!!selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
        
        {/* Features/Banner Section */}
        <section id="batafsil" className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-stone-900"></div>
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-rose-500/20 rounded-full mix-blend-screen filter blur-[100px] -translate-y-1/2 translate-x-1/3"></div>
          
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl sm:text-5xl text-white font-serif mb-6">
                Maxsus chegirmaga ega bo'ling
              </h2>
              <p className="text-stone-300 mb-10 font-light text-lg max-w-2xl mx-auto">
                Telegram kanalimizga obuna bo'ling va birinchi xaridingiz uchun maxsus <span className="text-rose-300">10% chegirma</span> oling. Eng yangi tovarlardan birinchi bo'lib xabardor bo'ling.
              </p>
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-white text-stone-900 rounded-full text-sm font-medium shadow-lg transition-all inline-flex items-center gap-2"
              >
                Kanalga o'tish
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </motion.div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
