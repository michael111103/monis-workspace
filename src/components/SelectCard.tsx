'use client'

interface Item {
  id: string
  name: string
  price: number
  desc: string
  emoji: string
}

interface Props {
  item: Item
  selected: boolean
  onSelect: (item: Item) => void
}

export default function SelectCard({ item, selected, onSelect }: Props) {
  return (
    <button
      onClick={() => onSelect(item)}
      className={`relative p-4 rounded-2xl border-2 text-left transition-all duration-200 w-full group ${
        selected
          ? 'border-gold bg-gold/10 shadow-lg shadow-gold/20'
          : 'border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/8'
      }`}
    >
      {selected && (
        <span className="absolute top-3 right-3 w-6 h-6 rounded-full bg-gold flex items-center justify-center text-black text-xs font-bold shadow-md animate-pop">
          ✓
        </span>
      )}
      <div className="flex items-start gap-3">
        <span className="text-3xl leading-none mt-0.5">{item.emoji}</span>
        <div className="flex-1 min-w-0">
          <div className="text-white font-semibold text-sm leading-tight">{item.name}</div>
          <div className="text-white/45 text-xs mt-0.5 leading-snug">{item.desc}</div>
          <div className="text-gold text-xs font-bold mt-1.5">${item.price}/day</div>
        </div>
      </div>
    </button>
  )
}
