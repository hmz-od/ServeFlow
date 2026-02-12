"use client"

type Props = {
  categories: string[]
  active: string
  onSelect: (cat: string) => void
}

export default function CategoryTabs({ categories, active, onSelect }: Props) {
  return (
    <div className="mt-5 flex gap-2 overflow-x-auto pb-1">
      {categories.map(cat => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
            active === cat ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600 hover:text-slate-900"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}
