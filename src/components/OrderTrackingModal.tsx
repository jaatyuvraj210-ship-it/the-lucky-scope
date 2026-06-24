import React, { useState, useId } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Search, 
  Package, 
  Clock, 
  Truck, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles,
  MapPin,
  FileText
} from 'lucide-react';
import { OrderDetails, OrderStatus } from '../types';
import { fetchOrders } from '../firebaseService';

interface OrderTrackingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OrderTrackingModal: React.FC<OrderTrackingModalProps> = ({ isOpen, onClose }) => {
  const [orderIdInput, setOrderIdInput] = useState('');
  const [order, setOrder] = useState<OrderDetails | null>(null);
  const [error, setError] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const orderIdInputId = useId();

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderIdInput.trim()) return;

    setIsSearching(true);
    setError('');
    setOrder(null);

    try {
      const orders = await fetchOrders();
      const found = orders.find(
        o => o.id.toLowerCase() === orderIdInput.trim().toLowerCase()
      );

      if (found) {
        setOrder(found);
      } else {
        setError('We couldn\'t find that order ID, bestie! Please check the spelling or format. 🥺');
      }
    } catch (err) {
      console.error(err);
      setError('An error occurred while tracking. Please try again later.');
    } finally {
      setIsSearching(false);
    }
  };

  const getStatusStep = (status: OrderStatus) => {
    switch (status) {
      case 'Pending': return 1;
      case 'Processing': return 2;
      case 'Shipped': return 3;
      case 'Delivered': return 4;
      default: return 1;
    }
  };

  const currentStep = order ? getStatusStep(order.status) : 1;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-2 sm:p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#4A4A4A]/50 backdrop-blur-sm"
          />
          
          <motion.div 
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="relative w-full max-w-2xl bg-white rounded-[1.5rem] sm:rounded-[3rem] border border-[#FFDCE8] shadow-2xl overflow-hidden flex flex-col max-h-[95vh] sm:max-h-[85vh]"
          >
            {/* Header */}
            <div className="p-4 sm:p-6 border-b border-[#FFDCE8] flex justify-between items-center bg-[#FFF8FA]">
              <h2 className="text-xl font-bold text-[#4A4A4A] flex items-center gap-2">
                <Package size={22} className="text-[#E88BA5]" /> Track Your Order 📦
              </h2>
              <button 
                onClick={onClose} 
                className="p-2 hover:bg-[#FFDCE8] rounded-full text-[#E88BA5] transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-6 sm:space-y-8">
              {/* Search input */}
              <form onSubmit={handleTrack} className="space-y-4">
                <div className="space-y-1 text-left">
                  <label htmlFor={orderIdInputId} className="text-xs font-bold text-[#4A4A4A]/60 uppercase tracking-wider">Order Reference ID</label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#4A4A4A]/40" size={18} />
                      <input 
                        id={orderIdInputId}
                        required
                        type="text"
                        value={orderIdInput}
                        onChange={(e) => setOrderIdInput(e.target.value)}
                        placeholder="e.g. order_101 or TLS-XXXXXX"
                        className="w-full bg-[#FFF8FA] border-2 border-[#FFDCE8] rounded-2xl pl-12 pr-4 py-3.5 text-sm focus:ring-4 focus:ring-[#FFDCE8] focus:border-[#E88BA5] transition-all outline-none font-medium text-[#4A4A4A]"
                      />
                    </div>
                    <button 
                      type="submit"
                      disabled={isSearching}
                      className="bg-[#E88BA5] hover:bg-[#F8BBD0] text-white px-6 py-3.5 rounded-2xl font-bold text-sm shadow-md transition-all shrink-0 flex items-center gap-2"
                    >
                      {isSearching ? 'Tracking...' : 'Track 💖'}
                    </button>
                  </div>
                </div>

                {error && (
                  <p className="text-xs font-semibold text-red-500 bg-red-50 p-4 rounded-xl border border-red-100 text-left">
                    {error}
                  </p>
                )}
              </form>

              {order && (
                <div className="space-y-8 text-left">
                  {/* Status Visual Tracker */}
                  {order.status === 'Cancelled' ? (
                    <div className="bg-red-50 p-5 rounded-2xl border border-red-100 flex items-center gap-3 text-red-700">
                      <AlertCircle size={24} />
                      <div>
                        <p className="font-bold">This order has been cancelled.</p>
                        <p className="text-xs">If you believe this is an error, please reach out to us bestie! 💖</p>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-[#FFF8FA] p-6 rounded-3xl border border-[#FFDCE8]/60 space-y-6">
                      <div className="flex justify-between items-center border-b border-[#FFDCE8]/40 pb-4">
                        <div>
                          <p className="text-xs font-bold text-[#4A4A4A]/40 uppercase tracking-wider">Status</p>
                          <p className="text-lg font-bold text-[#E88BA5]">{order.status}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs font-bold text-[#4A4A4A]/40 uppercase tracking-wider">Estimated Delivery</p>
                          <p className="text-sm font-bold text-[#4A4A4A]">3-5 Business Days</p>
                        </div>
                      </div>

                      {/* Interactive Visual Line */}
                      <div className="relative flex justify-between items-center py-4">
                        <div className="absolute left-4 right-4 h-1 bg-[#FFDCE8] -z-10 top-1/2 -translate-y-1/2" />
                        <div 
                          className="absolute left-4 h-1 bg-[#E88BA5] -z-10 top-1/2 -translate-y-1/2 transition-all duration-1000" 
                          style={{ width: `${(currentStep - 1) * 33}%` }}
                        />

                        {[
                          { step: 1, label: 'Pending', icon: <Clock size={16} /> },
                          { step: 2, label: 'Processing', icon: <Sparkles size={16} /> },
                          { step: 3, label: 'Shipped', icon: <Truck size={16} /> },
                          { step: 4, label: 'Delivered', icon: <CheckCircle2 size={16} /> },
                        ].map((s) => (
                          <div key={s.step} className="flex flex-col items-center">
                            <div className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${currentStep >= s.step ? 'bg-[#E88BA5] text-white shadow-md' : 'bg-white border-2 border-[#FFDCE8] text-[#4A4A4A]/40'}`}>
                              {s.icon}
                            </div>
                            <span className={`text-[10px] font-bold mt-2 uppercase tracking-wider ${currentStep >= s.step ? 'text-[#E88BA5]' : 'text-[#4A4A4A]/40'}`}>
                              {s.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Order Details */}
                  <div className="bg-white rounded-3xl p-6 border border-[#FFDCE8]/60 space-y-4">
                    <h3 className="font-bold text-[#4A4A4A] text-base flex items-center gap-2 border-b border-[#FFDCE8]/30 pb-2">
                      <FileText size={18} className="text-[#E88BA5]" /> Order Details
                    </h3>
                    
                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <p className="text-[#4A4A4A]/50 font-bold uppercase tracking-wider">Order Reference</p>
                        <p className="text-sm font-bold text-[#E88BA5]">{order.id}</p>
                      </div>
                      <div>
                        <p className="text-[#4A4A4A]/50 font-bold uppercase tracking-wider">Order Date</p>
                        <p className="text-sm font-bold text-[#4A4A4A]">{new Date(order.createdAt).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-[#4A4A4A]/50 font-bold uppercase tracking-wider">Shipping Address</p>
                        <p className="text-xs text-[#4A4A4A] leading-relaxed font-semibold">{order.customer.address}</p>
                      </div>
                      <div>
                        <p className="text-[#4A4A4A]/50 font-bold uppercase tracking-wider">Payment Status</p>
                        <p className={`text-xs font-bold inline-block px-2 py-0.5 rounded uppercase mt-0.5 ${order.paymentStatus === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {order.paymentStatus || 'Pending'}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Items List */}
                  <div className="space-y-3">
                    <p className="text-xs font-bold text-[#4A4A4A]/50 uppercase tracking-wider">Ordered Products</p>
                    {order.items.map((item) => (
                      <div key={item.id} className="flex justify-between items-center bg-[#FFF8FA] p-4 rounded-2xl border border-[#FFDCE8]/50">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl overflow-hidden bg-white shrink-0 border border-[#FFDCE8]/40">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <p className="font-bold text-[#4A4A4A] text-sm line-clamp-1">{item.name}</p>
                            <p className="text-xs text-[#E88BA5] font-bold">Qty: {item.quantity}</p>
                          </div>
                        </div>
                        <p className="font-bold text-[#4A4A4A]">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    ))}
                    <div className="flex justify-between items-center pt-4 border-t-2 border-dashed border-[#FFDCE8]/60 font-bold text-lg">
                      <span className="text-[#4A4A4A]">Total Paid</span>
                      <span className="text-[#E88BA5] bg-[#FFF8FA] px-3 py-1 rounded-xl">${order.total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
