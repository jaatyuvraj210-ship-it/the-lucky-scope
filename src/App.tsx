/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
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
  Twitter
} from 'lucide-react';

// --- Types ---

interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Jewelry' | 'Gift Boxes' | 'Accessories';
  image: string;
  isTrending?: boolean;
  stock: number;
  discount?: number;
}

interface CartItem extends Product {
  quantity: number;
}

interface OrderDetails {
  id: string;
  items: CartItem[];
  total: number;
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
  };
}

// --- Constants ---

const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Celestial Gold Layer',
    price: 42.00,
    category: 'Jewelry',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800',
    isTrending: true,
    stock: 3,
  },
  {
    id: '2',
    name: 'The Self-Care Scoop',
    price: 65.00,
    category: 'Gift Boxes',
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=800',
    stock: 10,
    discount: 15,
  },
  {
    id: '3',
    name: 'Silk Dream Scrunchie Set',
    price: 18.00,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1631730359585-38a4935cbb4e?auto=format&fit=crop&q=80&w=800',
    stock: 5,
  },
  {
    id: '4',
    name: 'Morning Pearl Hoops',
    price: 35.00,
    category: 'Jewelry',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800',
    stock: 8,
  },
  {
    id: '5',
    name: 'Midnight Star Pendant',
    price: 48.00,
    category: 'Jewelry',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800',
    isTrending: true,
    stock: 2,
  },
  {
    id: '6',
    name: 'Pastel Cloud Clips',
    price: 12.00,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1617391654484-2894196c2cc9?auto=format&fit=crop&q=80&w=800',
    stock: 15,
  },
  {
    id: '7',
    name: 'Golden Hour Bundle',
    price: 85.00,
    category: 'Gift Boxes',
    image: 'https://images.unsplash.com/photo-1607083206968-13611e3d76db?auto=format&fit=crop&q=80&w=800',
    stock: 4,
  },
  {
    id: '8',
    name: 'Rose Whisper Earrings',
    price: 28.00,
    category: 'Jewelry',
    image: 'https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&q=80&w=800',
    stock: 6,
  }
];

// --- Components ---

const Navbar = ({ cartCount, onOpenCart, onOpenWishlist }: { cartCount: number; onOpenCart: () => void; onOpenWishlist: () => void }) => {
  return (
    <nav className="sticky top-0 z-40 w-full bg-background/80 backdrop-blur-md border-b border-pink-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 gap-2">
          <div className="flex items-center min-w-0">
            <span className="text-xl sm:text-2xl font-headline italic text-primary tracking-tight truncate">The Lucky Scoop</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-sm font-medium text-gray-950 hover:text-primary transition-colors">Home</a>
            <a href="#shop" className="text-sm font-medium text-gray-950 hover:text-primary transition-colors">Shop All</a>
            <a href="#categories" className="text-sm font-medium text-gray-950 hover:text-primary transition-colors">Categories</a>
            <a href="#testimonials" className="text-sm font-medium text-gray-950 hover:text-primary transition-colors">Reviews</a>
          </div>

          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-950 hover:text-primary transition-colors">
              <Search size={20} />
            </button>
            <button onClick={onOpenWishlist} className="p-2 text-gray-950 hover:text-primary transition-colors relative">
              <Heart size={20} />
            </button>
            <button onClick={onOpenCart} className="p-2 text-gray-950 hover:text-primary transition-colors relative">
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-primary text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-pink-50 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-pink-200"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <button 
            onClick={() => onAddToWishlist(product)}
            className={`p-2 rounded-full shadow-sm backdrop-blur-md transition-colors ${isWishlisted ? 'bg-primary text-white' : 'bg-white/80 text-gray-600 hover:text-primary'}`}
          >
            <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
          </button>
        </div>
        {product.isTrending && (
          <div className="absolute top-3 left-3 bg-pink-500 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
            Trending
          </div>
        )}
        {product.stock <= 3 && (
          <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm text-red-500 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
            Only {product.stock} left
          </div>
        )}
      </div>
      <div className="p-4">
        <p className="text-[10px] uppercase tracking-widest text-gray-800 mb-1">{product.category}</p>
        <h3 className="font-medium text-gray-950 mb-1 group-hover:text-primary transition-colors">{product.name}</h3>
        <div className="flex items-center gap-2 mb-4">
          <span className="text-lg font-bold text-gray-950">${product.price.toFixed(2)}</span>
          {product.discount && (
            <span className="text-sm text-gray-700 line-through">${(product.price * (1 + product.discount/100)).toFixed(2)}</span>
          )}
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button 
            onClick={() => onAddToCart(product)}
            className="bg-primary-container text-on-primary-container py-2.5 rounded-xl text-xs font-bold hover:bg-primary hover:text-white transition-all duration-300"
          >
            Add to Cart
          </button>
          <button 
            onClick={() => onBuyNow(product)}
            className="bg-gray-900 text-white py-2.5 rounded-xl text-xs font-bold hover:bg-gray-800 transition-all duration-300"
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
            <div className="p-6 border-b border-pink-200 flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-950 flex items-center gap-2">
                Your Cart <span className="text-sm font-normal text-gray-800">({items.length} items)</span>
              </h2>
              <button onClick={onClose} className="p-2 hover:bg-pink-100 rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-20 h-20 bg-pink-100 rounded-full flex items-center justify-center text-primary">
                    <ShoppingBag size={40} />
                  </div>
                  <h3 className="text-lg font-medium text-gray-950">Your cart is empty</h3>
                  <p className="text-sm text-gray-900">Looks like you haven't added anything yet!</p>
                  <button onClick={onClose} className="bg-primary text-white px-8 py-3 rounded-full font-bold text-sm">
                    Start Shopping
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-4 group">
                    <div className="w-24 h-24 rounded-2xl overflow-hidden bg-pink-100 shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <div className="flex justify-between items-start gap-2">
                          <h4 className="font-medium text-gray-950 text-sm line-clamp-2 flex-1">{item.name}</h4>
                          <button onClick={() => onRemove(item.id)} className="text-gray-800 hover:text-red-500 transition-colors shrink-0">
                            <Trash2 size={16} />
                          </button>
                        </div>
                        <p className="text-primary font-bold text-sm mt-1">${item.price.toFixed(2)}</p>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center border border-pink-200 rounded-lg overflow-hidden">
                          <button 
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            className="p-1.5 hover:bg-pink-100 text-gray-700 transition-colors"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-8 text-center text-xs font-bold">{item.quantity}</span>
                          <button 
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="p-1.5 hover:bg-pink-100 text-gray-700 transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <p className="text-sm font-bold text-gray-950">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 bg-pink-100/30 border-t border-pink-200 space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-gray-900">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-900">
                    <span>Shipping</span>
                    <span className="text-green-600 font-medium">FREE</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold text-gray-950 pt-2 border-t border-pink-300">
                    <span>Total</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                </div>
                <button 
                  onClick={onCheckout}
                  className="w-full bg-primary text-white py-4 rounded-2xl font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else {
      const orderId = `TLS-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
      onOrderComplete({
        id: orderId,
        items: cart,
        total: subtotal,
        customer: formData
      });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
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
            className="relative w-full max-w-2xl bg-background rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            <div className="p-6 border-b border-pink-200 flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-950">Checkout</h2>
              <button onClick={onClose} className="p-2 hover:bg-pink-100 rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8">
              <div className="flex justify-center mb-8">
                <div className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${step >= 1 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600'}`}>1</div>
                  <div className={`w-12 h-0.5 transition-colors ${step >= 2 ? 'bg-primary' : 'bg-gray-200'}`} />
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${step >= 2 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600'}`}>2</div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {step === 1 ? (
                  <div className="space-y-4">
                    <h3 className="text-lg font-bold text-gray-950 mb-4">Shipping Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-800 uppercase tracking-wider">Full Name</label>
                        <input 
                          required
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="w-full bg-pink-100/50 border-none rounded-xl p-3 focus:ring-2 focus:ring-primary/20 transition-all text-gray-950"
                          placeholder="Jane Doe"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-800 uppercase tracking-wider">Phone Number</label>
                        <input 
                          required
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full bg-pink-100/50 border-none rounded-xl p-3 focus:ring-2 focus:ring-primary/20 transition-all text-gray-950"
                          placeholder="+1 234 567 890"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-800 uppercase tracking-wider">Email Address</label>
                      <input 
                        required
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full bg-pink-100/50 border-none rounded-xl p-3 focus:ring-2 focus:ring-primary/20 transition-all text-gray-950"
                        placeholder="jane@example.com"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-800 uppercase tracking-wider">Shipping Address</label>
                      <textarea 
                        required
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        rows={3}
                        className="w-full bg-pink-100/50 border-none rounded-xl p-3 focus:ring-2 focus:ring-primary/20 transition-all resize-none text-gray-950"
                        placeholder="123 Lucky St, Scoop City, 12345"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <h3 className="text-lg font-bold text-gray-950 mb-4">Payment Method</h3>
                    <div className="p-4 border-2 border-primary bg-pink-200 rounded-2xl flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-background rounded-xl flex items-center justify-center text-primary shadow-sm">
                          <Truck size={24} />
                        </div>
                        <div>
                          <p className="font-bold text-gray-950">Cash on Delivery (COD)</p>
                          <p className="text-xs text-gray-900">Pay when your order arrives</p>
                        </div>
                      </div>
                      <CheckCircle2 className="text-primary" size={24} />
                    </div>
                    
                    <div className="bg-gray-200 p-6 rounded-2xl space-y-4">
                      <h4 className="font-bold text-gray-950 text-sm uppercase tracking-wider">Order Summary</h4>
                      <div className="space-y-2">
                        {cart.map(item => (
                          <div key={item.id} className="flex justify-between text-sm">
                            <span className="text-gray-900">{item.name} x {item.quantity}</span>
                            <span className="font-medium text-gray-950">${(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                      <div className="pt-4 border-t border-gray-300 flex justify-between items-center font-bold text-lg">
                        <span className="text-gray-950">Total Amount</span>
                        <span className="text-primary">${subtotal.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="pt-4 flex gap-4">
                  {step === 2 && (
                    <button 
                      type="button"
                      onClick={() => setStep(1)}
                      className="flex-1 bg-gray-200 text-gray-800 py-4 rounded-2xl font-bold hover:bg-gray-300 transition-all"
                    >
                      Back
                    </button>
                  )}
                  <button 
                    type="submit"
                    className="flex-[2] bg-primary text-white py-4 rounded-2xl font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                  >
                    {step === 1 ? 'Continue to Payment' : 'Complete Order'}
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
      className="max-w-2xl mx-auto py-20 px-4 text-center"
    >
      <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
        <CheckCircle2 size={48} />
      </div>
      <h1 className="text-4xl font-headline italic text-gray-950 mb-4">🎉 Order Successful!</h1>
      <p className="text-xl text-gray-900 mb-2">Thank you for shopping with us!</p>
      <p className="text-sm text-gray-800 mb-10 uppercase tracking-widest font-bold">Order ID: {order.id}</p>
      
      <div className="bg-pink-50 rounded-3xl p-8 shadow-sm border border-pink-200 text-left mb-10">
        <h3 className="font-bold text-gray-950 mb-6 border-b border-pink-200 pb-4">Order Summary</h3>
        <div className="space-y-4 mb-6">
          {order.items.map(item => (
            <div key={item.id} className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg overflow-hidden bg-pink-100">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="font-medium text-gray-950 text-sm">{item.name}</p>
                  <p className="text-xs text-gray-800">Qty: {item.quantity}</p>
                </div>
              </div>
              <p className="font-bold text-gray-950">${(item.price * item.quantity).toFixed(2)}</p>
            </div>
          ))}
        </div>
        <div className="flex justify-between items-center pt-4 border-t border-pink-200 font-bold text-xl">
          <span>Total Paid</span>
          <span className="text-primary">${order.total.toFixed(2)}</span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button 
          onClick={onContinue}
          className="bg-primary text-white px-10 py-4 rounded-full font-bold shadow-lg shadow-primary/20 hover:scale-[1.05] transition-all"
        >
          Continue Shopping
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

  // Load cart from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('lucky_scoop_cart');
    if (savedCart) setCart(JSON.parse(savedCart));
    
    const savedWishlist = localStorage.getItem('lucky_scoop_wishlist');
    if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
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
    return PRODUCTS.filter(p => {
      const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  if (lastOrder) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar 
          cartCount={0} 
          onOpenCart={() => setIsCartOpen(true)} 
          onOpenWishlist={() => {}} 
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
        onOpenWishlist={() => {}}
      />

      <main>
        {/* Hero Section */}
        <section className="relative min-h-[80vh] flex items-center bg-pink-100/30 py-20 lg:py-0">
          <div className="absolute inset-0 z-0 overflow-hidden">
            <div className="absolute top-20 left-10 w-64 h-64 bg-pink-300/40 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-beige-200/40 rounded-full blur-3xl animate-pulse delay-700" />
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl sm:text-6xl md:text-8xl font-headline italic text-gray-950 leading-[1.1] mb-6 tracking-tight">
                Cute Accessories <br />
                <span className="text-primary">That Make You Smile 💖</span>
              </h1>
              <p className="text-xl text-gray-900 mb-10 max-w-lg">
                Handpicked jewelry, aesthetic gift boxes, and whimsical accessories curated just for you.
              </p>
              <div className="flex flex-wrap gap-4">
                <a 
                  href="#shop"
                  className="bg-primary text-white px-10 py-4 rounded-full font-bold shadow-lg shadow-primary/20 hover:scale-[1.05] transition-all flex items-center gap-2"
                >
                  Shop Now <ArrowRight size={20} />
                </a>
                <a 
                  href="#categories"
                  className="bg-background text-gray-950 px-10 py-4 rounded-full font-bold shadow-sm border border-pink-300 hover:bg-pink-100 transition-all"
                >
                  Explore Collection
                </a>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="hidden lg:block relative"
            >
              <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=1200" 
                  alt="Hero" 
                  className="w-full h-[600px] object-cover"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 z-20 bg-background p-6 rounded-3xl shadow-xl -rotate-6">
                <div className="flex items-center gap-4 mb-2">
                  <div className="flex -space-x-2">
                    {[1,2,3].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-pink-200 overflow-hidden">
                        <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                      </div>
                    ))}
                  </div>
                  <p className="text-xs font-bold text-gray-950">500+ Happy Customers</p>
                </div>
                <div className="flex text-yellow-500">
                  {[1,2,3,4,5].map(i => <Star key={i} size={12} fill="currentColor" />)}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Trust Badges */}
        <section className="py-12 bg-background border-y border-pink-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col sm:flex-row items-center justify-center text-center sm:text-left gap-4 p-6 rounded-2xl bg-pink-200/50">
                <div className="w-12 h-12 bg-background rounded-xl flex items-center justify-center text-primary shadow-sm shrink-0">
                  <Truck size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-950">Fast Delivery</h4>
                  <p className="text-xs text-gray-900">Ships within 24-48 hours</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center text-center sm:text-left gap-4 p-6 rounded-2xl bg-pink-200/50">
                <div className="w-12 h-12 bg-background rounded-xl flex items-center justify-center text-primary shadow-sm shrink-0">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-950">Cash on Delivery</h4>
                  <p className="text-xs text-gray-900">Secure payment at doorstep</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center text-center sm:text-left gap-4 p-6 rounded-2xl bg-pink-200/50">
                <div className="w-12 h-12 bg-background rounded-xl flex items-center justify-center text-primary shadow-sm shrink-0">
                  <Star size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-950">Happy Customers</h4>
                  <p className="text-xs text-gray-900">4.9/5 Average Rating</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section id="categories" className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-headline italic text-gray-950 mb-4">Shop by Category</h2>
              <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {['Jewelry', 'Gift Boxes', 'Accessories'].map((cat, i) => (
                <motion.div 
                  key={cat}
                  whileHover={{ y: -10 }}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative h-80 rounded-[2.5rem] overflow-hidden cursor-pointer group ${activeCategory === cat ? 'ring-4 ring-primary ring-offset-4' : ''}`}
                >
                  <img 
                    src={cat === 'Jewelry' ? 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800' : cat === 'Gift Boxes' ? 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=800' : 'https://images.unsplash.com/photo-1631730359585-38a4935cbb4e?auto=format&fit=crop&q=80&w=800'} 
                    alt={cat}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-8 left-8">
                    <h3 className="text-2xl font-headline italic text-white mb-2">{cat}</h3>
                    <span className="text-xs font-bold text-white uppercase tracking-widest flex items-center gap-2">
                      Explore Collection <ChevronRight size={14} />
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Shop Section */}
        <section id="shop" className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div>
                <h2 className="text-4xl font-headline italic text-gray-950 mb-4">Our Featured Scoops</h2>
                <div className="w-20 h-1 bg-primary rounded-full" />
              </div>
              <div className="flex flex-wrap gap-2">
                {['All', 'Jewelry', 'Gift Boxes', 'Accessories'].map(cat => (
                  <button 
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${activeCategory === cat ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-pink-200 text-gray-950 hover:bg-pink-300'}`}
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
              <div className="text-center py-20">
                <p className="text-gray-600 italic">No products found in this category.</p>
              </div>
            )}
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="py-24 bg-pink-100/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-headline italic text-gray-950 mb-4">Happy Scoopers</h2>
              <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { name: 'Amelia R.', text: "The packaging alone made me cry happy tears. You can tell so much love goes into every scoop!", rating: 5 },
                { name: 'Leo M.', text: "Ordered a gift box for my bestie and she's obsessed. The jewelry quality is surprisingly premium for the price.", rating: 5 },
                { name: 'Sarah K.', text: "I've bought three different scoops now and each one feels like a personal treat. Best small biz find of the year!", rating: 5 }
              ].map((rev, i) => (
                <div key={i} className="bg-pink-50 p-8 rounded-[2rem] shadow-sm border border-pink-200">
                  <div className="flex text-yellow-500 mb-4">
                    {[1,2,3,4,5].map(star => <Star key={star} size={16} fill="currentColor" />)}
                  </div>
                  <p className="text-gray-900 italic mb-6 leading-relaxed">"{rev.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-pink-200 flex items-center justify-center font-bold text-primary">
                      {rev.name[0]}
                    </div>
                    <span className="font-bold text-gray-950">{rev.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Instagram Gallery */}
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-3xl font-headline italic text-gray-950">Follow the Sparkle</h2>
              <a href="#" className="text-primary font-bold text-sm flex items-center gap-2 hover:underline">
                @theluckyscoop <Instagram size={18} />
              </a>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[1,2,3,4].map(i => (
                <div key={i} className="aspect-square rounded-3xl overflow-hidden group relative">
                  <img 
                    src={`https://images.unsplash.com/photo-${1515562141207 + i}-7a88fb7ce338?auto=format&fit=crop&q=80&w=600`} 
                    alt="Instagram" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Heart className="text-white" fill="white" size={32} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <span className="text-3xl font-headline italic text-white tracking-tight mb-6 block">The Lucky Scoop</span>
              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                Bringing magic to your doorstep, one curated box at a time. Small business, big smiles 💖
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                  <Instagram size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                  <Facebook size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                  <Twitter size={18} />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6">Quick Links</h4>
              <ul className="space-y-4 text-gray-300 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#shop" className="hover:text-white transition-colors">Shop All</a></li>
                <li><a href="#categories" className="hover:text-white transition-colors">Categories</a></li>
                <li><a href="#testimonials" className="hover:text-white transition-colors">Reviews</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6">Support</h4>
              <ul className="space-y-4 text-gray-300 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Shipping Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Refund Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6">Newsletter</h4>
              <p className="text-gray-300 text-sm mb-4">Join our journey and get 10% off your first scoop!</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="bg-white/10 border-none rounded-xl px-4 py-3 text-sm flex-1 focus:ring-2 focus:ring-primary"
                />
                <button className="bg-primary text-white p-3 rounded-xl hover:bg-primary/90 transition-colors">
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
          </div>
          
          <div className="pt-10 border-t border-white/10 text-center">
            <p className="text-gray-500 text-xs uppercase tracking-[0.3em]">
              © 2024 THE LUCKY SCOOP. SMALL BUSINESS, BIG SMILES 💖
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/1234567890" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center justify-center"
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
    </div>
  );
}
