"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

interface User {
  id: string
  user_id: string
  role: string
  full_name: string | null
  email: string | null
  created_at: string
}

export function UserManagement({ users }: { users: User[] }) {
  const [isUpdating, setIsUpdating] = useState<string | null>(null)
  const router = useRouter()
  const supabase = createClient()

  const updateRole = async (userId: string, newRole: string) => {
    setIsUpdating(userId)

    const { error } = await supabase.from("user_roles").update({ role: newRole }).eq("user_id", userId)

    if (error) {
      console.error("[v0] Error updating role:", error)
    } else {
      router.refresh()
    }
    setIsUpdating(null)
  }

  const getRoleBadgeVariant = (role: string) => {
    if (role === "admin") return "default"
    if (role === "seller") return "secondary"
    return "outline"
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>All Users</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {users.map((user) => (
            <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex-1">
                <p className="font-medium">{user.full_name || "No name"}</p>
                <p className="text-sm text-muted-foreground">{user.email}</p>
                <p className="text-xs text-muted-foreground">
                  Joined: {new Date(user.created_at).toLocaleDateString()}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <Badge variant={getRoleBadgeVariant(user.role)}>{user.role}</Badge>
                <Select
                  value={user.role}
                  onValueChange={(newRole) => updateRole(user.user_id, newRole)}
                  disabled={isUpdating === user.user_id}
                >
                  <SelectTrigger className="w-[140px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="seller">Seller</SelectItem>
                    <SelectItem value="customer">Customer</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
