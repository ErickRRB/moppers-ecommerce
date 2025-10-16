"use server"

import { stripe } from "@/lib/stripe"
import { createServerClient } from "@/lib/supabase/server"

export async function createCheckoutSession(
  cartItems: Array<{ id: string; name: string; price: number; quantity: number }>,
) {
  const supabase = await createServerClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    throw new Error("User must be logged in to checkout")
  }

  // Calculate total
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

  // Create Checkout Session
  const session = await stripe.checkout.sessions.create({
    ui_mode: "embedded",
    redirect_on_completion: "never",
    line_items: cartItems.map((item) => ({
      price_data: {
        currency: "ars",
        product_data: {
          name: item.name,
        },
        unit_amount: Math.round(item.price * 100), // Convert to cents
      },
      quantity: item.quantity,
    })),
    mode: "payment",
    customer_email: user.email,
  })

  return session.client_secret
}

export async function getPaymentStatus(clientSecret: string) {
  const session = await stripe.checkout.sessions.retrieve(clientSecret.split("_secret_")[0])

  return {
    status: session.status,
    payment_status: session.payment_status,
  }
}
