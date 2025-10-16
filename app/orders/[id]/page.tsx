import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default async function OrderPage({ params }: { params: { id: string } }) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const { data: order, error } = await supabase
    .from("orders")
    .select(
      `
      *,
      order_items (
        *,
        products (*)
      )
    `,
    )
    .eq("id", params.id)
    .single()

  if (error || !order) {
    return <div>Pedido no encontrado</div>
  }

  const shippingAddress = order.shipping_address as any

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardHeader>
            <CardTitle>Pedido Confirmado</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-green-800 font-medium">¡Gracias por tu compra!</p>
              <p className="text-green-700 text-sm">Tu pedido ha sido recibido y está siendo procesado.</p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Número de Pedido</h3>
              <p className="text-muted-foreground">{order.id}</p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Estado</h3>
              <p className="capitalize">{order.status}</p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Dirección de Envío</h3>
              <p>{shippingAddress.fullName}</p>
              <p>{shippingAddress.address}</p>
              <p>
                {shippingAddress.city}, {shippingAddress.province} {shippingAddress.postalCode}
              </p>
              <p>{shippingAddress.phone}</p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Productos</h3>
              <div className="space-y-2">
                {order.order_items.map((item: any) => (
                  <div key={item.id} className="flex justify-between">
                    <span>
                      {item.products.name} x {item.quantity}
                    </span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t pt-4">
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>${order.total}</span>
              </div>
            </div>

            <Link href="/">
              <Button className="w-full">Volver a la tienda</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
