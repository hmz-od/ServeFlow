"use client"
import MenuClient from "./MenuClient"
import { MenuItem } from "@/types"

const MOCK_RESTAURANT = {
  name: "The Green Bistro",
}

const MOCK_MENU: MenuItem[] = [
  {
    id: "1",
    restaurant_id: "r1",
    name: "Avocado Toast",
    description: "Sourdough, smashed avocado, chili flakes, poached egg",
    price: 12.50,
    category: "Breakfast",
    is_available: true,
    created_at: new Date().toISOString()
  },
  {
    id: "2",
    restaurant_id: "r1",
    name: "Quinoa Salad",
    description: "Mixed greens, quinoa, feta, lemon vinaigrette",
    price: 14.00,
    category: "Salads",
    is_available: true,
    created_at: new Date().toISOString()
  }
]

export function CustomerMenu() {
  return (
    <div className="scale-90 origin-center">
      <MenuClient restaurant={MOCK_RESTAURANT} menu={MOCK_MENU} />
    </div>
  )
}
