"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import TableCard from "./TableCard"

export default function TableManagement({ restaurantId }: { restaurantId: string }) {
  const supabase = createClient()
  const [tables, setTables] = useState<any[]>([])

  useEffect(() => {
    fetchTables()
  }, [])

  async function fetchTables() {
    const { data } = await supabase
      .from("tables")
      .select("*")
      .eq("restaurant_id", restaurantId)

    if (data) setTables(data)
  }

  return (
    <div className="grid grid-cols-4 gap-4">
      {tables.map((table) => (
        <TableCard key={table.id} table={table} />
      ))}
    </div>
  )
}
