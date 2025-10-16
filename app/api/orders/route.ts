import { createClient } from "@/lib/supabase/server"
import { sendOrderNotificationToSellers } from "@/lib/email"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    const { userId, items, total, shippingAddress, paymentMethod, customerNotes } = await request.json()

    // Verify user is authenticated
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user || user.id !== userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { data: customerData } = await supabase
      .from("user_roles")
      .select("full_name, email")
      .eq("user_id", userId)
      .single()

    // Create order
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .insert({
        user_id: userId,
        total,
        shipping_address: shippingAddress,
        payment_method: paymentMethod || "stripe",
        customer_notes: customerNotes,
        status: "pending",
      })
      .select()
      .single()

    if (orderError) throw orderError

    // Create order items
    const orderItems = items.map((item: any) => ({
      order_id: order.id,
      product_id: item.id,
      quantity: item.quantity,
      price: item.price,
    }))

    const { error: itemsError } = await supabase.from("order_items").insert(orderItems)

    if (itemsError) throw itemsError

    await sendOrderNotificationToSellers({
      orderId: order.id,
      customerName: customerData?.full_name || "Customer",
      customerEmail: customerData?.email || user.email || "",
      items: items.map((item: any) => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price,
      })),
      total,
      shippingAddress,
      paymentMethod: paymentMethod || "stripe",
      customerNotes,
    })

    return NextResponse.json({ orderId: order.id })
  } catch (error) {
    console.error("[v0] Error creating order:", error)
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 })
  }
}

export async function GET() {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { data: roleData } = await supabase.from("user_roles").select("role").eq("user_id", user.id).single()

    let query = supabase.from("orders").select(`
      *,
      order_items (
        *,
        products (*)
      )
    `)

    if (!roleData || (roleData.role !== "admin" && roleData.role !== "seller")) {
      query = query.eq("user_id", user.id)
    }

    const { data: orders, error } = await query.order("created_at", { ascending: false })

    if (error) throw error

    return NextResponse.json({ orders })
  } catch (error) {
    console.error("[v0] Error fetching orders:", error)
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 })
  }
}
