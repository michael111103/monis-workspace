'use client'

import { useState } from 'react'
import { DeskProduct, ChairProduct, Accessory, ACCESSORIES } from '@/lib/data'

interface Props {
  desk: DeskProduct | null
  chair: ChairProduct | null
  accessories: string[]
  onBack: () => void
}

export default function CheckoutView({ desk, chair, accessories, onBack }: Props) {
  const [days, setDays] = useState(30)
  const [submitted, setSubmitted] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  const accItems: Accessory[] = ACCESSORIES.filter(a => accessories.includes(a.id))
  const dailyRate =
    (desk?.price || 0) +
    (chair?.price || 0) +
    accItems.reduce((s, a) => s + a.price, 0)
  const total = dailyRate * days

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
        <div className="text-8xl mb-6 animate-float">🎉</div>
        <h2 className="text-3xl font-display font-bold text-white mb-3">You're all set!</h2>
        <p className="text-white/50 mb-1">Your workspace in Bali is being prepared.</p>
        <p className="text-gold font-bold text-xl mt-1">
          ${total.toLocaleString()} for {days} days
        </p>
        <p className="text-white/30 text-sm mt-4">A confirmation will be sent to <span className="text-white/60">{email}</span></p>
        <button
          onClick={onBack}
          className="mt-10 px-6 py-3 rounded-full border border-white/15 text-white/50 hover:text-white hover:border-white/30 transition-all text-sm"
        >
          ← Build another workspace
        </button>
      </div>
    )
  }

  return (
    <div className="min-h-screen pb-10">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-bali-dark/90 backdrop-blur border-b border-white/8 px-5 py-4 flex items-center gap-3">
        <button
          onClick={onBack}
          className="w-8 h-8 flex items-center justify-center rounded-full border border-white/15 text-white/60 hover:text-white hover:border-white/30 transition-all text-sm"
        >
          ←
        </button>
        <div>
          <div className="text-white font-semibold text-sm">Review Your Setup</div>
          <div className="text-white/35 text-xs">${dailyRate}/day · {days} days selected</div>
        </div>
      </div>

      <div className="px-5 pt-6">
        {/* Items list */}
        <h3 className="text-white/40 text-xs uppercase tracking-widest font-semibold mb-3">Your Items</h3>
        <div className="bg-bali-card rounded-2xl overflow-hidden border border-white/8 mb-6">
          {desk && (
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-white/6">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{desk.emoji}</span>
                <div>
                  <div className="text-white text-sm font-medium">{desk.name}</div>
                  <div className="text-white/35 text-xs">Desk</div>
                </div>
              </div>
              <div className="text-white/60 text-sm">${desk.price}/day</div>
            </div>
          )}
          {chair && (
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-white/6">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{chair.emoji}</span>
                <div>
                  <div className="text-white text-sm font-medium">{chair.name}</div>
                  <div className="text-white/35 text-xs">Chair</div>
                </div>
              </div>
              <div className="text-white/60 text-sm">${chair.price}/day</div>
            </div>
          )}
          {accItems.map((a, i) => (
            <div
              key={a.id}
              className={`flex items-center justify-between px-4 py-3 ${i < accItems.length - 1 ? 'border-b border-white/5' : ''}`}
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">{a.emoji}</span>
                <div className="text-white/75 text-sm">{a.name}</div>
              </div>
              <div className="text-white/40 text-sm">${a.price}/day</div>
            </div>
          ))}
          {accItems.length === 0 && !desk && !chair && (
            <div className="px-4 py-8 text-center text-white/25 text-sm">No items selected</div>
          )}
        </div>

        {/* Duration slider */}
        <h3 className="text-white/40 text-xs uppercase tracking-widest font-semibold mb-3">Rental Duration</h3>
        <div className="bg-bali-card rounded-2xl border border-white/8 p-5 mb-6">
          <div className="flex justify-between items-baseline mb-4">
            <span className="text-white/60 text-sm">How long do you need it?</span>
            <span className="text-gold font-bold text-lg">{days} days</span>
          </div>
          <input
            type="range"
            min={7}
            max={365}
            step={1}
            value={days}
            onChange={e => setDays(Number(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-white/25 text-xs mt-2">
            <span>1 week</span>
            <span>3 months</span>
            <span>1 year</span>
          </div>
        </div>

        {/* Contact */}
        <h3 className="text-white/40 text-xs uppercase tracking-widest font-semibold mb-3">Your Details</h3>
        <div className="space-y-3 mb-6">
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={e => setName(e.target.value)}
            className="w-full bg-bali-card border border-white/8 rounded-xl px-4 py-3.5 text-white placeholder-white/25 text-sm focus:outline-none focus:border-gold/50 transition-colors"
          />
          <input
            type="email"
            placeholder="Your email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full bg-bali-card border border-white/8 rounded-xl px-4 py-3.5 text-white placeholder-white/25 text-sm focus:outline-none focus:border-gold/50 transition-colors"
          />
        </div>

        {/* Pricing summary */}
        <div className="bg-gold/10 border border-gold/25 rounded-2xl p-5 mb-6">
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-white/50 text-sm">
              <span>Daily rate</span>
              <span>${dailyRate}/day</span>
            </div>
            <div className="flex justify-between text-white/50 text-sm">
              <span>Duration</span>
              <span>{days} days</span>
            </div>
          </div>
          <div className="flex justify-between items-baseline border-t border-gold/20 pt-4">
            <span className="text-white font-semibold">Total</span>
            <span className="text-gold font-bold text-2xl">${total.toLocaleString()}</span>
          </div>
        </div>

        {/* CTA */}
        <button
          onClick={() => {
            if (name && email) setSubmitted(true)
          }}
          disabled={!name || !email}
          className={`w-full py-4 rounded-2xl font-bold text-lg transition-all duration-200 ${
            name && email
              ? 'bg-gold text-black hover:bg-gold-light active:scale-95 shadow-lg shadow-gold/30'
              : 'bg-white/10 text-white/25 cursor-not-allowed'
          }`}
        >
          🏝️ Rent My Bali Setup
        </button>
        <p className="text-center text-white/20 text-xs mt-3">
          Free delivery & setup included · Cancel anytime
        </p>
      </div>
    </div>
  )
}
