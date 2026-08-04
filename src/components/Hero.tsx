import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';

const words = ["sovg'alar", "buyumlar", "chiroqlar", "aksessuarlar", "surprizlar"];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative min-h-[90vh] flex items-center overflow-hidden bg-stone-50 pt-36 sm:pt-40 lg:pt-32 pb-16">
      {/* Decorative gradient blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-rose-100 rounded-full mix-blend-multiply filter blur-[80px] opacity-70 animate-float"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-rose-50 rounded-full mix-blend-multiply filter blur-[100px] opacity-80 animate-float" style={{ animationDelay: '2s' }}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <div className="max-w-2xl text-center lg:text-left mx-auto lg:mx-0">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-rose-200 bg-white/70 backdrop-blur-sm text-rose-500 font-medium text-sm mb-8 shadow-sm">
                <Sparkles className="w-4 h-4" />
                <span>Qizlar uchun eksklyuziv sovg'alar</span>
              </div>
              
              <h1 className="text-5xl sm:text-6xl lg:text-7xl text-stone-900 tracking-tight mb-6 leading-[1.15]">
                O'ziga xos va betakror <br />
                <span className="inline-flex items-baseline justify-center lg:justify-start flex-wrap gap-x-2">
                  <span className="inline-block relative">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={words[index]}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.35, ease: "easeInOut" }}
                        className="italic font-light text-rose-400 inline-block"
                      >
                        {words[index]}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                  <span>olami</span>
                </span>
              </h1>
              
              <p className="text-lg sm:text-xl text-stone-500 mb-10 leading-relaxed font-light max-w-lg mx-auto lg:mx-0">
                Har bir qizning orzusidagi estetik buyumlar, tungi chiroqlar va zamonaviy aksessuarlar. O'z uslubingni biz bilan kashf eting.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <motion.button 
                  onClick={() => document.getElementById('katalog')?.scrollIntoView({ behavior: 'smooth' })}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full sm:w-auto px-8 py-4 bg-stone-900 hover:bg-stone-800 text-white rounded-full text-sm font-medium transition-all flex items-center justify-center gap-2"
                >
                  Katalogga o'tish
                </motion.button>
                <motion.button 
                  onClick={() => document.getElementById('batafsil')?.scrollIntoView({ behavior: 'smooth' })}
                  whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.8)' }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full sm:w-auto px-8 py-4 bg-transparent text-stone-900 rounded-full text-sm font-medium transition-all flex items-center justify-center gap-2"
                >
                  Ko'proq ma'lumot
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          </div>
          
          {/* Image Grid */}
          <div className="hidden lg:flex items-center justify-center relative h-[600px] w-full">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-96 h-96 rounded-full overflow-hidden shadow-2xl z-10 border-8 border-white"
            >
              <img src="/logo.png" alt="Raya Style Logo" className="w-full h-full object-cover" />
            </motion.div>
          </div>
          
        </div>
      </div>
    </div>
  );
}

