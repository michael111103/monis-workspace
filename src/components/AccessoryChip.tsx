'use client'

import { Accessory } from '@/lib/data'

interface Props {
  item: Accessory
  selected: boolean
  onToggle: (id: string) => void
}

export default function AccessoryChip({ item, selected, onToggle }: Props) {
  return (
    <button
      onClick={() => onToggle(item.id)}
      title={item.desc}
      className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border transition-all duration-150 text-sm ${
        selected
          ? 'border-gold bg-gold/15 text-gold shadow-sm shadow-gold/20'
          : 'border-white/10 bg-white/5 text-white/55 hover:border-white/25 hover:text-white/80'
      }`}
    >
      <span className="text-base leading-none">{item.emoji}</span>
      <span className="font-medium text-xs">{item.name}</span>
      <span className={`text-xs ml-auto ${selected ? 'text-gold/80' : 'text-white/30'}`}>
        ${item.price}/d
      </span>
    </button>
  )
}
