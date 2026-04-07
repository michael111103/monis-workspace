export interface Product {
  id: string
  name: string
  price: number
  desc: string
  emoji: string
  color: string
}

export interface DeskProduct extends Product {
  svgPath: string
}

export const DESKS: DeskProduct[] = [
  {
    id: 'desk-minimal',
    name: 'Minimal Studio',
    price: 15,
    desc: 'Clean lines, perfect for deep focus',
    emoji: '🪵',
    color: '#C8A882',
    svgPath: `
      <rect x="80" y="148" width="240" height="14" rx="4" fill="#C8A882"/>
      <rect x="90" y="162" width="8" height="48" rx="2" fill="#A0845C"/>
      <rect x="302" y="162" width="8" height="48" rx="2" fill="#A0845C"/>
      <rect x="82" y="148" width="236" height="6" rx="3" fill="#D4B896"/>
    `,
  },
  {
    id: 'desk-executive',
    name: 'Executive L-Shape',
    price: 25,
    desc: 'Maximum space, dual monitor ready',
    emoji: '🏢',
    color: '#7C6354',
    svgPath: `
      <rect x="60" y="142" width="280" height="16" rx="4" fill="#7C6354"/>
      <rect x="60" y="142" width="80" height="68" rx="4" fill="#6B5447"/>
      <rect x="70" y="158" width="8" height="52" rx="2" fill="#5A4539"/>
      <rect x="322" y="158" width="8" height="52" rx="2" fill="#5A4539"/>
      <rect x="65" y="148" width="270" height="7" rx="2" fill="#9C7D6A"/>
    `,
  },
  {
    id: 'desk-standing',
    name: 'Standing Desk Pro',
    price: 30,
    desc: 'Height adjustable, health-first design',
    emoji: '⬆️',
    color: '#4A7C6F',
    svgPath: `
      <rect x="85" y="136" width="230" height="12" rx="3" fill="#4A7C6F"/>
      <rect x="95" y="148" width="6" height="62" rx="2" fill="#3A6059"/>
      <rect x="299" y="148" width="6" height="62" rx="2" fill="#3A6059"/>
      <rect x="87" y="136" width="226" height="5" rx="2" fill="#5E9E8F"/>
      <rect x="88" y="200" width="28" height="8" rx="2" fill="#3A6059"/>
      <rect x="284" y="200" width="28" height="8" rx="2" fill="#3A6059"/>
    `,
  },
  {
    id: 'desk-bamboo',
    name: 'Bamboo Zen Desk',
    price: 20,
    desc: 'Eco-friendly, Bali-inspired vibes',
    emoji: '🎋',
    color: '#8B9E5A',
    svgPath: `
      <rect x="75" y="145" width="250" height="13" rx="2" fill="#8B9E5A"/>
      <rect x="80" y="158" width="7" height="52" rx="1" fill="#6B7E3A"/>
      <rect x="313" y="158" width="7" height="52" rx="1" fill="#6B7E3A"/>
      <rect x="95" y="158" width="7" height="52" rx="1" fill="#7A8E48"/>
      <rect x="298" y="158" width="7" height="52" rx="1" fill="#7A8E48"/>
      <rect x="77" y="145" width="246" height="5" rx="2" fill="#A3B86E"/>
    `,
  },
]

export interface ChairProduct extends Product {}

export const CHAIRS: ChairProduct[] = [
  {
    id: 'chair-mesh',
    name: 'Mesh Ergonomic',
    price: 12,
    desc: 'Breathable mesh, all-day comfort',
    emoji: '🪑',
    color: '#3B4F6B',
  },
  {
    id: 'chair-executive',
    name: 'Executive Leather',
    price: 20,
    desc: 'Premium feel, full lumbar support',
    emoji: '👔',
    color: '#2C2C2C',
  },
  {
    id: 'chair-gaming',
    name: 'Gaming Chair',
    price: 18,
    desc: 'Racing style, full recline',
    emoji: '🎮',
    color: '#8B1A1A',
  },
  {
    id: 'chair-stool',
    name: 'Wobble Stool',
    price: 10,
    desc: 'Active sitting, core engagement',
    emoji: '🔵',
    color: '#4A90D9',
  },
]

export interface Accessory {
  id: string
  name: string
  price: number
  emoji: string
  category: string
  desc: string
}

export const ACCESSORIES: Accessory[] = [
  { id: 'monitor-extra', name: 'Extra Monitor', price: 10, emoji: '🖥️', category: 'Tech', desc: '24" Full HD display' },
  { id: 'monitor-ultra', name: 'Ultrawide Monitor', price: 18, emoji: '📺', category: 'Tech', desc: '34" curved ultrawide' },
  { id: 'lamp', name: 'LED Desk Lamp', price: 5, emoji: '💡', category: 'Lighting', desc: 'Adjustable warm/cool' },
  { id: 'plant', name: 'Tropical Plant', price: 4, emoji: '🌿', category: 'Vibe', desc: 'Bali-native greenery' },
  { id: 'keyboard', name: 'Mech Keyboard', price: 8, emoji: '⌨️', category: 'Tech', desc: 'Tactile switches, RGB' },
  { id: 'mousepad', name: 'XL Mouse Pad', price: 3, emoji: '🖱️', category: 'Tech', desc: 'Full-desk coverage' },
  { id: 'headphone-stand', name: 'Headphone Stand', price: 4, emoji: '🎧', category: 'Vibe', desc: 'Wooden, aesthetic' },
  { id: 'whiteboard', name: 'Mini Whiteboard', price: 6, emoji: '📋', category: 'Productivity', desc: 'A3 desktop board' },
  { id: 'coffee', name: 'Coffee Machine', price: 8, emoji: '☕', category: 'Lifestyle', desc: 'Espresso + Americano' },
  { id: 'bean-bag', name: 'Bean Bag', price: 10, emoji: '🛋️', category: 'Relax', desc: 'For your breaks' },
  { id: 'fan', name: 'Desk Fan', price: 5, emoji: '💨', category: 'Comfort', desc: 'Quiet, 3-speed' },
  { id: 'cable-mgmt', name: 'Cable Management', price: 3, emoji: '🔌', category: 'Tech', desc: 'Keep it clean' },
]

export const ACC_CATEGORIES = ['Tech', 'Lighting', 'Vibe', 'Productivity', 'Lifestyle', 'Relax', 'Comfort']
