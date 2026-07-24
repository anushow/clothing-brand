"use client";

import { useCart } from "@/context/CartContext";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useEffect } from "react";

// Helper to generate cart key (must match CartContext)
function cartKey(item: { id: string; size?: string; color?: string }): string {
  return `${item.id}__${item.size || 'default'}__${item.color || 'default'}`;
}

export default function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, totalPrice, clearCart } = useCart();

  // Disable body scroll when cart is open
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isCartOpen]);

  const handleWhatsAppCheckout = () => {
    // Build the message with proper encoding
    let lines: string[] = [];
    lines.push("Hello wealth4life! I would like to place an order:\n");
    
    cart.forEach((item, index) => {
      let line = `${index + 1}. ${item.title}`;
      if (item.size) line += ` | Size: ${item.size}`;
      if (item.color) line += ` | Color: ${item.color}`;
      line += ` (x${item.quantity}) - $${(item.price * item.quantity).toFixed(2)}`;
      lines.push(line);
    });
    
    lines.push(`\n*Total: $${totalPrice.toFixed(2)}*\n`);
    lines.push("Please let me know the payment and delivery details. Thank you!");

    const message = encodeURIComponent(lines.join('\n'));
    const whatsappNumber = "2349056325274";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

    window.open(whatsappUrl, "_blank");
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/60 z-[95] backdrop-blur-sm"
          />

          {/* Cart Drawer Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[450px] bg-background text-foreground z-[100] shadow-2xl border-l border-gray-200 dark:border-gray-800 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 sm:p-8 border-b border-gray-100 dark:border-gray-800 bg-background">
              <h2 className="text-xl sm:text-2xl font-black tracking-tight uppercase flex items-center gap-3">
                <ShoppingBag className="w-6 h-6" />
                Your Cart
              </h2>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="p-2 bg-gray-100 dark:bg-gray-900 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-full transition-colors"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center opacity-50">
                  <ShoppingBag className="w-16 h-16 mb-4" />
                  <p className="text-lg font-medium">Your cart is empty.</p>
                  <p className="text-sm">Looks like you haven&apos;t added anything yet.</p>
                </div>
              ) : (
                <>
                  {cart.map((item) => {
                    const key = cartKey(item);
                    return (
                      <div key={key} className="flex gap-4">
                        <div className="relative w-24 h-32 flex-shrink-0 bg-gray-100 dark:bg-gray-900 rounded-md overflow-hidden">
                          <Image
                            src={item.imageUrl}
                            alt={item.title}
                            fill
                            className="object-cover"
                            sizes="96px"
                          />
                        </div>
                        <div className="flex flex-col flex-1 py-1">
                          <h3 className="font-semibold text-sm line-clamp-2">{item.title}</h3>
                          {/* Show size and color if selected */}
                          {(item.size || item.color) && (
                            <p className="text-xs text-gray-500 mt-0.5">
                              {item.size && `Size: ${item.size}`}
                              {item.size && item.color && ' · '}
                              {item.color && `Color: ${item.color}`}
                            </p>
                          )}
                          <p className="text-sm text-gray-500 mt-1">${item.price.toFixed(2)}</p>
                          
                          <div className="mt-auto flex items-center justify-between">
                            <div className="flex items-center border border-gray-300 dark:border-gray-700 rounded-full">
                              <button 
                                onClick={() => updateQuantity(key, item.quantity - 1)}
                                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-l-full"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                              <button 
                                onClick={() => updateQuantity(key, item.quantity + 1)}
                                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-r-full"
                                aria-label="Increase quantity"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <button 
                              onClick={() => removeFromCart(key)}
                              className="text-xs font-medium text-gray-500 hover:text-red-500 transition-colors"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  
                  {/* Clear Cart Button */}
                  <button
                    onClick={() => clearCart()}
                    className="mt-auto text-sm font-medium text-gray-500 hover:text-red-500 transition-colors"
                  >
                    Clear Cart
                  </button>
                </>
              )}
            </div>

            {/* Footer / Checkout */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-gray-200 dark:border-gray-800 bg-background">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-lg font-medium">Subtotal</span>
                  <span className="text-xl font-bold">${totalPrice.toFixed(2)}</span>
                </div>
                <button 
                  onClick={handleWhatsAppCheckout}
                  className="w-full py-4 bg-foreground text-background font-bold uppercase tracking-widest rounded-full hover:opacity-90 transition-opacity flex justify-center items-center gap-2 shadow-lg"
                >
                  Checkout via WhatsApp
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
