"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";

interface CartItem {
  id: string;
  name: string;
  price: number;
  priceText: string;
  image: string;
  quantity: number;
  slug: string;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (item: Omit<CartItem, "quantity">) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  isCartOpen: boolean;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("botanical-cart");
    if (saved) {
      try {
        setItems(JSON.parse(saved));
      } catch {
        setItems([]);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("botanical-cart", JSON.stringify(items));
  }, [items]);

  const addToCart = (item: Omit<CartItem, "quantity">) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    openCart();
  };

  const removeFromCart = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantity } : i))
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const toggleCart = () => setIsCartOpen((prev) => !prev);
  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
        isCartOpen,
        toggleCart,
        openCart,
        closeCart,
      }}
    >
      {children}
      {isCartOpen && <CartDrawer />}
    </CartContext.Provider>
  );
}

function CartDrawer() {
  const { items, removeFromCart, updateQuantity, totalItems, totalPrice, closeCart } = useCart();

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-end">
      <div
        className="absolute inset-0 bg-black/50"
        onClick={closeCart}
        aria-hidden="true"
      />
      <aside className="relative w-full max-w-md bg-surface h-full flex flex-col shadow-2xl animate-slide-in">
        <div className="p-6 border-b border-outline-variant/30 flex items-center justify-between">
          <h2 className="text-headline-sm font-heading text-primary">Cart ({totalItems})</h2>
          <button onClick={closeCart} className="p-2 text-secondary hover:text-primary transition-colors" aria-label="Close cart">
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.length === 0 ? (
            <div className="text-center py-12 text-secondary">
              <span className="material-symbols-outlined text-4xl mb-4 block">shopping_bag</span>
              <p>Your cart is empty</p>
              <Link href="/plants" className="mt-4 inline-block text-primary hover:underline">
                Continue Shopping
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4 p-4 bg-surface-container rounded-xl border border-outline-variant/30">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={80}
                  height={80}
                  className="rounded-lg object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-body-md font-heading text-primary truncate">{item.name}</h3>
                  <p className="text-body-md text-primary font-medium">{item.priceText}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-8 border border-outline-variant/50 rounded-lg flex items-center justify-center hover:bg-surface-container transition-colors"
                    >
                      <span className="material-symbols-outlined text-sm">remove</span>
                    </button>
                    <span className="text-body-md font-medium w-8 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 border border-outline-variant/50 rounded-lg flex items-center justify-center hover:bg-surface-container transition-colors"
                    >
                      <span className="material-symbols-outlined text-sm">add</span>
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="p-2 text-secondary hover:text-error transition-colors"
                  aria-label="Remove item"
                >
                  <span className="material-symbols-outlined">delete</span>
                </button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-outline-variant/30 space-y-4">
            <div className="flex justify-between text-body-md">
              <span className="text-secondary">Subtotal</span>
              <span className="text-primary font-medium">{totalPrice} TK</span>
            </div>
            <div className="flex justify-between text-body-md">
              <span className="text-secondary">Shipping</span>
              <span className="text-primary font-medium">Calculated at checkout</span>
            </div>
            <div className="flex justify-between text-headline-sm font-heading">
              <span className="text-primary">Total</span>
              <span className="text-primary">{totalPrice} TK</span>
            </div>
            <Link
              href="/checkout"
              className="block w-full bg-primary text-on-primary font-body font-medium text-label-md py-4 rounded-lg text-center hover:opacity-90 transition-opacity"
              onClick={closeCart}
            >
              PROCEED TO CHECKOUT
            </Link>
            <button
              onClick={closeCart}
              className="w-full border border-primary text-primary font-body font-medium text-label-md py-3 rounded-lg hover:bg-primary hover:text-on-primary transition-colors"
            >
              CONTINUE SHOPPING
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}

export { useCart };