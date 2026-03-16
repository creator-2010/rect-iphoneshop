"use client"

import React, { createContext, useContext, useState, useEffect } from "react"
import type { Product } from "@/lib/data"

export interface CartItem {
  product: Product
  quantity: number
}

interface CartContextType {
  items: CartItem[]
  addToCart: (product: Product, qty?: number) => void
  removeFromCart: (productId: string) => void
  updateQuantity: (productId: string, qty: number) => void
  clearCart: () => void
  total: number
  itemCount: number
}

const CartContext = createContext<CartContextType | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  useEffect(() => {
    const stored = sessionStorage.getItem("technova_cart")
    if (stored) {
      try { setItems(JSON.parse(stored)) } catch {}
    }
  }, [])

  const persist = (next: CartItem[]) => {
    setItems(next)
    sessionStorage.setItem("technova_cart", JSON.stringify(next))
  }

  const addToCart = (product: Product, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id)
      const next = existing
        ? prev.map((i) => i.product.id === product.id ? { ...i, quantity: i.quantity + qty } : i)
        : [...prev, { product, quantity: qty }]
      sessionStorage.setItem("technova_cart", JSON.stringify(next))
      return next
    })
  }

  const removeFromCart = (productId: string) => {
    persist(items.filter((i) => i.product.id !== productId))
  }

  const updateQuantity = (productId: string, qty: number) => {
    if (qty <= 0) return removeFromCart(productId)
    persist(items.map((i) => i.product.id === productId ? { ...i, quantity: qty } : i))
  }

  const clearCart = () => persist([])

  const total = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0)
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0)

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, updateQuantity, clearCart, total, itemCount }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart must be used within CartProvider")
  return ctx
}
