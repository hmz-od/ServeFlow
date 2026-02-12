"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import OrderCard from "./OrderCard"

export default function DashboardOrders({ restaurantId }: { restaurantId: string }) {
  const supabase = createClient()
  const [orders, setOrders] = useState<any[]>([])

  useEffect(() => {
    fetchOrders()

    const channel = supabase
      .channel("orders")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "orders" },
        () => fetchOrders()
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  async function fetchOrders() {
    const { data } = await supabase
      .from("orders")
      .select("*")
      .eq("restaurant_id", restaurantId)
      .order("created_at", { ascending: false })

    if (data) setOrders(data)
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <OrderCard key={order.id} order={order} />
      ))}
    </div>
  )
}
