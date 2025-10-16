"use client"

import { Bell, Home, Mail, Search, Settings, ShoppingBag, User2 } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useCallback, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { toast } from "@/components/ui/use-toast"
import { useRouter } from "next/navigation"

interface Product {
  id: string
  name: string
  description: string
  price: number
  image_url: string
  category: string | null
  stock: number
  featured: boolean
}

interface CartItem extends Product {
  quantity: number
  size: string
}

interface StoreClientProps {
  products: Product[]
}

export function StoreClient({ products }: StoreClientProps) {
  const router = useRouter()
  const [cartItems, setCartItems] = useState<CartItem[]>([])

  useEffect(() => {
    const savedCart = localStorage.getItem("cart")
    if (savedCart) {
      setCartItems(JSON.parse(savedCart))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems))
  }, [cartItems])

  const updateQuantity = useCallback((itemId: string, change: number) => {
    setCartItems(
      (prevItems) =>
        prevItems
          .map((item) => {
            if (item.id === itemId) {
              const newQuantity = Math.max(0, item.quantity + change)
              if (newQuantity === 0) {
                toast({
                  title: "Item removed",
                  description: `${item.name} has been removed from your cart.`,
                })
                return null
              }
              return { ...item, quantity: newQuantity }
            }
            return item
          })
          .filter(Boolean) as CartItem[],
    )
  }, [])

  const addToCart = useCallback((product: Product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((cartItem) => cartItem.id === product.id)
      if (existingItem) {
        toast({
          title: "Quantity updated",
          description: `${product.name} quantity increased.`,
        })
        return prevItems.map((cartItem) =>
          cartItem.id === product.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem,
        )
      }
      toast({
        title: "Item added to cart",
        description: `${product.name} has been added to your cart.`,
      })
      return [...prevItems, { ...product, quantity: 1, size: "M" }]
    })
  }, [])

  const calculateTotal = useCallback((items: CartItem[]) => {
    return items.reduce((total, item) => total + item.price * item.quantity, 0)
  }, [])

  const cartTotal = calculateTotal(cartItems)

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      toast({
        title: "Cart is empty",
        description: "Add some items to your cart before checking out.",
        variant: "destructive",
      })
      return
    }
    router.push("/checkout")
  }

  return (
    <div className="flex min-h-screen bg-[#fcfdfd]">
      {/* Sidebar */}
      <aside className="w-64 border-r px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#415444]">Moppers</h1>
          <p className="text-sm text-gray-500">Premium Backpacks</p>
        </div>
        <nav className="space-y-6">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-lg bg-[#e0e5ce] px-3 py-2 text-[#415444] transition-colors"
          >
            <Home className="h-5 w-5" />
            Store
          </Link>
          <Link
            href="/admin"
            className="flex items-center gap-3 px-3 py-2 text-gray-500 transition-colors hover:text-gray-900"
          >
            <Settings className="h-5 w-5" />
            Admin Dashboard
          </Link>
          <Link
            href="/orders"
            className="flex items-center gap-3 px-3 py-2 text-gray-500 transition-colors hover:text-gray-900"
          >
            <ShoppingBag className="h-5 w-5" />
            My Orders
          </Link>
          <Link
            href="#"
            className="flex items-center gap-3 px-3 py-2 text-gray-500 transition-colors hover:text-gray-900"
          >
            <Mail className="h-5 w-5" />
            Message
          </Link>
          <Link
            href="/auth/login"
            className="flex items-center gap-3 px-3 py-2 text-gray-500 transition-colors hover:text-gray-900"
          >
            <User2 className="h-5 w-5" />
            Account
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 px-8 py-8">
        <header className="mb-8 flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-2xl font-semibold">
              Welcome to Moppers! <span className="ml-1">🎒</span>
            </h2>
            <p className="text-gray-500">Discover Premium Backpacks</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input className="w-64 pl-10" placeholder="Search backpacks" />
            </div>
            <Button size="icon" variant="ghost">
              <Bell className="h-5 w-5" />
            </Button>
          </div>
        </header>

        <div className="mb-12 grid grid-cols-2 gap-6">
          <Card className="bg-[#e0e5ce] border-0 rounded-[24px]">
            <CardContent className="p-6">
              <p className="mb-2 text-sm font-medium uppercase text-[#338838]">BEST OFFERS</p>
              <h3 className="mb-4 text-2xl font-semibold">Backpack Collection</h3>
              <p className="mb-6 text-gray-600">Join and discover the best backpacks according to your lifestyle</p>
              <Button className="bg-[#415444] hover:bg-[#415444]/90">See More</Button>
            </CardContent>
          </Card>
          <Card className="bg-[#e7ddd1] border-0 rounded-[24px]">
            <CardContent className="flex items-center justify-between p-6">
              <div>
                <h3 className="mb-4 text-3xl font-semibold">Flash Sale ✨</h3>
                <p className="mb-6 text-5xl font-bold">75% OFF</p>
                <Button className="bg-[#415444] hover:bg-[#415444]/90">Buy Now!</Button>
              </div>
              <Image
                src="/professional-commuter-backpack.jpg"
                alt="District Commuter Backpack"
                width={200}
                height={200}
                className="object-contain"
              />
            </CardContent>
          </Card>
        </div>

        <div className="mb-8 flex items-center justify-between">
          <h3 className="text-2xl font-semibold">Our Collection</h3>
          <Link href="/admin">
            <Button variant="link">Manage Products</Button>
          </Link>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 mb-4">No products available yet.</p>
            <Link href="/admin">
              <Button className="bg-[#415444] hover:bg-[#415444]/90">Add Your First Product</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-6">
            {products.map((product) => (
              <Card
                key={product.id}
                className="group border-0 bg-[#e0e5ce] rounded-[24px] overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                <CardHeader className="p-0 relative">
                  <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity group-hover:opacity-100 z-10" />
                  <Button className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 opacity-0 transform scale-95 transition-all group-hover:opacity-100 group-hover:scale-100 bg-white text-black hover:bg-white/90">
                    Quick View
                  </Button>
                  <Image
                    src={product.image_url || "/placeholder.svg"}
                    alt={product.name}
                    width={400}
                    height={400}
                    className="h-[280px] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div>
                    <h4 className="text-lg font-semibold mb-1 line-clamp-1">{product.name}</h4>
                    <p className="text-sm text-gray-600 line-clamp-2">{product.description}</p>
                    {product.category && (
                      <span className="inline-block mt-2 text-xs bg-[#338838] text-white px-2 py-1 rounded-full">
                        {product.category}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-[#338838] text-xl font-semibold">$ {product.price.toFixed(2)}</p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="rounded-full hover:bg-[#415444] hover:text-white transition-colors bg-transparent"
                      onClick={() => addToCart(product)}
                      disabled={product.stock === 0}
                    >
                      {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>

      {/* Cart Sidebar */}
      <aside className="w-96 border-l px-8 py-8 flex flex-col">
        <div className="mb-8 flex items-center justify-between">
          <h3 className="text-2xl font-semibold">My Cart</h3>
          <div className="rounded-full w-8 h-8 bg-[#415444] text-white flex items-center justify-center text-sm font-semibold">
            {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
          </div>
        </div>

        {cartItems.length === 0 ? (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-gray-500">Your cart is empty</p>
          </div>
        ) : (
          <>
            <div className="space-y-8 flex-grow overflow-auto">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-6 bg-white rounded-3xl p-4 shadow-sm">
                  <Image
                    src={item.image_url || "/placeholder.svg"}
                    alt={item.name}
                    width={100}
                    height={100}
                    className="h-[100px] w-[100px] rounded-2xl bg-[#e0e5ce] object-cover"
                  />
                  <div className="flex-1">
                    <div className="mb-4 flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold text-lg line-clamp-1">{item.name}</h4>
                        <p className="text-sm text-[#338838] mt-1">SIZE {item.size}</p>
                        <p className="font-semibold mt-2">$ {item.price.toFixed(2)}</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => updateQuantity(item.id, -item.quantity)}
                      >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M12 13C12.5523 13 13 12.5523 13 12C13 11.4477 12.5523 11 12 11C11.4477 11 11 11.4477 11 12C11 12.5523 11.4477 13 12 13Z"
                            fill="currentColor"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M19 13C19.5523 13 20 12.5523 20 12C20 11.4477 19.5523 11 19 11C18.4477 11 18 11.4477 18 12C18 12.5523 18.4477 13 19 13Z"
                            fill="currentColor"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M5 13C5.55228 13 6 12.5523 6 12C6 11.4477 5.55228 11 5 11C4.44772 11 4 11.4477 4 12C4 12.5523 4.44772 13 5 13Z"
                            fill="currentColor"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </Button>
                    </div>
                    <div className="flex items-center justify-end">
                      <div className="flex items-center gap-4 bg-[#f7f7f7] rounded-full px-4 py-1">
                        <button
                          className="text-gray-500 hover:text-gray-700"
                          onClick={() => updateQuantity(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          -
                        </button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <button
                          className="text-gray-500 hover:text-gray-700"
                          onClick={() => updateQuantity(item.id, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex items-center justify-between text-base">
                <p className="text-gray-600">Sub Total</p>
                <p className="font-semibold">$ {cartTotal.toFixed(2)}</p>
              </div>
              <div className="flex items-center justify-between text-base">
                <p className="text-gray-600">Shipping</p>
                <p className="text-[#338838]">FREE</p>
              </div>
              <Separator />
              <div className="flex items-center justify-between text-lg font-semibold">
                <p>Total</p>
                <p>$ {cartTotal.toFixed(2)}</p>
              </div>
              <Button
                onClick={handleCheckout}
                className="w-full bg-[#415444] hover:bg-[#415444]/90 rounded-2xl h-14 text-lg font-semibold mt-4"
              >
                Checkout
              </Button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
