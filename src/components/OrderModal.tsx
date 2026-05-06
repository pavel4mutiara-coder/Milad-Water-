import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { X, Send, Phone, User, MapPin, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, OrderItem, PromoCode } from '../types';
import { collection, addDoc, serverTimestamp, query, where, getDocs } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { cn } from '../lib/utils';
import { Ticket } from 'lucide-react';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product;
}

export default function OrderModal({ isOpen, onClose, product }: OrderModalProps) {
  const { t, i18n } = useTranslation();
  const [quantity, setQuantity] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: ''
  });
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<PromoCode | null>(null);
  const [promoError, setPromoError] = useState('');

  const totalPrice = product.price * quantity;
  
  const discountAmount = appliedPromo 
    ? (appliedPromo.type === 'percentage' 
        ? (totalPrice * appliedPromo.value / 100)
        : Math.min(appliedPromo.value, totalPrice))
    : 0;
    
  const finalPrice = totalPrice - discountAmount;

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const applyPromo = async () => {
    if (!promoInput) return;
    setPromoError('');
    const promoCodesPath = 'promoCodes';
    try {
      const q = query(collection(db, promoCodesPath), where('code', '==', promoInput.toUpperCase()), where('active', '==', true));
      const snap = await getDocs(q);
      if (snap.empty) {
        setPromoError('Invalid or expired code');
        setAppliedPromo(null);
      } else {
        const promo = { id: snap.docs[0].id, ...snap.docs[0].data() } as PromoCode;
        setAppliedPromo(promo);
      }
    } catch (e) {
      handleFirestoreError(e, OperationType.LIST, promoCodesPath);
      setPromoError('Failed to verify code');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const ordersPath = 'orders';
    const orderData = {
      customerName: formData.name,
      phone: formData.phone,
      address: formData.address,
      items: [
        {
          productId: product.id,
          name_en: product.name_en,
          name_bn: product.name_bn,
          size: product.size,
          price: product.price,
          quantity
        }
      ],
      totalPrice,
      discount: appliedPromo ? {
        code: appliedPromo.code,
        amount: discountAmount
      } : null,
      finalPrice,
      status: 'pending',
      createdAt: serverTimestamp()
    };

    try {
      await addDoc(collection(db, ordersPath), orderData);
      setIsSuccess(true);
      
      // WhatsApp Integration
      const message = `*New Order from Website*%0A%0A*Customer:* ${formData.name}%0A*Phone:* ${formData.phone}%0A*Address:* ${formData.address}%0A%0A*Product:* ${i18n.language === 'en' ? product.name_en : product.name_bn} (${product.size})%0A*Quantity:* ${quantity}%0A*Total:* ৳${orderData.totalPrice}%0A%0A_Please confirm my order_`;
      
      setTimeout(() => {
        window.open(`https://wa.me/8801711102448?text=${message}`, '_blank');
      }, 1500);

    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, ordersPath);
      alert(t('order_error'));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="bg-white dark:bg-gray-900 w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl"
      >
        <div className="relative h-40 bg-blue-600">
          <img
            src={product.image}
            alt={product.name_en}
            className="w-full h-full object-cover mix-blend-overlay opacity-50"
            referrerPolicy="no-referrer"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors"
          >
            <X size={20} />
          </button>
          <div className="absolute inset-0 flex flex-col justify-end p-6">
            <h2 className="text-2xl font-bold text-white mb-1">
              {i18n.language === 'en' ? product.name_en : product.name_bn}
            </h2>
            <p className="text-blue-100 text-sm font-medium">
              {product.size} - ৳{product.price}
            </p>
          </div>
        </div>

        <div className="p-8">
          {!isSuccess ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl">
                <span className="font-medium text-gray-700 dark:text-gray-300">{t('select_quantity')}</span>
                <div className="flex items-center space-x-4">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 shadow-sm hover:border-blue-500 transition-colors"
                  >
                    <X size={16} className="rotate-45" />
                  </button>
                  <span className="text-xl font-bold w-8 text-center">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 shadow-sm hover:border-blue-500 transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    required
                    placeholder={t('name')}
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-blue-500 outline-none transition-all dark:text-white"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="tel"
                    required
                    placeholder={t('phone')}
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-blue-500 outline-none transition-all dark:text-white"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <textarea
                    required
                    placeholder={t('address')}
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-blue-500 outline-none transition-all dark:text-white resize-none h-24"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  />
                </div>

                {/* Promo Code Section */}
                <div className="bg-slate-50 dark:bg-gray-800/50 p-4 rounded-2xl border border-slate-100 dark:border-gray-800">
                  {!appliedPromo ? (
                    <div className="space-y-3">
                      <div className="flex gap-2">
                        <div className="relative flex-1">
                          <Ticket className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                          <input 
                            placeholder="PROMO CODE"
                            className="w-full pl-10 pr-4 py-2 rounded-xl bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-xs uppercase tracking-widest font-bold dark:text-white transition-all"
                            value={promoInput}
                            onChange={e => {
                              setPromoInput(e.target.value.toUpperCase());
                              setPromoError('');
                            }}
                          />
                        </div>
                        <button 
                          type="button" 
                          onClick={applyPromo}
                          disabled={!promoInput || isSubmitting}
                          className="px-6 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl text-xs font-black shadow-sm active:scale-95 transition-all disabled:opacity-50"
                        >
                          APPLY
                        </button>
                      </div>
                      {promoError && (
                        <motion.p 
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-[10px] text-red-500 font-bold flex items-center gap-1 ml-1"
                        >
                          <X size={10} /> {promoError}
                        </motion.p>
                      )}
                    </div>
                  ) : (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex items-center justify-between bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-900/30 p-3 rounded-xl"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-white">
                          <Ticket size={18} />
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-tighter">Applied Successfully</p>
                          <p className="text-xs font-bold dark:text-white">{appliedPromo.code}</p>
                        </div>
                      </div>
                      <button 
                        type="button" 
                        onClick={() => {
                          setAppliedPromo(null);
                          setPromoInput('');
                        }}
                        className="p-2 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 rounded-lg text-emerald-600 dark:text-emerald-400 transition-colors"
                      >
                        <X size={16} />
                      </button>
                    </motion.div>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-gray-800">
                <div className="flex items-center justify-between mb-4">
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Pricing Details</p>
                    {appliedPromo && (
                      <div className="flex items-center gap-4 text-xs font-bold">
                        <span className="text-slate-400 line-through">৳{totalPrice}</span>
                        <span className="text-emerald-500">Discount -৳{discountAmount}</span>
                      </div>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-slate-900 dark:text-white">৳{finalPrice}</p>
                    <p className="text-[10px] font-black text-blue-600 uppercase">Total Amount</p>
                  </div>
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-sm flex items-center justify-center gap-3 hover:bg-blue-700 disabled:opacity-50 shadow-xl shadow-blue-500/20 transition-all active:scale-[0.98]"
                >
                  {isSubmitting ? '...' : t('confirm_order')}
                  <Send size={18} />
                </button>
              </div>
            </form>
          ) : (
            <div className="py-12 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-20 h-20 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle2 size={48} />
              </motion.div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{t('order_success')}</h3>
              <p className="text-gray-500 dark:text-gray-400 mb-8">Opening WhatsApp for confirmation...</p>
              <button
                onClick={onClose}
                className="w-full py-4 rounded-2xl border-2 border-gray-200 dark:border-gray-800 font-bold hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

function Plus({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  );
}
