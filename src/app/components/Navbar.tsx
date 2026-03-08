'use client'

import Link from "next/link"
import { useCart } from "@/lib/cart-context"

export default function Navbar() {

  const { items, total } = useCart()

  return (
    <nav className="bg-black text-white p-4 flex justify-between">

      <h1 className="font-bold">Grant's Lab</h1>

      <div className="flex gap-4 items-center">
        <Link href="/">Home</Link>
        <Link href="/posts">Posts</Link>
        <Link href="/shop">Shop</Link>

        <div className="bg-green-600 px-3 py-1 rounded">
          Cart: {items.length} (${total})
        </div>
      </div>

    </nav>
  )
}