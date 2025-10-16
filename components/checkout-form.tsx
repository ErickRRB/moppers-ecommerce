"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { StripeCheckout } from "@/components/stripe-checkout"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface CheckoutFormProps {
  userId: string
}

export default function CheckoutForm({ userId }: CheckoutFormProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState<"stripe" | "transfer" | "cash">("stripe")
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    province: "",
    postalCode: "",
    notes: "",
  })

  // Get cart from localStorage
  const cart = typeof window !== "undefined" ? JSON.parse(localStorage.getItem("cart") || "[]") : []
  const total = cart.reduce((sum: number, item: any) => sum + item.price * item.quantity, 0)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          items: cart,
          total,
          shippingAddress: formData,
          paymentMethod,
        }),
      })

      if (response.ok) {
        const { orderId } = await response.json()
        localStorage.removeItem("cart")
        router.push(`/orders/${orderId}`)
      } else {
        alert("Error al procesar el pedido")
      }
    } catch (error) {
      console.error("Error:", error)
      alert("Error al procesar el pedido")
    } finally {
      setLoading(false)
    }
  }

  if (cart.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6">
          <p className="text-center text-muted-foreground">Tu carrito está vacío</p>
          <Button onClick={() => router.push("/")} className="w-full mt-4">
            Volver a la tienda
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Información de Envío</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="fullName">Nombre Completo</Label>
                <Input
                  id="fullName"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="phone">Teléfono</Label>
                <Input
                  id="phone"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="address">Dirección</Label>
                <Input
                  id="address"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="city">Ciudad</Label>
                  <Input
                    id="city"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="province">Provincia</Label>
                  <Input
                    id="province"
                    required
                    value={formData.province}
                    onChange={(e) => setFormData({ ...formData, province: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="postalCode">Código Postal</Label>
                <Input
                  id="postalCode"
                  required
                  value={formData.postalCode}
                  onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="notes">Notas (opcional)</Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                />
              </div>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Método de Pago</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs value={paymentMethod} onValueChange={(v) => setPaymentMethod(v as any)}>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="stripe">Tarjeta</TabsTrigger>
                <TabsTrigger value="transfer">Transferencia</TabsTrigger>
                <TabsTrigger value="cash">Efectivo</TabsTrigger>
              </TabsList>
              <TabsContent value="stripe" className="mt-4">
                <p className="text-sm text-muted-foreground">Paga de forma segura con tarjeta de crédito o débito</p>
              </TabsContent>
              <TabsContent value="transfer" className="mt-4">
                <p className="text-sm text-muted-foreground">
                  Recibirás los datos bancarios después de confirmar el pedido
                </p>
              </TabsContent>
              <TabsContent value="cash" className="mt-4">
                <p className="text-sm text-muted-foreground">Paga en efectivo al recibir tu pedido</p>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {paymentMethod !== "stripe" && (
          <Button onClick={handleSubmit} className="w-full" disabled={loading}>
            {loading ? "Procesando..." : `Confirmar Pedido - $${total.toFixed(2)}`}
          </Button>
        )}
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Resumen del Pedido</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {cart.map((item: any) => (
                <div key={item.id} className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-muted-foreground">Cantidad: {item.quantity}</p>
                  </div>
                  <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
              <div className="border-t pt-4">
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {paymentMethod === "stripe" && (
          <Card>
            <CardHeader>
              <CardTitle>Pago con Tarjeta</CardTitle>
            </CardHeader>
            <CardContent>
              <StripeCheckout cartItems={cart} />
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
