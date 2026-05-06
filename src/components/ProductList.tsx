import { useState, useEffect } from 'react';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Product } from '../types';
import { useTranslation } from 'react-i18next';
import { ShoppingCart, Plus, Minus } from 'lucide-react';
import { motion } from 'motion/react';
import OrderModal from './OrderModal';

const DEFAULT_PRODUCTS: Partial<Product>[] = [
  { 
    id: '3', 
    name_en: '5L Premium Mineral Water', 
    name_bn: '৫ লিটার প্রিমিয়াম মিনারেল ওয়াটার', 
    size: '5L', 
    price: 80, 
    active: true, 
    order: 1, 
    image: 'https://images.unsplash.com/photo-1523362628242-f513a30ef2b1?auto=format&fit=crop&q=80&w=600' 
  },
  { 
    id: '4', 
    name_en: '20L Drinking Water Jar', 
    name_bn: '২০ লিটার ড্রিংকিং ওয়াটার যার', 
    size: '20L', 
    price: 150, 
    active: true, 
    order: 2, 
    image: 'https://images.unsplash.com/photo-1621213459146-2432eb686259?auto=format&fit=crop&q=80&w=600' 
  },
];

export default function ProductList() {
  const { t, i18n } = useTranslation();
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const q = query(
      collection(db, 'products'),
      where('active', '==', true),
      orderBy('order', 'asc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const prods = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
      if (prods.length === 0) {
        // Fallback for empty DB
        setProducts(DEFAULT_PRODUCTS as Product[]);
      } else {
        setProducts(prods);
      }
    }, (error) => {
      console.error("Firestore read error:", error);
      setProducts(DEFAULT_PRODUCTS as Product[]);
    });

    return () => unsubscribe();
  }, []);

  const handleOrder = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  return (
    <section id="products" className="py-24 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
            {t('our_products')}
          </h2>
          <div className="mt-4 flex justify-center">
            <div className="w-24 h-1 bg-blue-600 rounded-full" />
          </div>
        </div>

    <div id="products-grid" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 pb-4">
      {products.map((product, idx) => (
        <motion.div
          key={product.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: idx * 0.05 }}
          className="high-density-card flex flex-col p-3 group relative overflow-hidden"
        >
          {product.size === '20L' && (
            <span className="absolute top-2 right-2 z-10 bg-blue-600 text-[9px] text-white font-bold px-1.5 py-0.5 rounded uppercase tracking-wider shadow-sm">
              Popular
            </span>
          )}
          
          <div className="aspect-square bg-slate-50 dark:bg-gray-800 rounded-lg mb-3 flex items-center justify-center overflow-hidden border border-slate-100 dark:border-gray-800 relative">
            <img
              src={product.image}
              alt={i18n.language === 'en' ? product.name_en : product.name_bn}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/5 transition-colors duration-300" />
            <div className="absolute bottom-2 left-2 px-1.5 py-0.5 bg-white/90 dark:bg-gray-900/90 rounded text-[9px] font-black text-blue-600 uppercase">
              {product.size}
            </div>
          </div>

          <div className="flex-1 flex flex-col">
            <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1 line-clamp-1">
              {i18n.language === 'en' ? product.name_en : product.name_bn}
            </h4>
            
            <div className="mt-auto flex items-center justify-between pt-2 border-t border-slate-50 dark:border-gray-800">
              <span className="text-blue-600 dark:text-blue-400 font-bold text-sm">
                ৳{product.price}
              </span>
              <button
                onClick={() => handleOrder(product)}
                className="px-3 py-1.5 bg-slate-100 dark:bg-gray-800 hover:bg-blue-600 dark:hover:bg-blue-600 text-slate-700 dark:text-gray-300 hover:text-white rounded-lg text-[11px] font-bold transition-all flex items-center gap-1.5 group/btn"
              >
                <span>Add</span>
                <Plus size={12} className="group-hover/btn:rotate-90 transition-transform" />
              </button>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
      </div>

      {selectedProduct && (
        <OrderModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          product={selectedProduct}
        />
      )}
    </section>
  );
}
