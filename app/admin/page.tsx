import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { AdminDashboard } from "@/components/admin-dashboard"

export const dynamic = "force-dynamic"

export default async function AdminPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect("/auth/login")
  }

  const { data: roleData } = await supabase.from("user_roles").select("role").eq("user_id", user.id).single()

  if (!roleData || roleData.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-50 to-slate-100">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Access Denied</h1>
          <p className="text-gray-600 mb-4">You need admin privileges to access this page.</p>
          <a href="/" className="text-blue-600 hover:underline">
            Return to Store
          </a>
        </div>
      </div>
    )
  }

  const { data: products } = await supabase.from("products").select("*").order("created_at", { ascending: false })

  const { data: orders } = await supabase
    .from("orders")
    .select(`
      *,
      order_items (
        *,
        products (*)
      )
    `)
    .order("created_at", { ascending: false })

  return <AdminDashboard products={products || []} orders={orders || []} userEmail={user.email || ""} />
}
