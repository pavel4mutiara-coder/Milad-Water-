import Hero from '../components/Hero';
import ProductList from '../components/ProductList';
import Footer from '../components/Footer';
import { useTranslation } from 'react-i18next';
import { MapPin, Phone, Mail, Clock, ShieldCheck } from 'lucide-react';

export default function Home() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col min-h-[calc(100-64px)] overflow-hidden">
      <main className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-6 p-4 md:p-6 bg-slate-50 dark:bg-gray-950">
        
        {/* Left Sidebar - Info & Navigation */}
        <aside className="hidden lg:flex col-span-2 flex-col gap-4">
          <div className="high-density-sidebar">
            <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase mb-4 tracking-wider">Business Info</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-blue-600 mt-1 shrink-0" />
                <p className="text-xs leading-relaxed dark:text-gray-300">{t('location')}</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-blue-600 shrink-0" />
                <p className="text-xs font-mono dark:text-gray-300">+8801711102448</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-blue-600 shrink-0" />
                <p className="text-[10px] break-all dark:text-gray-400">miladdrinkingwater@gmail.com</p>
              </div>
            </div>
          </div>

          <div className="bg-blue-900 rounded-xl p-5 text-white shadow-lg flex-1 relative overflow-hidden group">
            <h3 className="text-xs font-bold text-blue-300 uppercase mb-3 relative z-10">Quick Order</h3>
            <p className="text-xs leading-relaxed mb-6 opacity-90 relative z-10 italic">
              Order directly via WhatsApp for fastest confirmed delivery within Sylhet.
            </p>
            <button 
              onClick={() => window.open('https://wa.me/8801711102448', '_blank')}
              className="w-full flex items-center justify-center gap-2 py-3 bg-emerald-500 hover:bg-emerald-600 transition-colors rounded-lg text-sm font-bold shadow-md relative z-10"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/></svg>
              WhatsApp Order
            </button>
            <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:scale-110 transition-transform">
               <ShieldCheck size={120} />
            </div>
          </div>
        </aside>

        {/* Center Section - Banner & Products */}
        <section className="col-span-1 md:col-span-12 lg:col-span-7 flex flex-col gap-6 overflow-y-auto pr-1">
          <Hero />
          <div className="bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-2xl p-4 md:p-6 shadow-sm">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100 dark:border-gray-800">
              <h2 className="text-xl font-bold dark:text-white flex items-center gap-2">
                <span className="w-1.5 h-6 bg-blue-600 rounded-full"></span>
                {t('our_products')}
              </h2>
            </div>
            <ProductList />
          </div>
        </section>

        {/* Right Sidebar - Summary & Hours */}
        <aside className="col-span-1 md:col-span-12 lg:col-span-3 flex flex-col gap-4">
          <div className="high-density-sidebar flex flex-col gap-6">
            <h3 className="font-bold text-sm dark:text-white flex items-center justify-between">
              Order Summary
              <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[10px] px-2 py-0.5 rounded-full uppercase tracking-tighter">Live Support</span>
            </h3>
            
            <div className="space-y-4 py-2">
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Choose your products from the list. We provide same-day delivery across Sylhet City for all orders placed before 8:00 PM.
              </p>
              <div className="p-4 bg-slate-50 dark:bg-gray-800/50 rounded-xl border border-dashed border-slate-200 dark:border-gray-700">
                <div className="flex items-center justify-between mb-1 text-xs">
                  <span className="font-medium text-slate-500">Service Area</span>
                  <span className="text-blue-600 font-bold">Sylhet City</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-500">Min Order</span>
                  <span className="text-emerald-500 font-bold">৳100</span>
                </div>
              </div>
            </div>

            <button 
              onClick={() => document.getElementById('products-grid')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-blue-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              Configure Order Now
            </button>
          </div>

          <div className="bg-amber-50 dark:bg-amber-900/10 rounded-xl p-5 border border-amber-200 dark:border-amber-900/30">
            <div className="flex gap-4">
              <div className="text-amber-500 dark:text-amber-400">
                <Clock size={20} />
              </div>
              <div>
                <h4 className="text-[10px] font-bold text-amber-800 dark:text-amber-300 uppercase tracking-widest mb-1">Delivery Hours</h4>
                <p className="text-sm font-medium text-amber-950 dark:text-amber-100">8:00 AM - 9:00 PM</p>
                <p className="text-[11px] text-amber-700 dark:text-amber-400 mt-1 leading-tight">Same day delivery for Sylhet city.</p>
              </div>
            </div>
          </div>
        </aside>
      </main>

      <footer className="h-10 bg-white dark:bg-gray-900 border-t border-slate-200 dark:border-gray-800 px-6 flex items-center justify-between text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-widest shrink-0">
        <div>{t('footer_text')}</div>
        <div className="hidden sm:flex gap-4">
          <a href="#" className="hover:text-blue-600 transition-colors">Terms</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Privacy</a>
        </div>
      </footer>
    </div>
  );
}
