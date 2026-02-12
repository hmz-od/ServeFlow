"use client"
import { Plus, Minus } from 'lucide-react'
import { MenuItem } from '@/types'

type Props = {
  item: MenuItem
  qty?: number
  onAdd: (item: MenuItem) => void
  onRemove: (item: MenuItem) => void
}

export default function MenuItemCard({ item, qty = 0, onAdd, onRemove }: Props) {
  return (
    <div className="flex gap-3 rounded-3xl border border-slate-100 bg-white p-3 shadow-sm">
      {item.image_url && (
        <img src={item.image_url} alt={item.name} className="h-20 w-20 rounded-2xl object-cover" loading="lazy" />
      )}
      <div className="flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-semibold text-slate-900">{item.name}</p>
            <p className="text-sm text-slate-500">{item.description}</p>
          </div>
          <p className="font-semibold text-slate-900">${item.price}</p>
        </div>
        <div className="mt-3 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onAdd(item)}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white"
          >
            <Plus className="h-4 w-4" /> Add
          </button>
          {qty > 0 && (
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700">
              <button type="button" onClick={() => onRemove(item)}><Minus className="h-3 w-3" /></button>
              {qty}x
              <button type="button" onClick={() => onAdd(item)}><Plus className="h-3 w-3" /></button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
