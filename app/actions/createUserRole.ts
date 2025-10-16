"use server"

import { createServerClient } from "@/lib/supabase/server"

export async function createUserRole(userId: string, email: string, fullName: string) {
  try {
    const supabase = await createServerClient()

    // Check if this is the first user (should be admin)
    const { data: existingUsers, error: countError } = await supabase
      .from("user_roles")
      .select("id", { count: "exact" })
      .limit(1)

    if (countError) {
      console.error("[v0] Error checking existing users:", countError)
      return { success: false, error: "Failed to check existing users" }
    }

    const role = !existingUsers || existingUsers.length === 0 ? "admin" : "customer"

    const { error: roleError } = await supabase.from("user_roles").insert({
      user_id: userId,
      email: email,
      full_name: fullName,
      role: role,
    })

    if (roleError) {
      console.error("[v0] Error creating user role:", roleError)
      return { success: false, error: roleError.message }
    }

    return { success: true, role }
  } catch (error) {
    console.error("[v0] Unexpected error in createUserRole:", error)
    return { success: false, error: "An unexpected error occurred" }
  }
}
