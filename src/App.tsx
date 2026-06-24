/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useId } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShoppingBag,
  Heart,
  Search,
  X,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  MessageCircle,
  Truck,
  ShieldCheck,
  Star,
  ChevronRight,
  ArrowRight,
  Menu,
  Instagram,
  Facebook,
  Twitter,
  Sparkles,
  Smile,
  ShieldAlert,
  SearchCode,
  Package,
  MapPin,
  Clock,
  ExternalLink
} from 'lucide-react';
import { Product, CartItem, OrderDetails, Category } from './types';
import { 
  fetchProducts, 
  fetchCategories, 
  createOrder, 
  fetchOrders 
} from './firebaseService';
import { AdminPanel } from './components/AdminPanel';
import { WishlistDrawer } from './components/WishlistDrawer';
import { OrderTrackingModal } from './components/OrderTrackingModal';

// --- Components ---


const Navbar = ({ 
  cartCount, 
  onOpenCart, 
  onOpenWishlist,
  onOpenTrackOrder,
  onOpenAdmin
}: { 
  cartCount: number; 
  onOpenCart: () => void; 
  onOpenWishlist: () => void; 
  onOpenTrackOrder: () => void;
  onOpenAdmin: () => void;
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-xl border-b border-[#FFDCE8] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 gap-2">
          <div className="flex items-center min-w-0">
            <a href="#" className="text-2xl sm:text-3xl font-headline font-bold text-[#E88BA5] tracking-tight truncate flex items-center gap-2">
              <Sparkles size={24} className="text-[#F8BBD0]" /> Lilyy Beads
            </a>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-[15px] font-bold text-[#4A4A4A] hover:text-[#E88BA5] transition-colors">Home</a>
            <a href="#shop" className="text-[15px] font-bold text-[#4A4A4A] hover:text-[#E88BA5] transition-colors">Shop</a>
            <a href="#categories" className="text-[15px] font-bold text-[#4A4A4A] hover:text-[#E88BA5] transition-colors">Custom Orders</a>
            <button 
              onClick={onOpenTrackOrder} 
              className="text-[15px] font-bold text-[#4A4A4A] hover:text-[#E88BA5] transition-colors bg-transparent border-none cursor-pointer"
            >
              Track Order 📦
            </button>
            <button 
              onClick={onOpenAdmin} 
              className="text-[15px] font-bold text-[#E88BA5] hover:text-[#F8BBD0] bg-[#FFF8FA] border border-[#FFDCE8] px-4 py-1.5 rounded-full shadow-sm hover:scale-105 transition-all"
            >
              Admin Panel 🎀
            </button>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-4">
            <button 
              onClick={onOpenTrackOrder}
              className="p-2 text-[#4A4A4A] hover:text-[#E88BA5] hover:bg-[#FFDCE8]/50 rounded-full transition-all md:hidden"
              title="Track Order"
            >
              <Package size={22} />
            </button>
            <button onClick={onOpenWishlist} className="p-2 text-[#4A4A4A] hover:text-[#E88BA5] hover:bg-[#FFDCE8]/50 rounded-full transition-all relative" title="Wishlist">
              <Heart size={22} />
            </button>
            <button onClick={onOpenCart} className="p-2 text-[#4A4A4A] hover:text-[#E88BA5] hover:bg-[#FFDCE8]/50 rounded-full transition-all relative" title="Shopping Cart">
              <ShoppingBag size={22} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-[#E88BA5] text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-white shadow-sm">
                  {cartCount}
                </span>
              )}
            </button>
            
            {/* Hamburger menu for mobile */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-[#4A4A4A] hover:text-[#E88BA5] hover:bg-[#FFDCE8]/50 rounded-full transition-all md:hidden"
              title="Toggle Menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile navigation panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden border-t border-[#FFDCE8] bg-white overflow-hidden shadow-inner"
          >
            <div className="px-6 py-6 space-y-4 flex flex-col text-left">
              <a 
                href="#" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-base font-bold text-[#4A4A4A] hover:text-[#E88BA5] py-2 transition-colors border-b border-[#FFDCE8]/40 flex items-center justify-between"
              >
                Home 🌸 <ChevronRight size={16} className="text-[#FFDCE8]" />
              </a>
              <a 
                href="#shop" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-base font-bold text-[#4A4A4A] hover:text-[#E88BA5] py-2 transition-colors border-b border-[#FFDCE8]/40 flex items-center justify-between"
              >
                Shop Collection 🎀 <ChevronRight size={16} className="text-[#FFDCE8]" />
              </a>
              <a 
                href="#categories" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-base font-bold text-[#4A4A4A] hover:text-[#E88BA5] py-2 transition-colors border-b border-[#FFDCE8]/40 flex items-center justify-between"
              >
                Custom Orders 💕 <ChevronRight size={16} className="text-[#FFDCE8]" />
              </a>
              <button 
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenTrackOrder();
                }}
                className="text-base font-bold text-[#4A4A4A] hover:text-[#E88BA5] py-2 transition-colors border-b border-[#FFDCE8]/40 flex items-center justify-between bg-transparent border-none text-left w-full cursor-pointer"
              >
                Track Your Order 📦 <ChevronRight size={16} className="text-[#FFDCE8]" />
              </button>
              <button 
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenAdmin();
                }}
                className="w-full text-center bg-[#FFF8FA] border-2 border-[#FFDCE8] hover:bg-[#FFDCE8]/20 text-[#E88BA5] py-3.5 rounded-2xl font-bold transition-all text-[15px] shadow-sm flex items-center justify-center gap-2 mt-4"
              >
                Admin Panel 🎀
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
  onBuyNow: (p: Product) => void;
  onAddToWishlist: (p: Product) => void;
  isWishlisted: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onBuyNow, onAddToWishlist, isWishlisted }) => {
  return (
    <motion.div 
      whileHover={{ y: -8 }}
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="group bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-[#FFDCE8]/50"
    >
      <div className="relative aspect-square overflow-hidden bg-[#FFF8FA] p-4">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 rounded-2xl"
        />
        <div className="absolute top-6 right-6 flex flex-col gap-2">
          <motion.button 
            whileTap={{ scale: 0.9 }}
            onClick={() => onAddToWishlist(product)}
            className={`p-2.5 rounded-full shadow-md backdrop-blur-md transition-all ${isWishlisted ? 'bg-[#E88BA5] text-white' : 'bg-white/90 text-[#4A4A4A] hover:text-[#E88BA5]'}`}
          >
            <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} className={isWishlisted ? "animate-pulse" : ""} />
          </motion.button>
        </div>
        {product.isTrending && (
          <div className="absolute top-6 left-6 bg-[#E88BA5] text-white text-[11px] font-bold px-3 py-1.5 rounded-full flex items-center gap-1 shadow-sm">
            <Sparkles size={12} fill="white" /> TRENDING
          </div>
        )}
        {product.stock <= 3 && (
          <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm text-[#E88BA5] text-[11px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
            Only {product.stock} left
          </div>
        )}
      </div>
      <div className="p-6">
        <p className="text-[11px] font-semibold text-[#E88BA5] mb-2 px-3 py-1 bg-[#FFDCE8]/40 inline-block rounded-full">{product.category}</p>
        <h3 className="font-bold text-[17px] text-[#4A4A4A] mb-2 leading-tight group-hover:text-[#E88BA5] transition-colors">{product.name}</h3>
        <div className="flex items-center gap-2 mb-5">
          {product.salePrice ? (
            <>
              <span className="text-xl font-headline font-bold text-[#E88BA5]">${product.salePrice.toFixed(2)}</span>
              <span className="text-sm font-medium text-[#4A4A4A]/50 line-through">${product.price.toFixed(2)}</span>
            </>
          ) : (
            <span className="text-xl font-headline font-bold text-[#4A4A4A]">${product.price.toFixed(2)}</span>
          )}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={() => onAddToCart(product)}
            className="bg-[#FFDCE8] text-[#E88BA5] py-3 rounded-2xl text-[13px] font-bold hover:bg-[#E88BA5] hover:text-white transition-all duration-300"
          >
            Add to Cart
          </button>
          <button 
            onClick={() => onBuyNow(product)}
            className="bg-[#E88BA5] text-white py-3 rounded-2xl text-[13px] font-bold hover:bg-[#F8BBD0] transition-all duration-300 shadow-md shadow-[#E88BA5]/20"
          >
            Buy Now
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const CartDrawer = ({ isOpen, onClose, items, onUpdateQuantity, onRemove, onCheckout }: { isOpen: boolean; onClose: () => void; items: CartItem[]; onUpdateQuantity: (id: string, q: number) => void; onRemove: (id: string) => void; onCheckout: () => void }) => {
  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-background shadow-2xl z-50 flex flex-col"
          >
            <div className="p-6 border-b border-[#FFDCE8] flex justify-between items-center bg-[#FFF8FA]">
              <h2 className="text-xl font-bold text-[#4A4A4A] flex items-center gap-2">
                Your Cart <span className="text-sm font-normal text-[#4A4A4A]/70">({items.length} items)</span>
              </h2>
              <button onClick={onClose} className="p-2 hover:bg-[#FFDCE8] rounded-full transition-colors text-[#E88BA5]">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-white">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-20 h-20 bg-[#FFDCE8] rounded-full flex items-center justify-center text-[#E88BA5]">
                    <ShoppingBag size={40} />
                  </div>
                  <h3 className="text-lg font-medium text-[#4A4A4A]">Your cart is empty</h3>
                  <p className="text-sm text-[#4A4A4A]/70">Looks like you haven't added anything yet!</p>
                  <button onClick={onClose} className="bg-[#E88BA5] text-white px-8 py-3 rounded-full font-bold text-sm shadow-md">
                    Start Shopping
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-4 group">
                    <div className="w-24 h-24 rounded-2xl overflow-hidden bg-[#FFF8FA] shrink-0 border border-[#FFDCE8]">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <div className="flex justify-between items-start gap-2">
                          <h4 className="font-medium text-[#4A4A4A] text-sm line-clamp-2 flex-1">{item.name}</h4>
                          <button onClick={() => onRemove(item.id)} className="text-[#E88BA5] hover:text-red-500 transition-colors shrink-0">
                            <Trash2 size={16} />
                          </button>
                        </div>
                        <p className="text-[#E88BA5] font-bold text-sm mt-1">${item.price.toFixed(2)}</p>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center border border-[#FFDCE8] rounded-lg overflow-hidden bg-[#FFF8FA]">
                          <button 
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            className="p-1.5 hover:bg-[#FFDCE8] text-[#4A4A4A]/80 transition-colors"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-8 text-center text-xs font-bold text-[#4A4A4A]">{item.quantity}</span>
                          <button 
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="p-1.5 hover:bg-[#FFDCE8] text-[#4A4A4A]/80 transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <p className="text-sm font-bold text-[#4A4A4A]">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 bg-[#FFF8FA] border-t border-[#FFDCE8] space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-[#4A4A4A]/80">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-[#4A4A4A]/80">
                    <span>Shipping</span>
                    <span className="text-[#E88BA5] font-bold">FREE</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold text-[#4A4A4A] pt-2 border-t border-[#FFDCE8] mt-2">
                    <span>Total</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                </div>
                <button 
                  onClick={onCheckout}
                  className="w-full bg-[#E88BA5] text-white py-4 rounded-2xl font-bold shadow-lg shadow-[#E88BA5]/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const CheckoutModal = ({ isOpen, onClose, cart, onOrderComplete }: { isOpen: boolean; onClose: () => void; cart: CartItem[]; onOrderComplete: (order: OrderDetails) => void }) => {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else {
      setIsSubmitting(true);
      try {
        const orderId = `TLS-${Math.floor(100000 + Math.random() * 900000)}`;
        const created = await createOrder({
          id: orderId,
          items: cart,
          total: subtotal,
          status: 'Pending',
          paymentStatus: 'Pending',
          createdAt: new Date().toISOString(),
          customer: formData
        });
        onOrderComplete(created);
      } catch (err) {
        console.error('Checkout failed', err);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-2 sm:p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-2xl bg-white rounded-[1.5rem] sm:rounded-[3rem] shadow-2xl overflow-hidden flex flex-col max-h-[95vh] sm:max-h-[90vh] border border-[#FFDCE8]"
          >
            <div className="p-4 sm:p-6 border-b border-[#FFDCE8] flex justify-between items-center bg-[#FFF8FA]">
              <h2 className="text-xl font-bold text-[#4A4A4A]">Checkout 💕</h2>
              <button onClick={onClose} className="p-2 hover:bg-[#FFDCE8] rounded-full transition-colors text-[#E88BA5]">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-8">
              <div className="flex justify-center mb-8">
                <div className="flex items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-colors shadow-sm ${step >= 1 ? 'bg-[#E88BA5] text-white' : 'bg-[#FFDCE8]/50 text-[#4A4A4A]/50'}`}>1</div>
                  <div className={`w-16 h-1 transition-colors ${step >= 2 ? 'bg-[#E88BA5]' : 'bg-[#FFDCE8]/50'}`} />
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-colors shadow-sm ${step >= 2 ? 'bg-[#E88BA5] text-white' : 'bg-[#FFDCE8]/50 text-[#4A4A4A]/50'}`}>2</div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {step === 1 ? (
                  <div className="space-y-4">
                    <h3 className="text-lg font-bold text-[#4A4A4A] mb-4">Shipping Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-[#4A4A4A]/60 uppercase tracking-wider">Full Name</label>
                        <input 
                          required
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="w-full bg-[#FFF8FA] border-2 border-[#FFDCE8] rounded-2xl p-4 focus:ring-4 focus:ring-[#FFDCE8] focus:border-[#E88BA5] transition-all text-[#4A4A4A] outline-none font-medium"
                          placeholder="Lily Bead"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-[#4A4A4A]/60 uppercase tracking-wider">Phone Number</label>
                        <input 
                          required
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full bg-[#FFF8FA] border-2 border-[#FFDCE8] rounded-2xl p-4 focus:ring-4 focus:ring-[#FFDCE8] focus:border-[#E88BA5] transition-all text-[#4A4A4A] outline-none font-medium"
                          placeholder="+1 234 567 890"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#4A4A4A]/60 uppercase tracking-wider">Email Address</label>
                      <input 
                        required
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full bg-[#FFF8FA] border-2 border-[#FFDCE8] rounded-2xl p-4 focus:ring-4 focus:ring-[#FFDCE8] focus:border-[#E88BA5] transition-all text-[#4A4A4A] outline-none font-medium"
                        placeholder="lily@example.com"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#4A4A4A]/60 uppercase tracking-wider">Shipping Address</label>
                      <textarea 
                        required
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        rows={3}
                        className="w-full bg-[#FFF8FA] border-2 border-[#FFDCE8] rounded-2xl p-4 focus:ring-4 focus:ring-[#FFDCE8] focus:border-[#E88BA5] transition-all resize-none text-[#4A4A4A] outline-none font-medium"
                        placeholder="123 Sparkle St, Cute City, 12345"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <h3 className="text-lg font-bold text-[#4A4A4A] mb-4">Payment Method</h3>
                    <div className="p-6 border-2 border-[#E88BA5] bg-[#FFF8FA] rounded-[2rem] flex items-center justify-between shadow-sm">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-[#E88BA5] shadow-sm border border-[#FFDCE8]">
                          <Truck size={28} />
                        </div>
                        <div>
                          <p className="font-bold text-[#4A4A4A]">Cash on Delivery (COD)</p>
                          <p className="text-xs text-[#4A4A4A]/70 font-medium">Pay when your cute order arrives</p>
                        </div>
                      </div>
                      <CheckCircle2 className="text-[#E88BA5]" size={28} />
                    </div>
                    
                    <div className="bg-[#FFF8FA] p-4 sm:p-8 rounded-[1.5rem] sm:rounded-[2rem] space-y-4 border border-[#FFDCE8]">
                      <h4 className="font-bold text-[#4A4A4A] text-sm uppercase tracking-wider mb-6 flex items-center gap-2"><Heart size={16} className="text-[#E88BA5]"/> Order Summary</h4>
                      <div className="space-y-3">
                        {cart.map(item => (
                          <div key={item.id} className="flex justify-between text-[15px] font-medium">
                            <span className="text-[#4A4A4A]/80">{item.name} x {item.quantity}</span>
                            <span className="font-bold text-[#4A4A4A]">${(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                      <div className="pt-6 border-t border-[#FFDCE8] flex justify-between items-center font-bold text-xl mt-4">
                        <span className="text-[#4A4A4A]">Total Amount</span>
                        <span className="text-[#E88BA5]">${subtotal.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="pt-6 flex gap-4">
                  {step === 2 && (
                    <button 
                      type="button"
                      onClick={() => setStep(1)}
                      className="flex-1 bg-[#FFDCE8]/50 text-[#4A4A4A] py-4 rounded-2xl font-bold hover:bg-[#FFDCE8] transition-all border border-transparent hover:border-[#F8BBD0]"
                    >
                      Back
                    </button>
                  )}
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-[2] bg-[#E88BA5] disabled:bg-[#FFDCE8] disabled:text-[#4A4A4A]/50 text-white py-4 rounded-2xl font-bold shadow-lg shadow-[#E88BA5]/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                  >
                    {isSubmitting ? 'Processing Order...' : step === 1 ? 'Continue to Payment' : 'Complete Order 💖'}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const OrderSuccess = ({ order, onContinue }: { order: OrderDetails; onContinue: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-2xl mx-auto py-24 px-4 text-center"
    >
      <div className="w-28 h-28 bg-[#FFF8FA] text-[#E88BA5] border-4 border-[#FFDCE8] rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-[#FFDCE8]/40">
        <Heart size={48} fill="currentColor" className="animate-pulse" />
      </div>
      <h1 className="text-4xl md:text-5xl font-headline font-bold text-[#4A4A4A] mb-4">Order Successful! 🎉</h1>
      <p className="text-xl text-[#4A4A4A]/80 mb-2 font-medium">Thank you for supporting our small business ✨</p>
      <p className="text-sm text-[#E88BA5] mb-10 uppercase tracking-widest font-bold bg-[#FFDCE8]/30 inline-block px-4 py-2 rounded-full">Order ID: {order.id}</p>
      
      <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-xl shadow-[#FFDCE8]/20 border border-[#FFDCE8] text-left mb-10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFDCE8]/30 rounded-bl-full -z-10" />
        <h3 className="font-bold text-[#4A4A4A] text-xl mb-6 flex items-center gap-2"><ShoppingBag size={20} className="text-[#E88BA5]" /> Order Summary</h3>
        <div className="space-y-4 mb-6">
          {order.items.map(item => (
            <div key={item.id} className="flex justify-between items-center bg-[#FFF8FA] p-4 rounded-2xl border border-[#FFDCE8]/50">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-white border border-[#FFDCE8]">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="font-bold text-[#4A4A4A] text-[15px] line-clamp-1">{item.name}</p>
                  <p className="text-xs text-[#E88BA5] font-bold">Qty: {item.quantity}</p>
                </div>
              </div>
              <p className="font-bold text-[#4A4A4A] text-lg">${(item.price * item.quantity).toFixed(2)}</p>
            </div>
          ))}
        </div>
        <div className="flex justify-between items-center pt-6 border-t-2 border-dashed border-[#FFDCE8] font-bold text-2xl mt-8">
          <span className="text-[#4A4A4A]">Total Paid</span>
          <span className="text-[#E88BA5] bg-[#FFF8FA] px-4 py-2 rounded-xl">${order.total.toFixed(2)}</span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button 
          onClick={onContinue}
          className="bg-[#E88BA5] text-white px-10 py-4 rounded-full font-bold shadow-lg shadow-[#E88BA5]/30 hover:scale-[1.05] hover:bg-[#F8BBD0] transition-all"
        >
          Continue Shopping 🎀
        </button>
        <a 
          href="https://wa.me/1234567890" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-green-500 text-white px-10 py-4 rounded-full font-bold shadow-lg shadow-green-500/20 hover:scale-[1.05] transition-all flex items-center justify-center gap-2"
        >
          <MessageCircle size={20} />
          Contact on WhatsApp
        </a>
      </div>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [lastOrder, setLastOrder] = useState<OrderDetails | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Dynamic Catalog States
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoadingCatalog, setIsLoadingCatalog] = useState(true);
  const [isTrackingOpen, setIsTrackingOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  const loadCatalogData = async () => {
    setIsLoadingCatalog(true);
    try {
      const [prodList, catList] = await Promise.all([
        fetchProducts(),
        fetchCategories()
      ]);
      setProducts(prodList);
      setCategories(catList);
    } catch (err) {
      console.error('Error loading catalog', err);
    } finally {
      setIsLoadingCatalog(false);
    }
  };

  // Load initial products and categories from Firestore
  useEffect(() => {
    loadCatalogData();
  }, []);

  // Load cart from localStorage
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('lucky_scoop_cart');
      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) setCart(parsed);
      }
    } catch (error) {
      console.error('Failed to parse cart from local storage', error);
      localStorage.removeItem('lucky_scoop_cart');
    }
    
    try {
      const savedWishlist = localStorage.getItem('lucky_scoop_wishlist');
      if (savedWishlist) {
        const parsed = JSON.parse(savedWishlist);
        if (Array.isArray(parsed)) setWishlist(parsed);
      }
    } catch (error) {
      console.error('Failed to parse wishlist from local storage', error);
      localStorage.removeItem('lucky_scoop_wishlist');
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem('lucky_scoop_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('lucky_scoop_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleBuyNow = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCheckoutOpen(true);
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity < 1) return;
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity } : item));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const toggleWishlist = (product: Product) => {
    setWishlist(prev => 
      prev.includes(product.id) ? prev.filter(id => id !== product.id) : [...prev, product.id]
    );
  };

  const handleOrderComplete = (order: OrderDetails) => {
    setLastOrder(order);
    setCart([]);
    setIsCheckoutOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery, products]);

  if (lastOrder) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar 
          cartCount={0} 
          onOpenCart={() => setIsCartOpen(true)} 
          onOpenWishlist={() => setIsWishlistOpen(true)} 
          onOpenTrackOrder={() => setIsTrackingOpen(true)}
          onOpenAdmin={() => setIsAdminOpen(true)}
        />
        <OrderSuccess order={lastOrder} onContinue={() => setLastOrder(null)} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background font-body selection:bg-primary/10">
      <Navbar 
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)} 
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenTrackOrder={() => setIsTrackingOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      <main>
        {/* Hero Section */}
        <section className="relative min-h-[85vh] flex items-center bg-gradient-to-br from-[#FFF8FA] via-[#FFDCE8]/30 to-[#F8BBD0]/40 py-20 lg:py-0 overflow-hidden">
          <div className="absolute inset-0 z-0 overflow-hidden">
            <motion.div 
              animate={{ y: [-20, 20, -20], x: [-10, 10, -10], rotate: [0, 5, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[20%] left-[10%] opacity-40 text-[#E88BA5]"
            >
              <Heart size={64} fill="currentColor" />
            </motion.div>
            <motion.div 
              animate={{ y: [20, -20, 20], x: [10, -10, 10], rotate: [0, -10, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-[20%] right-[10%] opacity-40 text-[#F8BBD0]"
            >
              <Sparkles size={80} fill="currentColor" />
            </motion.div>
            <div className="absolute top-20 right-20 w-72 h-72 bg-[#FFDCE8]/60 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-0 left-20 w-96 h-96 bg-[#F8BBD0]/40 rounded-full blur-3xl animate-pulse delay-700" />
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-md px-4 py-2 rounded-full mb-6 border border-[#FFDCE8]">
                <Sparkles size={16} className="text-[#E88BA5]" />
                <span className="text-[13px] font-bold text-[#E88BA5] tracking-wide uppercase">New Kawaii Collection</span>
              </div>
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-headline font-bold text-[#4A4A4A] leading-[1.1] mb-6 tracking-tight">
                Handmade Beads <br />
                <span className="text-[#E88BA5]">for Cute Souls 🎀</span>
              </h1>
              <p className="text-lg sm:text-xl text-[#4A4A4A]/80 mb-10 max-w-lg leading-relaxed font-medium">
                Unique bracelets, necklaces and custom creations made with love, sparkles, and happy thoughts!
              </p>
              <div className="flex flex-wrap gap-4">
                <a 
                  href="#shop"
                  className="bg-[#E88BA5] text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-[#E88BA5]/30 hover:scale-[1.05] hover:bg-[#F8BBD0] transition-all flex items-center gap-2"
                >
                  Shop Collection <ArrowRight size={20} />
                </a>
                <a 
                  href="#categories"
                  className="bg-white text-[#E88BA5] px-8 py-4 rounded-full font-bold shadow-md hover:bg-[#FFDCE8]/50 border border-[#FFDCE8] transition-all"
                >
                  Custom Order
                </a>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, type: "spring" }}
              className="hidden lg:block relative"
            >
              <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl shadow-[#E88BA5]/20 rotate-3 hover:rotate-0 transition-transform duration-500 border-8 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=1200" 
                  alt="Hero" 
                  className="w-full h-[600px] object-cover"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 z-20 bg-white p-6 rounded-3xl shadow-xl border border-[#FFDCE8] -rotate-6">
                <div className="flex items-center gap-4 mb-2">
                  <div className="flex -space-x-2">
                    {[1,2,3].map(i => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-[#FFDCE8] overflow-hidden shadow-sm">
                        <img src={`https://i.pravatar.cc/100?img=${i+25}`} alt="User" />
                      </div>
                    ))}
                  </div>
                  <p className="text-sm font-bold text-[#4A4A4A]">500+ Happy Besties</p>
                </div>
                <div className="flex text-[#E88BA5]">
                  {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Trust Badges */}
        <section className="py-12 bg-white border-y border-[#FFDCE8]/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col sm:flex-row items-center justify-center text-center sm:text-left gap-4 p-6 rounded-3xl bg-[#FFF8FA] border border-[#FFDCE8]">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-[#E88BA5] shadow-sm shrink-0 shadow-[#E88BA5]/10">
                  <Truck size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-[#4A4A4A]">Fast Free Shipping</h4>
                  <p className="text-[13px] text-[#4A4A4A]/70">On all cute orders over $50</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center text-center sm:text-left gap-4 p-6 rounded-3xl bg-[#FFF8FA] border border-[#FFDCE8]">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-[#E88BA5] shadow-sm shrink-0 shadow-[#E88BA5]/10">
                  <ShieldCheck size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-[#4A4A4A]">100% Satisfaction</h4>
                  <p className="text-[13px] text-[#4A4A4A]/70">Love it or we'll make it right</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center text-center sm:text-left gap-4 p-6 rounded-3xl bg-[#FFF8FA] border border-[#FFDCE8]">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-[#E88BA5] shadow-sm shrink-0 shadow-[#E88BA5]/10">
                  <Heart size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-[#4A4A4A]">Made With Love</h4>
                  <p className="text-[13px] text-[#4A4A4A]/70">Handmade just for you</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section id="categories" className="py-24 bg-[#FFF8FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-headline font-bold text-[#4A4A4A] mb-4 flex items-center justify-center gap-3">
                <Heart size={32} fill="#FFDCE8" className="text-[#FFDCE8]" /> Shop by Category <Heart size={32} fill="#FFDCE8" className="text-[#FFDCE8]" />
              </h2>
              <div className="w-24 h-2 bg-[#FFDCE8] mx-auto rounded-full" />
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.map((cat, i) => (
                <motion.div 
                  key={cat.id}
                  whileHover={{ y: -5, scale: 1.02 }}
                  onClick={() => setActiveCategory(cat.name)}
                  className={`relative h-64 rounded-[2rem] overflow-hidden cursor-pointer group shadow-sm ${activeCategory === cat.name ? 'ring-4 ring-[#E88BA5] ring-offset-4' : ''}`}
                >
                  <img 
                    src={cat.image} 
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#4A4A4A]/80 via-[#4A4A4A]/20 to-transparent" />
                  <div className="absolute bottom-6 left-6">
                    <h3 className="text-2xl font-headline font-bold text-white mb-2">{cat.name}</h3>
                    <span className="text-xs font-bold text-[#FFDCE8] uppercase tracking-widest flex items-center gap-2">
                      Explore <ArrowRight size={14} />
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 bg-[#FFDCE8]/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-[3rem] p-8 md:p-16 shadow-xl shadow-[#FFDCE8]/50 border border-[#FFDCE8]">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="order-2 lg:order-1 relative">
                  <div className="aspect-square rounded-[2rem] overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=1000" 
                      alt="Handmade Jewelry Creation" 
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <motion.div 
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -bottom-8 -right-8 bg-[#FFF8FA] p-6 rounded-3xl shadow-xl border border-[#FFDCE8] flex items-center gap-4"
                  >
                    <div className="bg-[#FFDCE8] p-3 rounded-full text-[#E88BA5]">
                      <Heart size={24} fill="currentColor" />
                    </div>
                    <div>
                      <p className="font-bold text-[#4A4A4A]">100% Handmade</p>
                      <p className="text-sm text-[#4A4A4A]/70">With love & care</p>
                    </div>
                  </motion.div>
                </div>
                <div className="order-1 lg:order-2">
                  <div className="inline-flex items-center gap-2 bg-[#FFF8FA] px-4 py-2 rounded-full mb-6 border border-[#FFDCE8]">
                    <Smile size={16} className="text-[#E88BA5]" />
                    <span className="text-[13px] font-bold text-[#E88BA5] tracking-wide uppercase">Our Story</span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-headline font-bold text-[#4A4A4A] mb-6 leading-tight">
                    Making the world <span className="text-[#E88BA5]">cuter</span>, one bead at a time.
                  </h2>
                  <p className="text-lg text-[#4A4A4A]/80 mb-6 leading-relaxed">
                    Welcome to Lilyy Beads! What started as a small hobby of stringing colorful beads together has blossomed into a beautiful community of cute souls who love wearing their happy hearts on their sleeves.
                  </p>
                  <p className="text-lg text-[#4A4A4A]/80 mb-10 leading-relaxed">
                    Every piece is carefully handmade using premium materials, pastel dreams, and a sprinkle of magic. Whether you are looking for a personalized name bracelet or a chunky kawaii necklace, we make sure each creation brings a smile to your face.
                  </p>
                  <div className="flex items-center gap-6">
                    <img src="https://i.pravatar.cc/100?img=5" alt="Founder" className="w-16 h-16 rounded-full ring-4 ring-[#FFDCE8]" />
                    <div>
                      <p className="font-headline font-bold text-xl text-[#4A4A4A]">Lilyy</p>
                      <p className="text-sm text-[#E88BA5] font-bold uppercase tracking-wider">Founder & Creator</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Shop Section */}
        <section id="shop" className="py-24 bg-[#FFF8FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div>
                <h2 className="text-4xl font-headline font-bold text-[#4A4A4A] mb-4">Best Sellers 🎀</h2>
                <div className="w-20 h-2 bg-[#FFDCE8] rounded-full" />
              </div>
              <div className="flex flex-wrap gap-2">
                {['All', ...categories.map(c => c.name)].map(cat => (
                  <button 
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-6 py-2.5 rounded-full text-[13px] font-bold transition-all ${activeCategory === cat ? 'bg-[#E88BA5] text-white shadow-lg shadow-[#E88BA5]/30' : 'bg-[#FFDCE8]/50 text-[#4A4A4A] hover:bg-[#FFDCE8] border border-transparent hover:border-[#F8BBD0]'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredProducts.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={addToCart}
                  onBuyNow={handleBuyNow}
                  onAddToWishlist={toggleWishlist}
                  isWishlisted={wishlist.includes(product.id)}
                />
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-20 bg-white rounded-3xl border border-[#FFDCE8] shadow-sm">
                <Heart className="mx-auto text-[#FFDCE8] mb-4" size={48} />
                <p className="text-[#4A4A4A] font-medium">Sorry bestie, no cute finds in this category yet!</p>
              </div>
            )}
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="py-24 bg-white relative overflow-hidden">
          <div className="absolute top-10 right-10 opacity-20"><Heart size={64} fill="#FFDCE8" className="text-[#FFDCE8]" /></div>
          <div className="absolute bottom-10 left-10 opacity-20"><Sparkles size={80} fill="#F8BBD0" className="text-[#F8BBD0]" /></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-headline font-bold text-[#4A4A4A] mb-4">Happy Besties 💕</h2>
              <div className="w-20 h-2 bg-[#FFDCE8] mx-auto rounded-full" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { name: 'Amelia R.', text: "The packaging alone made me cry happy tears! You can tell so much love goes into every single bead. I'm obsessed!", rating: 5 },
                { name: 'Leo M.', text: "Ordered a custom name bracelet for my best friend and it turned out PERFECT. The pastel aesthetic is exactly what we wanted.", rating: 5 },
                { name: 'Sarah K.', text: "Bought three different phone charms and each one acts as a little dopamine hit every time I look at my phone! Definitely buying again.", rating: 5 }
              ].map((rev, i) => (
                <motion.div 
                  key={i} 
                  whileHover={{ y: -10 }}
                  className="bg-[#FFF8FA] p-8 rounded-[3rem] shadow-sm border border-[#FFDCE8] relative"
                >
                  <div className="absolute -top-6 -right-6 w-16 h-16 bg-white rounded-full flex items-center justify-center text-[#E88BA5] shadow-sm border border-[#FFDCE8]">
                    <Heart size={24} fill="currentColor" />
                  </div>
                  <div className="flex text-[#E88BA5] mb-6">
                    {[1,2,3,4,5].map(star => <Star key={star} size={18} fill="currentColor" />)}
                  </div>
                  <p className="text-[#4A4A4A]/90 font-medium mb-8 leading-relaxed">"{rev.text}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#FFDCE8] flex items-center justify-center font-bold text-[#E88BA5] border-2 border-white shadow-sm">
                      {rev.name[0]}
                    </div>
                    <span className="font-bold text-[#4A4A4A]">{rev.name}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-24 bg-[#FFDCE8]/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-[4rem] p-10 md:p-16 text-center shadow-xl shadow-[#FFDCE8]/20 border border-[#FFDCE8] relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#F8BBD0] via-[#E88BA5] to-[#F8BBD0]" />
               <h2 className="text-3xl md:text-5xl font-headline font-bold text-[#4A4A4A] mb-4">Join the Lilyy Beads Family 💕</h2>
               <p className="text-lg text-[#4A4A4A]/70 mb-10 max-w-xl mx-auto">Get 10% off your first cute order, plus early access to new collections and exclusive discounts!</p>
               <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                 <input 
                   type="email" 
                   placeholder="Enter your email bestie" 
                   className="bg-[#FFF8FA] border-2 border-[#FFDCE8] rounded-full px-6 py-4 text-[15px] flex-1 focus:ring-4 focus:ring-[#FFDCE8] focus:border-[#E88BA5] transition-all outline-none text-[#4A4A4A] placeholder:text-[#4A4A4A]/40 font-medium"
                 />
                 <button className="bg-[#E88BA5] text-white px-8 py-4 rounded-full font-bold shadow-md shadow-[#E88BA5]/20 hover:scale-105 transition-all">
                   Subscribe
                 </button>
               </div>
            </div>
          </div>
        </section>

        {/* Instagram Gallery */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-4">
              <h2 className="text-4xl font-headline font-bold text-[#4A4A4A]">Follow the Sparkle ✨</h2>
              <a href="#" className="bg-[#FFF8FA] text-[#E88BA5] px-6 py-3 rounded-full font-bold text-sm flex items-center gap-2 hover:bg-[#FFDCE8] transition-colors border border-[#FFDCE8]">
                <Instagram size={18} /> @lilyybeads
              </a>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[1,2,3,4].map(i => (
                <div key={i} className="aspect-square rounded-[2rem] overflow-hidden group relative shadow-sm border border-[#FFDCE8]">
                  <img 
                    src={`https://images.unsplash.com/photo-${1635767798638 + i * 100}?auto=format&fit=crop&q=80&w=600`} 
                    alt="Instagram" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-[#E88BA5]/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Heart className="text-white" fill="white" size={36} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#FFF8FA] pt-24 pb-12 border-t border-[#FFDCE8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <span className="text-3xl font-headline font-bold text-[#E88BA5] tracking-tight mb-6 flex items-center gap-2">
                Lilyy Beads <Sparkles size={24} className="text-[#F8BBD0]" />
              </span>
              <p className="text-[#4A4A4A]/70 text-sm leading-relaxed mb-8">
                Handmade charms, beads, and cute accessories. Small business run with big dreams 🎀
              </p>
              <div className="flex space-x-3">
                <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#E88BA5] hover:bg-[#E88BA5] hover:text-white transition-colors shadow-sm border border-[#FFDCE8]">
                  <Instagram size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#E88BA5] hover:bg-[#E88BA5] hover:text-white transition-colors shadow-sm border border-[#FFDCE8]">
                  <Facebook size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#E88BA5] hover:bg-[#E88BA5] hover:text-white transition-colors shadow-sm border border-[#FFDCE8]">
                  <MessageCircle size={18} />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-[#4A4A4A] text-lg mb-6">Explore</h4>
              <ul className="space-y-4 text-[#4A4A4A]/70 text-sm font-medium">
                <li><a href="#" className="hover:text-[#E88BA5] transition-colors flex items-center gap-2"><ArrowRight size={14} className="text-[#F8BBD0]" /> Shop All</a></li>
                <li><a href="#categories" className="hover:text-[#E88BA5] transition-colors flex items-center gap-2"><ArrowRight size={14} className="text-[#F8BBD0]" /> Custom Orders</a></li>
                <li><a href="#about" className="hover:text-[#E88BA5] transition-colors flex items-center gap-2"><ArrowRight size={14} className="text-[#F8BBD0]" /> Our Story</a></li>
                <li><a href="#testimonials" className="hover:text-[#E88BA5] transition-colors flex items-center gap-2"><ArrowRight size={14} className="text-[#F8BBD0]" /> Reviews</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-[#4A4A4A] text-lg mb-6">Customer Care</h4>
              <ul className="space-y-4 text-[#4A4A4A]/70 text-sm font-medium">
                <li><a href="#" className="hover:text-[#E88BA5] transition-colors flex items-center gap-2"><ArrowRight size={14} className="text-[#F8BBD0]" /> Contact Us</a></li>
                <li><a href="#" className="hover:text-[#E88BA5] transition-colors flex items-center gap-2"><ArrowRight size={14} className="text-[#F8BBD0]" /> FAQs</a></li>
                <li><a href="#" className="hover:text-[#E88BA5] transition-colors flex items-center gap-2"><ArrowRight size={14} className="text-[#F8BBD0]" /> Shipping & Returns</a></li>
                <li><a href="#" className="hover:text-[#E88BA5] transition-colors flex items-center gap-2"><ArrowRight size={14} className="text-[#F8BBD0]" /> Size Guide</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-[#4A4A4A] text-lg mb-6">Contact</h4>
              <ul className="space-y-4 text-[#4A4A4A]/70 text-sm font-medium">
                <li><a href="mailto:hello@lilyybeads.com" className="hover:text-[#E88BA5] transition-colors">hello@lilyybeads.com</a></li>
                <li><span className="text-[#4A4A4A]/50">Mon - Fri, 9am - 5pm</span></li>
                <li className="pt-4">
                  <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-[#FFDCE8] text-[#E88BA5] shadow-sm">
                    <CheckCircle2 size={16} /> Secure Checkout
                  </div>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-[#FFDCE8] text-center flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[#4A4A4A]/50 text-xs font-medium uppercase tracking-widest">
              © 2024 LILYY BEADS. MADE WITH 💖
            </p>
            <div className="flex gap-4">
              <span className="w-8 h-5 bg-[#FFDCE8] rounded-md opacity-50"></span>
              <span className="w-8 h-5 bg-[#FFDCE8] rounded-md opacity-50"></span>
              <span className="w-8 h-5 bg-[#FFDCE8] rounded-md opacity-50"></span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/1234567890" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-[#E88BA5] text-white w-14 h-14 rounded-full shadow-lg shadow-[#E88BA5]/40 hover:scale-110 transition-transform duration-300 flex items-center justify-center border-2 border-white"
      >
        <MessageCircle size={28} />
      </a>

      {/* Modals & Drawers */}
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <CheckoutModal 
        isOpen={isCheckoutOpen} 
        onClose={() => setIsCheckoutOpen(false)} 
        cart={cart}
        onOrderComplete={handleOrderComplete}
      />

      <WishlistDrawer 
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistIds={wishlist}
        products={products}
        onRemoveFromWishlist={(prod) => toggleWishlist(prod)}
        onAddToCart={addToCart}
      />

      <OrderTrackingModal 
        isOpen={isTrackingOpen}
        onClose={() => setIsTrackingOpen(false)}
      />

      <AdminPanel 
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        onRefreshData={loadCatalogData}
      />
    </div>
  );
}
