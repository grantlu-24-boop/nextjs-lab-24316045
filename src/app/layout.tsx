import "./globals.css"
import { ReactNode } from "react"
import Navbar from "./components/Navbar"
import { CartProvider } from "@/lib/cart-context"

export const metadata = {
  title: "Next.js Lab",
  description: "Component patterns demonstration"
}

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="en">
      <body>

        <CartProvider>
          <Navbar />
          
          <main className="p-8 min-h-screen">
            {children}
          </main>
        </CartProvider>

        <footer className="bg-gray-200 text-center p-4">
          © {new Date().getFullYear()} Grant Lab
        </footer>


      </body>
    </html>
  )
}