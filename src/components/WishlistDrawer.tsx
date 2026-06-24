import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { Product } from '../types';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistIds: string[];
  products: Product[];
  onRemoveFromWishlist: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlistIds,
  products,
  onRemoveFromWishlist,
  onAddToCart
}) => {
  // Get all favorited products
  const wishlistItems = products.filter(p => wishlistIds.includes(p.id));

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#4A4A4A]/40 backdrop-blur-sm z-[55]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-[55] flex flex-col border-l border-[#FFDCE8]"
          >
            <div className="p-6 border-b border-[#FFDCE8] flex justify-between items-center bg-[#FFF8FA]">
              <h2 className="text-xl font-bold text-[#4A4A4A] flex items-center gap-2">
                <Heart size={20} fill="#E88BA5" className="text-[#E88BA5]" /> Your Wishlist 
                <span className="text-sm font-normal text-[#4A4A4A]/70">({wishlistItems.length} items)</span>
              </h2>
              <button 
                onClick={onClose} 
                className="p-2 hover:bg-[#FFDCE8] rounded-full text-[#E88BA5] transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-white">
              {wishlistItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-20 h-20 bg-[#FFF8FA] border-2 border-dashed border-[#FFDCE8] rounded-full flex items-center justify-center text-[#E88BA5]">
                    <Heart size={32} />
                  </div>
                  <h3 className="text-lg font-medium text-[#4A4A4A]">Wishlist is empty</h3>
                  <p className="text-sm text-[#4A4A4A]/60">Save items you love here to easily find them later! 💕</p>
                  <button 
                    onClick={onClose} 
                    className="bg-[#E88BA5] text-white px-8 py-3 rounded-full font-bold text-sm shadow-md"
                  >
                    Explore Products
                  </button>
                </div>
              ) : (
                wishlistItems.map((item) => (
                  <div key={item.id} className="flex gap-4 group p-3 bg-[#FFF8FA] rounded-2xl border border-[#FFDCE8]/40 hover:border-[#FFDCE8] transition-all">
                    <div className="w-20 h-20 rounded-xl overflow-hidden bg-white shrink-0 border border-[#FFDCE8]/40">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-0.5 text-left">
                      <div>
                        <div className="flex justify-between items-start gap-2">
                          <h4 className="font-bold text-[#4A4A4A] text-sm line-clamp-1 flex-1">{item.name}</h4>
                          <button 
                            onClick={() => onRemoveFromWishlist(item)} 
                            className="text-[#E88BA5] hover:text-red-500 transition-colors shrink-0"
                            title="Remove item"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                        <p className="text-xs text-[#4A4A4A]/50 font-bold mt-0.5">{item.category}</p>
                        <p className="text-[#E88BA5] font-bold text-sm mt-1">
                          ${(item.salePrice || item.price).toFixed(2)}
                        </p>
                      </div>
                      
                      <button 
                        onClick={() => {
                          onAddToCart(item);
                          onRemoveFromWishlist(item); // Clean up wishlist item
                        }}
                        className="bg-[#E88BA5] hover:bg-[#F8BBD0] text-white text-[11px] font-bold py-2 rounded-xl mt-3 transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                      >
                        <ShoppingBag size={12} /> Add to Cart
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
