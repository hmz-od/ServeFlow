"use client"
import { ShoppingBag } from 'lucide-react'
import { MenuItem } from '@/types'

type Props = {
  items: Record<string, { item: MenuItem; qty: number }>
  onAdd: (item: MenuItem) => void
  onRemove: (item: MenuItem) => void
}

export default function CartDrawer({ items, onAdd, onRemove }: Props) {
  const itemCount = Object.values(items).reduce((sum, { qty }) => sum + qty, 0)
  const cartTotal = Object.values(items).reduce((sum, { item, qty }) => sum + item.price * qty, 0)

  return (
    <button
      type="button"
      className="fixed bottom-6 right-6 inline-flex items-center gap-3 rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-2xl shadow-emerald-600/40 lg:static lg:w-full lg:justify-center"
    >
      <ShoppingBag className="h-4 w-4" />
      {itemCount > 0 ? `${itemCount} items · $${cartTotal}` : 'View cart'}
    </button>
  )
}
