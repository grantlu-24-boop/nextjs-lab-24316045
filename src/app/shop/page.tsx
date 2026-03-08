'use client'

import { useCart } from "@/lib/cart-context"

const products = [
  { id:1, name:"Laptop", price:1200 },
  { id:2, name:"Phone", price:800 },
  { id:3, name:"Headphones", price:150 },
]

export default function ShopPage() {

  const { addItem } = useCart()

  return (
    <div className="grid grid-cols-3 gap-6">

      {products.map(p => (
        <div key={p.id} className="border p-4">

          <h2 className="font-bold">{p.name}</h2>
          <p>${p.price}</p>

          <button
            onClick={() => addItem(p)}
            className="bg-green-500 text-white px-3 py-1 mt-2"
          >
            Add to Cart
          </button>

        </div>
      ))}

    </div>
  )
}