"use client"
import { useState, useMemo } from "react"
import MenuItemCard from "./MenuItemCard"
import CategoryTabs from "./CategoryTabs"
import CartDrawer from "./CartDrawer"
import { MenuItem } from "@/types"

type Props = {
  restaurant: any
  menu: MenuItem[]
}

export default function MenuClient({ restaurant, menu }: Props) {
  const categories = Array.from(new Set(menu.map(m => m.category)))
  const [activeCategory, setActiveCategory] = useState(categories[0])
  const [cart, setCart] = useState<Record<string, { item: MenuItem; qty: number }>>({})

  const visibleItems = useMemo(
    () => menu.filter(m => m.category === activeCategory),
    [activeCategory, menu]
  )

  const addToCart = (item: MenuItem) => {
    setCart(prev => ({
      ...prev,
      [item.name]: { item, qty: (prev[item.name]?.qty ?? 0) + 1 }
    }))
  }

  const removeFromCart = (item: MenuItem) => {
    setCart(prev => {
      const nextQty = (prev[item.name]?.qty ?? 0) - 1
      if (nextQty <= 0) {
        const { [item.name]: _, ...rest } = prev
        return rest
      }
      return { ...prev, [item.name]: { item, qty: nextQty } }
    })
  }

  return (
    <div className="w-full max-w-sm rounded-[32px] border border-slate-100 bg-gradient-to-b from-white to-slate-50 p-5 shadow-xl">
      <div className="flex items-center gap-3">
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=200&q=80"
          alt={restaurant.name}
          className="h-12 w-12 rounded-2xl object-cover"
        />
        <div>
          <p className="text-lg font-semibold text-slate-900">{restaurant.name}</p>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Kitchen & Bar</p>
        </div>
      </div>

      <CategoryTabs categories={categories} active={activeCategory} onSelect={setActiveCategory} />

      <div className="mt-4 space-y-4">
        {visibleItems.map(item => (
          <MenuItemCard
            key={item.name}
            item={item}
            qty={cart[item.name]?.qty ?? 0}
            onAdd={addToCart}
            onRemove={removeFromCart}
          />
        ))}
      </div>

      <CartDrawer items={cart} onAdd={addToCart} onRemove={removeFromCart} />
    </div>
  )
}
