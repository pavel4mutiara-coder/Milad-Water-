import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { LogIn, LayoutDashboard, Package, Settings as SettingsIcon, ClipboardList, LogOut, Plus, Edit2, Trash2, Check, X, Phone, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { collection, query, orderBy, onSnapshot, doc, updateDoc, deleteDoc, addDoc, serverTimestamp as firestoreTimestamp, setDoc, getDocs } from 'firebase/firestore';
import { Order, Product, Settings, OrderStatus, PromoCode } from '../types';
import { cn } from '../lib/utils';

export default function Admin() {
  const { t } = useTranslation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [activeTab, setActiveTab] = useState<'dashboard' | 'orders' | 'products' | 'promo' | 'settings'>('dashboard');
  
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [promoCodes, setPromoCodes] = useState<PromoCode[]>([]);
  const [settings, setSettings] = useState<Settings | null>(null);
  
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginData.username === 'admin' && loginData.password === 'Milad2006') {
      setIsLoggedIn(true);
      setError('');
    } else {
      setError(t('invalid_login'));
    }
  };

  useEffect(() => {
    if (!isLoggedIn) return;

    // Fetch Orders
    const ordersPath = 'orders';
    const unSubOrders = onSnapshot(query(collection(db, ordersPath), orderBy('createdAt', 'desc')), (snapshot) => {
      setOrders(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Order)));
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, ordersPath);
    });

    // Fetch Products
    const productsPath = 'products';
    const unSubProducts = onSnapshot(query(collection(db, productsPath), orderBy('order', 'asc')), (snapshot) => {
      setProducts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product)));
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, productsPath);
    });

    // Fetch Promo Codes
    const promoCodesPath = 'promoCodes';
    const unSubPromo = onSnapshot(query(collection(db, promoCodesPath), orderBy('code', 'asc')), (snapshot) => {
      setPromoCodes(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as PromoCode)));
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, promoCodesPath);
    });

    // Fetch Settings
    const settingsPath = 'settings';
    const settingsDocPath = 'settings/global';
    const unSubSettings = onSnapshot(doc(db, 'settings', 'global'), (doc) => {
      if (doc.exists()) setSettings(doc.data() as Settings);
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, settingsDocPath);
    });

    return () => {
      unSubOrders();
      unSubProducts();
      unSubPromo();
      unSubSettings();
    };
  }, [isLoggedIn]);

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-900 p-8 rounded-3xl shadow-xl w-full max-w-md border border-gray-100 dark:border-gray-800"
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <LogIn className="text-white" size={32} />
            </div>
            <h1 className="text-2xl font-bold dark:text-white uppercase tracking-wider">{t('admin_login')}</h1>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t('admin_username')}</label>
              <input
                type="text"
                className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-blue-500 outline-none transition-all dark:text-white"
                value={loginData.username}
                onChange={e => setLoginData({ ...loginData, username: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t('admin_password')}</label>
              <input
                type="password"
                className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-blue-500 outline-none transition-all dark:text-white"
                value={loginData.password}
                onChange={e => setLoginData({ ...loginData, password: e.target.value })}
              />
            </div>
            {error && <p className="text-red-500 text-sm font-medium text-center">{error}</p>}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all active:scale-95 shadow-lg shadow-blue-500/20"
            >
              {t('login')}
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 p-6 flex flex-col gap-8">
        <div className="flex items-center space-x-2 px-2">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
            <span className="text-white font-bold">M</span>
          </div>
          <span className="font-bold dark:text-white">Admin Panel</span>
        </div>

        <nav className="flex-1 space-y-2">
          <SidebarLink active={activeTab === 'dashboard'} icon={<LayoutDashboard size={20} />} label={t('dashboard')} onClick={() => setActiveTab('dashboard')} />
          <SidebarLink active={activeTab === 'orders'} icon={<ClipboardList size={20} />} label="Orders" onClick={() => setActiveTab('orders')} />
          <SidebarLink active={activeTab === 'products'} icon={<Package size={20} />} label="Products" onClick={() => setActiveTab('products')} />
          <SidebarLink active={activeTab === 'promo'} icon={<Trash2 size={20} />} label="Promo Codes" onClick={() => setActiveTab('promo')} />
          <SidebarLink active={activeTab === 'settings'} icon={<SettingsIcon size={20} />} label="Settings" onClick={() => setActiveTab('settings')} />
        </nav>

        <button
          onClick={() => setIsLoggedIn(false)}
          className="flex items-center space-x-3 w-full px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition-all font-medium"
        >
          <LogOut size={20} />
          <span>{t('logout')}</span>
        </button>
      </aside>

      {/* Content */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        <header className="mb-10 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white capitalize">{activeTab}</h2>
          <div className="p-2 px-4 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full text-sm font-bold">
            Live
          </div>
        </header>

        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && <DashboardView key="dashboard" stats={{ orders, products }} />}
          {activeTab === 'orders' && <OrdersView key="orders" orders={orders} />}
          {activeTab === 'products' && <ProductsView key="products" products={products} />}
          {activeTab === 'promo' && <PromoCodesView key="promo" codes={promoCodes} />}
          {activeTab === 'settings' && <SettingsView key="settings" settings={settings} />}
        </AnimatePresence>
      </main>
    </div>
  );
}

function SidebarLink({ active, icon, label, onClick }: { active: boolean; icon: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center space-x-3 w-full px-4 py-3 rounded-xl transition-all font-medium",
        active ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20" : "text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
      )}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

function DashboardView({ stats }: { stats: { orders: Order[]; products: Product[] }; key?: string }) {
  const seedData = async () => {
    if (!confirm('This will delete all current products and reset to the 5L and 20L jars. Continue?')) return;
    
    try {
      // Clear existing products
      const querySnapshot = await getDocs(collection(db, 'products'));
      for (const productDoc of querySnapshot.docs) {
        await deleteDoc(doc(db, 'products', productDoc.id));
      }

      // Seed new Products
      const products = [
        { 
          name_en: '5L Premium Mineral Water', 
          name_bn: '৫ লিটার প্রিমিয়াম মিনারেল ওয়াটার', 
          size: '5L', 
          price: 80, 
          active: true, 
          order: 1, 
          image: 'https://images.unsplash.com/photo-1523362628242-f513a30ef2b1?auto=format&fit=crop&q=80&w=600' 
        },
        { 
          name_en: '20L Drinking Water Jar', 
          name_bn: '২০ লিটার ড্রিংকিং ওয়াটার যার', 
          size: '20L', 
          price: 150, 
          active: true, 
          order: 2, 
          image: 'https://images.unsplash.com/photo-1621213459146-2432eb686259?auto=format&fit=crop&q=80&w=600' 
        },
      ];

      for (const p of products) {
        await addDoc(collection(db, 'products'), p);
      }
      alert('Products reset successfully!');
    } catch (e) {
      console.error(e);
      alert('Error seeding data');
    }
  };

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <StatCard label="Total Orders" value={stats.orders.length} color="blue" />
        <StatCard label="Pending Orders" value={stats.orders.filter(o => o.status === 'pending').length} color="orange" />
        <StatCard label="Active Products" value={stats.products.length} color="green" />
      </div>
      
      <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm flex justify-between items-center">
        <div>
          <h3 className="font-bold text-lg mb-2 dark:text-white">Quick Overview</h3>
          <p className="text-gray-500 dark:text-gray-400">Welcome to the Milad drinking water management system. Use the sidebar to manage your business operations.</p>
        </div>
        <button onClick={seedData} className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all">
          Reset Products (5L & 20L)
        </button>
      </div>
    </motion.div>
  );
}

function StatCard({ label, value, color }: { label: string; value: number; color: string }) {
  const colors: any = {
    blue: "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400",
    orange: "bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400",
    green: "bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400"
  };
  return (
    <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
      <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">{label}</p>
      <p className={cn("text-3xl font-black", colors[color].split(' ')[1])}>{value}</p>
    </div>
  );
}

function OrdersView({ orders }: { orders: Order[]; key?: string }) {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const updateStatus = async (id: string, status: OrderStatus) => {
    try {
      await updateDoc(doc(db, 'orders', id), { status, updatedAt: firestoreTimestamp() });
      if (selectedOrder?.id === id) {
        setSelectedOrder({ ...selectedOrder, status });
      }
    } catch (e) { console.error(e); }
  };

  const deleteOrder = async (id: string) => {
    if (confirm('Are you sure?')) {
      await deleteDoc(doc(db, 'orders', id));
      if (selectedOrder?.id === id) setSelectedOrder(null);
    }
  };

  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-800/50 text-gray-500 dark:text-gray-400 text-sm uppercase">
                <th className="px-6 py-4 font-bold">Customer</th>
                <th className="px-6 py-4 font-bold">Order Items</th>
                <th className="px-6 py-4 font-bold text-right">Total</th>
                <th className="px-6 py-4 font-bold">Status</th>
                <th className="px-6 py-4 font-bold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {orders.map(order => (
                <tr key={order.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors">
                  <td className="px-6 py-6 cursor-pointer" onClick={() => setSelectedOrder(order)}>
                    <p className="font-bold text-gray-900 dark:text-white">{order.customerName}</p>
                    <p className="text-sm text-gray-500">{order.phone}</p>
                    <p className="text-xs text-gray-400 max-w-[200px] truncate">{order.address}</p>
                  </td>
                  <td className="px-6 py-4 cursor-pointer" onClick={() => setSelectedOrder(order)}>
                    {order.items.map((item, i) => (
                      <p key={i} className="text-sm text-gray-600 dark:text-gray-400">
                        {item.name_en} x {item.quantity}
                      </p>
                    ))}
                  </td>
                  <td className="px-6 py-4 text-right font-bold text-blue-600">৳{order.totalPrice}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-xs font-bold",
                      order.status === 'pending' && "bg-orange-100 text-orange-600",
                      order.status === 'confirmed' && "bg-green-100 text-green-600",
                      order.status === 'cancelled' && "bg-red-100 text-red-600"
                    )}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button onClick={() => setSelectedOrder(order)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg group" title="View Details">
                        <Eye size={18} className="group-hover:scale-110 transition-transform" />
                      </button>
                      {order.status === 'pending' && (
                        <button onClick={() => updateStatus(order.id, 'confirmed')} className="p-2 text-green-600 hover:bg-green-50 rounded-lg group" title="Confirm Order">
                          <Check size={18} className="group-hover:scale-110 transition-transform" />
                        </button>
                      )}
                      <button onClick={() => deleteOrder(order.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg group" title="Delete Order">
                        <Trash2 size={18} className="group-hover:scale-110 transition-transform" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {orders.length === 0 && (
            <div className="py-20 text-center">
              <ClipboardList size={48} className="mx-auto text-gray-200 mb-4" />
              <p className="text-gray-500 font-bold">No orders found</p>
            </div>
          )}
        </div>
      </motion.div>

      {/* Order Details Modal */}
      <AnimatePresence>
        {selectedOrder && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedOrder(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-white dark:bg-gray-900 rounded-[2.5rem] shadow-2xl overflow-hidden pointer-events-auto border border-white/10"
            >
              <div className="p-8 sm:p-10 max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <h3 className="text-2xl font-black dark:text-white uppercase tracking-tighter">Order Details</h3>
                    <p className="text-sm font-mono text-gray-400 mt-1">#{selectedOrder.id.slice(-8).toUpperCase()}</p>
                  </div>
                  <button 
                    onClick={() => setSelectedOrder(null)}
                    className="p-2 bg-gray-100 dark:bg-gray-800 rounded-full text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors"
                  >
                    <X size={24} />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div className="space-y-4">
                    <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest">Customer Information</h4>
                    <div className="bg-gray-50 dark:bg-gray-800/50 p-5 rounded-2xl space-y-3">
                      <div>
                        <p className="text-[10px] text-gray-500 uppercase font-black tracking-tighter">Name</p>
                        <p className="font-bold dark:text-white">{selectedOrder.customerName}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-500 uppercase font-black tracking-tighter">Phone</p>
                        <p className="font-bold dark:text-white flex items-center gap-2">
                          <Phone size={14} className="text-blue-500" />
                          {selectedOrder.phone}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-500 uppercase font-black tracking-tighter">Address</p>
                        <p className="text-sm font-medium dark:text-gray-300 leading-relaxed">{selectedOrder.address}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest">Order Status</h4>
                    <div className="bg-gray-50 dark:bg-gray-800/50 p-5 rounded-2xl flex flex-col gap-4">
                      <div className="flex items-center gap-3">
                        <span className={cn(
                          "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider",
                          selectedOrder.status === 'pending' && "bg-orange-100 text-orange-600",
                          selectedOrder.status === 'confirmed' && "bg-green-100 text-green-600",
                          selectedOrder.status === 'cancelled' && "bg-red-100 text-red-600"
                        )}>
                          {selectedOrder.status}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        {selectedOrder.status === 'pending' && (
                          <button 
                            onClick={() => updateStatus(selectedOrder.id, 'confirmed')}
                            className="flex-1 py-2 bg-green-600 text-white rounded-xl text-xs font-bold hover:bg-green-700 transition-colors"
                          >
                            Confirm Order
                          </button>
                        )}
                        {selectedOrder.status !== 'cancelled' && (
                          <button 
                            onClick={() => updateStatus(selectedOrder.id, 'cancelled')}
                            className="flex-1 py-2 bg-red-100 text-red-600 rounded-xl text-xs font-bold hover:bg-red-200 transition-colors"
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest">Order Summary</h4>
                  <div className="border border-gray-100 dark:border-gray-800 rounded-3xl overflow-hidden bg-white dark:bg-gray-900">
                    <div className="divide-y divide-gray-50 dark:divide-gray-800">
                      {selectedOrder.items.map((item, i) => (
                        <div key={i} className="p-4 flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-gray-50 dark:bg-gray-800 rounded-xl flex items-center justify-center font-bold text-blue-600">
                              {item.quantity}x
                            </div>
                            <div>
                              <p className="font-bold dark:text-white">{item.name_en}</p>
                              <p className="text-xs text-gray-500">{item.size}</p>
                            </div>
                          </div>
                          <p className="font-bold dark:text-white">৳{item.price * item.quantity}</p>
                        </div>
                      ))}
                    </div>

                    <div className="bg-gray-50 dark:bg-gray-800/30 p-6 space-y-3">
                      {selectedOrder.promoCode && (
                        <div className="flex justify-between items-center text-emerald-600 dark:text-emerald-400">
                          <span className="text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                            <span className="p-1 bg-emerald-100 dark:bg-emerald-900/50 rounded flex items-center justify-center">
                              <Trash2 size={10} className="rotate-45" />
                            </span>
                            Promo Applied ({selectedOrder.promoCode})
                          </span>
                          <span className="font-bold">-৳{selectedOrder.originalTotal - selectedOrder.totalPrice}</span>
                        </div>
                      )}
                      <div className="flex justify-between items-center pt-3 border-t border-gray-200 dark:border-gray-700">
                        <span className="text-lg font-black dark:text-white uppercase tracking-tighter">Total Amount</span>
                        <span className="text-2xl font-black text-blue-600">৳{selectedOrder.totalPrice}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

function ProductsView({ products }: { products: Product[]; key?: string }) {
  const [editing, setEditing] = useState<Product | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const toggleActive = async (id: string, active: boolean) => {
    await updateDoc(doc(db, 'products', id), { active });
  };

  const filteredProducts = products.filter(p => 
    p.name_en.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.name_bn.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <button className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all">
          <Plus size={20} /> Add New Product
        </button>

        <div className="relative w-full md:w-72">
          <Package className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text"
            placeholder="Search products..."
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map(product => (
          <div key={product.id} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-4">
              <img src={product.image} className="w-16 h-16 rounded-xl object-cover" referrerPolicy="no-referrer" />
              <div>
                <p className="font-bold dark:text-white">{product.name_en}</p>
                <p className="text-sm text-gray-500">{product.size} - ৳{product.price}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => toggleActive(product.id, !product.active)}
                className={cn("p-2 rounded-lg", product.active ? "text-green-600 bg-green-50" : "text-gray-400 bg-gray-50")}
              >
                {product.active ? <Check size={18} /> : <X size={18} />}
              </button>
              <button className="p-2 text-blue-600 bg-blue-50 rounded-lg"><Edit2 size={18} /></button>
            </div>
          </div>
        ))}
        {filteredProducts.length === 0 && (
          <div className="col-span-full py-20 text-center">
            <Package size={48} className="mx-auto text-gray-200 mb-4" />
            <p className="text-gray-500 font-bold">No products found matching "{searchTerm}"</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function PromoCodesView({ codes }: { codes: PromoCode[]; key?: string }) {
  const [newCode, setNewCode] = useState({ code: '', type: 'percentage' as const, value: 0, active: true, description: '' });
  const [isAdding, setIsAdding] = useState(false);

  const addCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCode.code) return;
    await addDoc(collection(db, 'promoCodes'), newCode);
    setNewCode({ code: '', type: 'percentage', value: 0, active: true, description: '' });
    setIsAdding(false);
  };

  const deleteCode = async (id: string) => {
    if (confirm('Delete this code?')) {
      await deleteDoc(doc(db, 'promoCodes', id));
    }
  };

  const toggleCode = async (id: string, active: boolean) => {
    await updateDoc(doc(db, 'promoCodes', id), { active });
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex justify-between items-center">
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all"
        >
          <Plus size={20} /> Create Promo Code
        </button>
      </div>

      <AnimatePresence>
        {isAdding && (
          <motion.form 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            onSubmit={addCode}
            className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 space-y-4 overflow-hidden"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input 
                placeholder="PROMO10"
                className="px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border-none outline-none focus:ring-2 focus:ring-blue-500 uppercase font-bold"
                value={newCode.code}
                onChange={e => setNewCode({ ...newCode, code: e.target.value.toUpperCase() })}
                required
              />
              <select 
                className="px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border-none outline-none focus:ring-2 focus:ring-blue-500"
                value={newCode.type}
                onChange={e => setNewCode({ ...newCode, type: e.target.value as any })}
              >
                <option value="percentage">Percentage (%)</option>
                <option value="fixed">Fixed Amount (৳)</option>
              </select>
              <input 
                type="number"
                placeholder="Value"
                className="px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border-none outline-none focus:ring-2 focus:ring-blue-500"
                value={newCode.value}
                onChange={e => setNewCode({ ...newCode, value: Number(e.target.value) })}
                required
              />
            </div>
            <textarea 
              placeholder="Description (e.g., Summer Sale 2026)"
              className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border-none outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              value={newCode.description}
              onChange={e => setNewCode({ ...newCode, description: e.target.value })}
            />
            <div className="flex gap-4">
              <button type="submit" className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold">Save Code</button>
              <button type="button" onClick={() => setIsAdding(false)} className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl font-bold">Cancel</button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {codes.map(code => (
          <div key={code.id} className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-black text-lg text-blue-600 tracking-wider">{code.code}</p>
                <p className="text-xs text-gray-500 font-bold uppercase">
                  {code.type === 'percentage' ? `${code.value}% OFF` : `৳${code.value} OFF`}
                </p>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => toggleCode(code.id, !code.active)}
                  className={cn("p-2 rounded-lg transition-colors", code.active ? "bg-green-100 text-green-600" : "bg-gray-100 text-gray-400")}
                >
                  {code.active ? <Check size={18} /> : <X size={18} />}
                </button>
                <button onClick={() => deleteCode(code.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
            {code.description && (
              <p className="text-xs text-slate-500 dark:text-slate-400 border-t border-slate-50 dark:border-gray-800 pt-2 italic">
                {code.description}
              </p>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function SettingsView({ settings }: { settings: Settings | null; key?: string }) {
  const [formData, setFormData] = useState<Settings>({
    companyName: 'Milad Drinking Water',
    phone: '+8801711102448',
    email: 'miladdrinkingwater@gmail.com',
    address_en: 'Azadi 54/1, Mirbox Tula, Sylhet',
    address_bn: 'আজাদী ৫৪/১, মীরবক্সটুলা, সিলেট',
    whatsapp: '+8801711102448',
    bannerImage: ''
  });

  useEffect(() => {
    if (settings) {
      setFormData(settings);
    }
  }, [settings]);

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateDoc(doc(db, 'settings', 'global'), formData as any);
      alert('Settings updated!');
    } catch (e) {
      // If it doesn't exist, create it
      await addDoc(collection(db, 'settings'), { ...formData, id: 'global' });
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white dark:bg-gray-900 p-8 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm max-w-2xl">
      <form onSubmit={saveSettings} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Company Name</label>
            <input className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border-none focus:ring-2 focus:ring-blue-500 dark:text-white" value={formData.companyName} onChange={e => setFormData({ ...formData, companyName: e.target.value })} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Phone</label>
            <input className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border-none focus:ring-2 focus:ring-blue-500 dark:text-white" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} />
          </div>
        </div>
        <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Address (English)</label>
            <input className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border-none focus:ring-2 focus:ring-blue-500 dark:text-white" value={formData.address_en} onChange={e => setFormData({ ...formData, address_en: e.target.value })} />
        </div>
        <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Address (Bangla)</label>
            <input className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border-none focus:ring-2 focus:ring-blue-500 dark:text-white" value={formData.address_bn} onChange={e => setFormData({ ...formData, address_bn: e.target.value })} />
        </div>
        <button type="submit" className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20">
          Save All Changes
        </button>
      </form>
    </motion.div>
  );
}


