import { createContext, useContext, useEffect, useMemo, useState, ReactNode, useCallback } from 'react'
import { byId } from './data'

export type CartLine = { pid: string; size: string; color: string; qty: number }
export type User = { name: string; email: string; password: string }
export type Order = { id: string; date: string; lines: CartLine[]; subtotal: number; discount: number; shipping: number; total: number; ship: Record<string, string>; method: string; payment: string; status: string; email: string }

function useLS<T>(key: string, init: T): [T, (v: T | ((p: T) => T)) => void] {
  const [v, setV] = useState<T>(() => { try { const s = localStorage.getItem(key); return s ? (JSON.parse(s) as T) : init } catch { return init } })
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(v)) } catch { /* ignore */ } }, [key, v])
  return [v, setV]
}

type Ctx = {
  cart: CartLine[]; addToCart: (l: CartLine) => void; setQty: (i: number, q: number) => void; removeLine: (i: number) => void; clearCart: () => void
  wish: string[]; toggleWish: (id: string) => void
  users: User[]; user: User | null; signUp: (u: User) => string | null; signIn: (email: string, pw: string) => string | null; signOut: () => void
  orders: Order[]; placeOrder: (o: Order) => void
  promo: string; setPromo: (c: string) => void
  drawer: boolean; setDrawer: (b: boolean) => void
  toast: string; notify: (m: string) => void
  recent: string[]; seen: (id: string) => void
  subscribed: boolean; subscribe: (email: string) => void
}
const C = createContext<Ctx>(null as unknown as Ctx)
export const useStore = () => useContext(C)

export function Provider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useLS<CartLine[]>('lune.cart', [])
  const [wish, setWish] = useLS<string[]>('lune.wish', [])
  const [users, setUsers] = useLS<User[]>('lune.users', [])
  const [email, setEmail] = useLS<string>('lune.session', '')
  const [orders, setOrders] = useLS<Order[]>('lune.orders', [])
  const [promo, setPromo] = useLS<string>('lune.promo', '')
  const [recent, setRecent] = useLS<string[]>('lune.recent', [])
  const [subscribed, setSub] = useLS<boolean>('lune.sub', false)
  const [drawer, setDrawer] = useState(false)
  const [toast, setToast] = useState('')
  const notify = useCallback((m: string) => { setToast(m) }, [])
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(''), 2000); return () => clearTimeout(t) }, [toast])
  const user = users.find((u) => u.email === email) || null
  const v = useMemo<Ctx>(() => ({
    cart,
    addToCart: (l) => setCart((c) => { const i = c.findIndex((x) => x.pid === l.pid && x.size === l.size && x.color === l.color); if (i >= 0) { const n = [...c]; n[i] = { ...n[i], qty: Math.min(10, n[i].qty + l.qty) }; return n } return [...c, l] }),
    setQty: (i, q) => setCart((c) => c.map((x, k) => (k === i ? { ...x, qty: Math.max(1, Math.min(10, q)) } : x))),
    removeLine: (i) => setCart((c) => c.filter((_, k) => k !== i)),
    clearCart: () => setCart([]),
    wish, toggleWish: (id) => setWish((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id])),
    users, user,
    signUp: (u) => { if (users.some((x) => x.email === u.email)) return 'An account with this email already exists.'; setUsers((p) => [...p, u]); setEmail(u.email); return null },
    signIn: (e, pw) => { const u = users.find((x) => x.email === e); if (!u || u.password !== pw) return 'Email or password is incorrect.'; setEmail(e); return null },
    signOut: () => setEmail(''),
    orders, placeOrder: (o) => setOrders((p) => [o, ...p]),
    promo, setPromo, drawer, setDrawer, toast, notify,
    recent, seen: (id) => setRecent((r) => [id, ...r.filter((x) => x !== id)].slice(0, 8)),
    subscribed, subscribe: () => setSub(true),
  }), [cart, wish, users, user, orders, promo, drawer, toast, recent, subscribed, notify, setCart, setWish, setUsers, setEmail, setOrders, setPromo, setRecent, setSub])
  return <C.Provider value={v}>{children}</C.Provider>
}

export const PROMOS: Record<string, number> = { LUNE10: 0.1, WELCOME15: 0.15 }
export function totals(cart: CartLine[], promo: string, method: 'standard' | 'express' = 'standard') {
  const subtotal = cart.reduce((s, l) => s + (byId(l.pid)?.price || 0) * l.qty, 0)
  const rate = PROMOS[promo.toUpperCase()] || 0
  const discount = Math.round(subtotal * rate)
  const after = subtotal - discount
  const shipping = cart.length === 0 ? 0 : method === 'express' ? 120 : after >= 3000 ? 0 : 60
  return { subtotal, discount, shipping, total: after + shipping, count: cart.reduce((s, l) => s + l.qty, 0), rate }
}
