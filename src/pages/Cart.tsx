import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Minus, Plus, X } from 'lucide-react'
import { byId, egp } from '../data'
import { PROMOS, totals, useStore } from '../store'

export function Summary({ method = 'standard' as 'standard' | 'express' }) {
  const { cart, promo } = useStore()
  const t = totals(cart, promo, method)
  return (
    <div className="space-y-2 text-sm">
      <div className="flex justify-between"><span>Subtotal</span><span>{egp(t.subtotal)}</span></div>
      {t.discount > 0 && <div className="flex justify-between text-wine"><span>Promo ({promo.toUpperCase()})</span><span>-{egp(t.discount)}</span></div>}
      <div className="flex justify-between"><span>Delivery</span><span>{t.shipping === 0 ? 'Free' : egp(t.shipping)}</span></div>
      <div className="flex justify-between border-t border-sand pt-3 text-lg font-medium"><span>Total</span><span>{egp(t.total)}</span></div>
    </div>
  )
}

export default function Cart() {
  const { cart, setQty, removeLine, promo, setPromo, notify } = useStore()
  const [code, setCode] = useState('')
  const [msg, setMsg] = useState('')
  const apply = () => { const c = code.trim().toUpperCase(); if (PROMOS[c]) { setPromo(c); setMsg(''); notify(`Code ${c} applied`) } else setMsg('That code is not valid.') }
  if (cart.length === 0) return <div className="mx-auto max-w-xl px-5 py-28 text-center"><h1 className="text-5xl">Your bag is empty.</h1><p className="mt-3 text-choc/70">Add a few pieces and they will wait for you here.</p><Link to="/shop" className="btn btn-dark mt-8">Continue shopping</Link></div>
  return (
    <div className="mx-auto max-w-7xl px-5 pt-10">
      <h1 className="text-5xl">Your bag</h1>
      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_380px]">
        <div className="divide-y divide-sand border-y border-sand">
          {cart.map((l, i) => { const p = byId(l.pid)!; return (
            <div key={l.pid + l.size + l.color} className="flex gap-5 py-6">
              <Link to={`/product/${p.slug}`}><img src={p.img} alt={p.name} className="h-40 w-[120px] object-cover" /></Link>
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex justify-between gap-3"><div><Link to={`/product/${p.slug}`} className="font-serif text-2xl">{p.name}</Link><div className="text-sm text-choc/60">{l.color} · {l.size}</div></div><button onClick={() => { removeLine(i); notify('Removed from bag') }} aria-label={`Remove ${p.name}`}><X size={18} /></button></div>
                <div className="flex items-center justify-between"><div className="flex items-center border border-sand"><button aria-label="Decrease quantity" className="p-3" onClick={() => setQty(i, l.qty - 1)}><Minus size={14} /></button><span className="w-8 text-center">{l.qty}</span><button aria-label="Increase quantity" className="p-3" onClick={() => setQty(i, l.qty + 1)}><Plus size={14} /></button></div><span>{egp(p.price * l.qty)}</span></div>
              </div>
            </div>) })}
        </div>
        <aside className="h-fit bg-cream p-7">
          <h2 className="mb-5 font-serif text-3xl">Summary</h2>
          <div className="mb-5"><label htmlFor="promo" className="label">Promo code</label><div className="flex gap-2"><input id="promo" className="field" value={code} onChange={(e) => setCode(e.target.value)} placeholder={promo || 'LUNE10'} /><button className="btn btn-line px-5" onClick={apply}>Apply</button></div>{msg && <p className="err">{msg}</p>}{promo && <button className="mt-1 text-xs underline" onClick={() => { setPromo(''); setCode('') }}>Remove {promo}</button>}</div>
          <Summary />
          <Link to="/checkout" className="btn btn-dark mt-6 w-full">Checkout</Link>
          <Link to="/shop" className="mt-4 block text-center text-sm underline underline-offset-4">Continue shopping</Link>
        </aside>
      </div>
    </div>
  )
}
