'use client'

import { createContext, useContext, useState } from "react"

const CartContext = createContext<any>(null)

export function CartProvider({ children }: any) {

  const [items, setItems] = useState<any[]>([])

  const addItem = (item: any) => {
    setItems([...items, item])
  }

  const removeItem = (id: number) => {
    setItems(items.filter(i => i.id !== id))
  }

  const total = items.reduce(
    (sum, item) => sum + item.price,
    0
  )

  return (
    <CartContext.Provider
      value={{ items, total, addItem, removeItem }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const context = useContext(CartContext)

  if (!context) {
    throw new Error("useCart must be used inside CartProvider")
  }

  return context
}