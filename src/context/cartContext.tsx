import React, { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

interface CartItem {
  id: string | number;
  name: string;
  price: string | number;
  img: string;
  quantity: number;
}

interface ToastState {
  open: boolean;
  message: string;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (Product: any) => void; 
  removeFromCart: (id: string | number) => void;
  clearCart: () => void;
  increase: (id: string | number) => void;
  decrease: (id: string | number) => void;
  toast: ToastState;
  setToast: React.Dispatch<React.SetStateAction<ToastState>>;
}

const CartContext = createContext<CartContextType | null>(null);

const CART_KEY = "cart_v1";

interface CartProviderProps {
  children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [toast, setToast] = useState<ToastState>({ open: false, message: "" });
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function showToast(message: string = "Tovar savatga qo‘shildi") {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ open: true, message });
    toastTimer.current = setTimeout(() => {
      setToast({ open: false, message: "" });
    }, 1800);
  }

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  function addToCart(product: Omit<CartItem, "quantity">) {
    setCart((prev) => {
      const exists = prev.find((p) => p.id === product.id);

      if (exists) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });

    showToast(`Tovar savatga qo‘shildi`);
  }

  function increase(id: string | number) {
    setCart((prev) =>
      prev.map((p) => (p.id === id ? { ...p, quantity: p.quantity + 1 } : p))
    );
  }

  function decrease(id: string | number) {
    setCart((prev) =>
      prev
        .map((p) => (p.id === id ? { ...p, quantity: p.quantity - 1 } : p))
        .filter((p) => p.quantity > 0)
    );
  }

  function removeFromCart(id: string | number) {
    setCart((prev) => prev.filter((p) => p.id !== id));
  }

  function clearCart() {
    setCart([]);
  }

  const value = useMemo(
    () => ({
      cart,
      addToCart,
      removeFromCart,
      clearCart,
      increase,
      decrease,
      toast,
      setToast,
    }),
    [cart, toast]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart CartProvider ichida bo‘lishi kerak");
  return ctx;
}