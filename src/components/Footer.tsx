import { Heart, Instagram, Send, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-stone-200 pt-16 pb-8 mt-auto font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-6">
              <img src="/logo.png" alt="Raya Style Logo" className="w-8 h-8 rounded-full object-cover" />
              <span className="font-serif text-2xl tracking-tight text-stone-900 font-medium">raya.style</span>
            </a>
            <p className="text-stone-500 mb-8 max-w-sm font-light leading-relaxed">
              Qizlar uchun eng nafis va estetik sovg'alar. O'zingizni xursand qiling!
            </p>
            <div className="flex space-x-3">
              <a href="#" className="w-10 h-10 rounded-full border border-stone-200 text-stone-500 flex items-center justify-center hover:border-rose-400 hover:text-rose-500 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-stone-200 text-stone-500 flex items-center justify-center hover:border-rose-400 hover:text-rose-500 transition-colors">
                <Send className="w-4 h-4" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-medium text-stone-900 mb-6 font-serif">Kolleksiyalar</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-stone-500 hover:text-rose-500 transition-colors text-sm font-light">Barcha tovarlar</a></li>
              <li><a href="#" className="text-stone-500 hover:text-rose-500 transition-colors text-sm font-light">Maxsus takliflar</a></li>
              <li><a href="#" className="text-stone-500 hover:text-rose-500 transition-colors text-sm font-light">Yangi kelganlar</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium text-stone-900 mb-6 font-serif">Ma'lumotlar</h4>
            <ul className="space-y-4">
              <li className="text-stone-500 text-sm font-light">+998 90 123 45 67</li>
              <li className="text-stone-500 text-sm font-light">Toshkent shahar</li>
              <li><a href="mailto:hello@raya.style" className="text-rose-400 hover:text-rose-500 transition-colors text-sm font-light">hello@raya.style</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-stone-100 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-stone-400 text-xs font-light tracking-wide uppercase">
            © 2026 raya.style. Barcha huquqlar himoyalangan.
          </p>
        </div>
      </div>
    </footer>
  );
}
