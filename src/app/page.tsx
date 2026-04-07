'use client'

import { useState } from 'react'
import { DESKS, CHAIRS, ACCESSORIES, ACC_CATEGORIES, DeskProduct, ChairProduct } from '@/lib/data'
import WorkspacePreview from '@/components/WorkspacePreview'
import SelectCard from '@/components/SelectCard'
import AccessoryChip from '@/components/AccessoryChip'
import CheckoutView from '@/components/CheckoutView'

type Tab = 'desk' | 'chair' | 'extras'

export default function Home() {
  const [view, setView] = useState<'build' | 'checkout'>('build')
  const [selectedDesk, setSelectedDesk] = useState<DeskProduct | null>(null)
  const [selectedChair, setSelectedChair] = useState<ChairProduct | null>(null)
  const [selectedAcc, setSelectedAcc] = useState<string[]>([])
  const [activeTab, setActiveTab] = useState<Tab>('desk')

  const toggleAcc = (id: string) => {
    setSelectedAcc(prev =>
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    )
  }

  const dailyTotal =
    (selectedDesk?.price || 0) +
    (selectedChair?.price || 0) +
    ACCESSORIES.filter(a => selectedAcc.includes(a.id)).reduce((s, a) => s + a.price, 0)

  const canCheckout = !!selectedDesk && !!selectedChair

  if (view === 'checkout') {
    return (
      <main className="min-h-screen bg-bali-dark">
        <CheckoutView
          desk={selectedDesk}
          chair={selectedChair}
          accessories={selectedAcc}
          onBack={() => setView('build')}
        />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-bali-dark flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-bali-dark/95 backdrop-blur-md border-b border-white/8 px-4 py-3 flex items-center justify-between">
        <div>
          <div className="text-gold text-xs font-bold uppercase tracking-widest">monis.rent</div>
          <h1 className="text-white font-display font-bold text-xl leading-tight">
            Build Your Workspace
          </h1>
        </div>
        <div className="text-right">
          {dailyTotal > 0 ? (
            <>
              <div className="text-white/35 text-xs">from</div>
              <div className="text-gold font-bold text-lg leading-tight">${dailyTotal}/day</div>
            </>
          ) : (
            <div className="text-white/20 text-xs">🏝️ Bali</div>
          )}
        </div>
      </header>

      {/* Preview */}
      <section className="bg-gradient-to-b from-bali-navy to-bali-dark px-4 pt-4 pb-2">
        <div
          className="relative rounded-2xl overflow-hidden border border-white/8"
          style={{
            height: 216,
            background: 'linear-gradient(135deg, #0D1B2A 0%, #0A1628 60%, #0D1117 100%)',
          }}
        >
          {/* Stars */}
          {[...Array(24)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                width: Math.random() > 0.7 ? '2px' : '1px',
                height: Math.random() > 0.7 ? '2px' : '1px',
                left: `${10 + Math.random() * 80}%`,
                top: `${5 + Math.random() * 55}%`,
                opacity: Math.random() * 0.4 + 0.05,
              }}
            />
          ))}

          <div className="absolute inset-0">
            <WorkspacePreview
              desk={selectedDesk}
              chair={selectedChair}
              accessories={selectedAcc}
            />
          </div>

          {/* Badges */}
          <div className="absolute bottom-3 left-3 flex gap-2">
            {selectedDesk && (
              <span className="bg-black/60 backdrop-blur text-white/70 text-xs px-2.5 py-1 rounded-full border border-white/10">
                {selectedDesk.emoji} {selectedDesk.name}
              </span>
            )}
            {selectedAcc.length > 0 && (
              <span className="bg-black/60 backdrop-blur text-white/60 text-xs px-2.5 py-1 rounded-full border border-white/10">
                +{selectedAcc.length} extras
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Tabs */}
      <div className="flex px-4 gap-2 pt-4 pb-2">
        {(
          [
            { key: 'desk' as Tab, label: 'Desk', done: !!selectedDesk },
            { key: 'chair' as Tab, label: 'Chair', done: !!selectedChair },
            { key: 'extras' as Tab, label: 'Extras', done: selectedAcc.length > 0 },
          ] as const
        ).map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
              activeTab === tab.key
                ? 'bg-gold text-black shadow-md shadow-gold/25'
                : tab.done
                ? 'bg-white/10 text-white/80'
                : 'bg-white/5 text-white/40 hover:bg-white/8'
            }`}
          >
            {tab.done && activeTab !== tab.key ? '✓ ' : ''}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="flex-1 px-4 pb-32 overflow-y-auto">
        {activeTab === 'desk' && (
          <div className="grid grid-cols-1 gap-3 mt-2 animate-fade-in">
            {DESKS.map(d => (
              <SelectCard
                key={d.id}
                item={d}
                selected={selectedDesk?.id === d.id}
                onSelect={(item) => {
                  setSelectedDesk(item as DeskProduct)
                  setActiveTab('chair')
                }}
              />
            ))}
          </div>
        )}

        {activeTab === 'chair' && (
          <div className="grid grid-cols-1 gap-3 mt-2 animate-fade-in">
            {CHAIRS.map(c => (
              <SelectCard
                key={c.id}
                item={c}
                selected={selectedChair?.id === c.id}
                onSelect={(item) => {
                  setSelectedChair(item as ChairProduct)
                  setActiveTab('extras')
                }}
              />
            ))}
          </div>
        )}

        {activeTab === 'extras' && (
          <div className="mt-2 animate-fade-in">
            {ACC_CATEGORIES.map(cat => {
              const items = ACCESSORIES.filter(a => a.category === cat)
              if (!items.length) return null
              return (
                <div key={cat} className="mb-5">
                  <div className="text-white/30 text-xs uppercase tracking-widest mb-2 font-semibold">
                    {cat}
                  </div>
                  <div className="flex flex-col gap-2">
                    {items.map(a => (
                      <AccessoryChip
                        key={a.id}
                        item={a}
                        selected={selectedAcc.includes(a.id)}
                        onToggle={toggleAcc}
                      />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-bali-dark via-bali-dark/95 to-transparent pointer-events-none">
        <div className="pointer-events-auto max-w-lg mx-auto">
          {!canCheckout && (
            <p className="text-center text-white/25 text-xs mb-2">
              {!selectedDesk && !selectedChair
                ? 'Pick a desk and chair to continue'
                : !selectedDesk
                ? 'Pick a desk to continue'
                : 'Pick a chair to continue'}
            </p>
          )}
          <button
            onClick={() => canCheckout && setView('checkout')}
            disabled={!canCheckout}
            className={`w-full py-4 rounded-2xl font-bold text-base transition-all duration-200 ${
              canCheckout
                ? 'bg-gold text-black hover:bg-gold-light active:scale-[0.98] shadow-xl shadow-gold/30'
                : 'bg-white/8 text-white/25 cursor-not-allowed'
            }`}
          >
            {canCheckout
              ? `Review Setup — $${dailyTotal}/day →`
              : 'Select desk & chair first'}
          </button>
        </div>
      </div>
    </main>
  )
}
