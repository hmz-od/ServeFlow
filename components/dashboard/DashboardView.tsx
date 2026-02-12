"use client"

import { useState } from "react"
import Sidebar from "./Sidebar"
import DashboardOrders from "./DashboardOrders"
import DashboardStats from "./DashboardStats"
import TableManagement from "./TableManagement"

export default function DashboardView({ restaurantId }: { restaurantId: string }) {
  const [activeTab, setActiveTab] = useState("orders")

  return (
    <div className="flex h-screen">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="flex-1 p-6 bg-gray-50 overflow-y-auto">
        {activeTab === "orders" && (
          <DashboardOrders restaurantId={restaurantId} />
        )}
        {activeTab === "stats" && (
          <DashboardStats restaurantId={restaurantId} />
        )}
        {activeTab === "tables" && (
          <TableManagement restaurantId={restaurantId} />
        )}
      </div>
    </div>
  )
}
