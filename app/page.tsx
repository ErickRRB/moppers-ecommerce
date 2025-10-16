import { createClient } from "@/lib/supabase/server"
import { StoreClient } from "@/components/store-client"

export const dynamic = "force-dynamic"

export default async function StorePage() {
  const supabase = await createClient()

  const { data: products, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching products:", error)
  }

  return <StoreClient products={products || []} />
}
