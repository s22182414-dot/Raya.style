import { useState } from 'react';
import { products as initialProducts } from '../data';
import { Plus, Edit2, Trash2, Home } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Admin() {
  const [products, setProducts] = useState(initialProducts);

  return (
    <div className="min-h-screen bg-stone-100 p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between mb-8 bg-white p-6 rounded-2xl shadow-sm">
          <div className="flex items-center gap-4">
            <Link to="/" className="p-2 bg-stone-100 rounded-full hover:bg-stone-200 transition-colors">
              <Home className="w-5 h-5 text-stone-600" />
            </Link>
            <h1 className="text-2xl font-serif text-stone-900 font-medium">Boshqaruv Paneli (Admin)</h1>
          </div>
          <button className="flex items-center gap-2 bg-stone-900 hover:bg-stone-800 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors">
            <Plus className="w-4 h-4" />
            Yangi tovar qo'shish
          </button>
        </header>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-stone-200">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-200 text-stone-500 text-sm">
                <th className="p-4 font-medium">Rasm</th>
                <th className="p-4 font-medium">Nomi</th>
                <th className="p-4 font-medium">Kategoriya</th>
                <th className="p-4 font-medium">Narxi</th>
                <th className="p-4 font-medium">Holati</th>
                <th className="p-4 font-medium text-right">Harakatlar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-stone-50/50 transition-colors">
                  <td className="p-4">
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-stone-100">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                  </td>
                  <td className="p-4 font-medium text-stone-900">{product.name}</td>
                  <td className="p-4 text-stone-500 text-sm">
                    <span className="px-2.5 py-1 bg-stone-100 rounded-md">
                      {product.category}
                    </span>
                  </td>
                  <td className="p-4 font-medium">{product.price.toLocaleString('uz-UZ')} so'm</td>
                  <td className="p-4">
                    {product.isNew ? (
                      <span className="text-xs font-medium px-2 py-1 bg-rose-100 text-rose-600 rounded-full">Yangi</span>
                    ) : (
                      <span className="text-xs font-medium px-2 py-1 bg-stone-100 text-stone-500 rounded-full">Odatdiy</span>
                    )}
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 text-stone-400 hover:text-stone-900 hover:bg-stone-100 rounded-lg transition-colors">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
