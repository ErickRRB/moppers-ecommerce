import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import CheckoutForm from "@/components/checkout-form"

export default async function CheckoutPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>
        <CheckoutForm userId={user.id} />
      </div>
    </div>
  )
}
