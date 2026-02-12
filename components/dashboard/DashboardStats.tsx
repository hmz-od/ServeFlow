"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import StatCard from "./StatCard"

export default function DashboardStats({ restaurantId }: { restaurantId: string }) {
  const supabase = createClient()
  const [stats, setStats] = useState({
    revenue: 0,
    orders: 0,
  })

  useEffect(() => {
    fetchStats()
  }, [])

  async function fetchStats() {
    const { data } = await supabase
      .from("orders")
      .select("*")
      .eq("restaurant_id", restaurantId)

    if (!data) return

    const revenue = data.reduce((acc: number, order: any) => acc + (order.total_price || 0), 0)

    setStats({
      revenue,
      orders: data.length,
    })
  }

  return (
    <div className="grid grid-cols-2 gap-4">
      <StatCard label="Chiffre d'affaires" value={`${stats.revenue} €`} />
      <StatCard label="Nombre de commandes" value={stats.orders} />
    </div>
  )
}
