import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Check } from 'lucide-react'
import { byId, egp, GOVERNORATES } from '../data'
import { totals, useStore } from '../store'
import { Summary } from './Cart'

type F = { name: string; email: string; phone: string; gov: string; city: string; address: string; notes: string }
const luhn = (s: string) => { let sum = 0, alt = false; for (let i = s.length - 1; i >= 0; i--) { let n = +s[i]; if (alt) { n *= 2; if (n > 9) n -= 9 } sum += n; alt = !alt } return s.length >= 13 && sum % 10 === 0 }

export default function Checkout() {
  const { cart, promo, user, placeOrder, clearCart, setPromo, notify } = useStore()
  const nav = useNavigate()
  const [step, setStep] = useState(1)
  const [f, setF] = useState<F>({ name: user?.name || '', email: user?.email || '', phone: '', gov: '', city: '', address: '', notes: '' })
  const [method, setMethod] = useState<'standard' | 'express'>('standard')
  const [pay, setPay] = useState<'cod' | 'card'>('cod')
  const [card, setCard] = useState({ num: '', name: '', exp: '', cvc: '' })
  const [errs, setErrs] = useState<Record<string, string>>({})
  useEffect(() => { window.scrollTo(0, 0) }, [step])
  const set = (k: keyof F, v: string) => setF((p) => ({ ...p, [k]: v }))
  if (cart.length === 0) return <div className="mx-auto max-w-xl px-5 py-28 text-center"><h1 className="text-5xl">Nothing to check out.</h1><Link to="/shop" className="btn btn-dark mt-8">Shop the collection</Link></div>
  const v1 = () => {
    const e: Record<string, string> = {}
    if (f.name.trim().length < 3) e.name = 'Enter your full name.'
    if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Enter a valid email address.'
    if (!/^01[0125]\d{8}$/.test(f.phone.replace(/\s/g, ''))) e.phone = 'Enter an Egyptian mobile number, starting with 010, 011, 012 or 015.'
    if (!f.gov) e.gov = 'Choose a governorate.'
    if (f.city.trim().length < 2) e.city = 'Enter your city or area.'
    if (f.address.trim().length < 8) e.address = 'Enter your street, building and apartment.'
    setErrs(e); return Object.keys(e).length === 0
  }
  const v3 = () => {
    const e: Record<string, string> = {}
    if (pay === 'card') {
      if (!luhn(card.num.replace(/\s/g, ''))) e.num = 'Enter a valid card number.'
      if (card.name.trim().length < 3) e.cname = 'Enter the name on the card.'
      const m = /^(\d{2})\/(\d{2})$/.exec(card.exp); if (!m || +m[1] < 1 || +m[1] > 12 || +m[2] < 26) e.exp = 'Use MM/YY, not expired.'
      if (!/^\d{3,4}$/.test(card.cvc)) e.cvc = 'Enter the 3 or 4 digit code.'
    }
    setErrs(e); return Object.keys(e).length === 0
  }
  const place = () => {
    if (!v3()) return
    const t = totals(cart, promo, method)
    const id = 'LN-' + Date.now().toString(36).toUpperCase().slice(-6)
    placeOrder({ id, date: new Date().toISOString(), lines: cart, subtotal: t.subtotal, discount: t.discount, shipping: t.shipping, total: t.total, ship: { name: f.name, phone: f.phone, gov: f.gov, city: f.city, address: f.address }, method, payment: pay === 'cod' ? 'Cash on delivery' : 'Card ending ' + card.num.replace(/\s/g, '').slice(-4), status: 'Processing', email: f.email })
    clearCart(); setPromo(''); notify('Order placed'); nav(`/order/${id}`)
  }
  const Field = ({ k, label, type = 'text', ph = '', ac }: { k: keyof F; label: string; type?: string; ph?: string; ac?: string }) => (
    // called as a function (not a component) so inputs keep focus while typing

    <div><label htmlFor={k} className="label">{label}</label><input id={k} type={type} autoComplete={ac} className="field" value={f[k]} placeholder={ph} onChange={(e) => set(k, e.target.value)} aria-invalid={!!errs[k]} />{errs[k] && <p className="err" role="alert">{errs[k]}</p>}</div>)
  const steps = ['Details', 'Delivery', 'Payment']
  return (
    <div className="mx-auto max-w-7xl px-5 pt-10">
      <h1 className="text-5xl">Checkout</h1>
      <ol className="mt-6 flex gap-2 text-xs uppercase tracking-[0.14em]" aria-label="Checkout steps">{steps.map((s, i) => <li key={s} aria-current={step === i + 1} className={`flex items-center gap-2 border-b-2 pb-2 pr-4 ${step === i + 1 ? 'border-choc' : 'border-sand text-choc/50'}`}><span className={`grid h-5 w-5 place-items-center rounded-full text-[10px] ${step > i + 1 ? 'bg-wine text-ivory' : 'border border-current'}`}>{step > i + 1 ? <Check size={11} /> : i + 1}</span>{s}</li>)}</ol>
      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_380px]">
        <div>
          {step === 1 && <form noValidate onSubmit={(e) => { e.preventDefault(); if (v1()) setStep(2) }} className="grid gap-5 sm:grid-cols-2">
            <h2 className="font-serif text-3xl sm:col-span-2">Where should we deliver?</h2>
            {!user && <p className="text-sm sm:col-span-2">Have an account? <Link to="/account" className="underline">Sign in</Link> to fill this in faster.</p>}
            {Field({ k: 'name', label: 'Full name', ac: 'name' })}{Field({ k: 'email', label: 'Email', type: 'email', ac: 'email' })}
            {Field({ k: 'phone', label: 'Mobile number', type: 'tel', ph: '01XXXXXXXXX', ac: 'tel' })}
            <div><label htmlFor="gov" className="label">Governorate</label><select id="gov" className="field" value={f.gov} onChange={(e) => set('gov', e.target.value)} aria-invalid={!!errs.gov}><option value="">Select…</option>{GOVERNORATES.map((g) => <option key={g}>{g}</option>)}</select>{errs.gov && <p className="err" role="alert">{errs.gov}</p>}</div>
            {Field({ k: 'city', label: 'City / area' })}<div className="sm:col-span-2">{Field({ k: 'address', label: 'Street, building, apartment', ac: 'street-address' })}</div>
            <div className="sm:col-span-2"><label htmlFor="notes" className="label">Delivery notes (optional)</label><textarea id="notes" className="field" rows={2} value={f.notes} onChange={(e) => set('notes', e.target.value)} /></div>
            <div className="sm:col-span-2"><button className="btn btn-dark">Continue to delivery</button></div>
          </form>}
          {step === 2 && <div>
            <h2 className="mb-5 font-serif text-3xl">Delivery method</h2>
            {([['standard', 'Standard delivery', '2 to 5 working days', totals(cart, promo, 'standard').shipping], ['express', 'Express delivery', '1 to 2 working days (Cairo and Giza)', 120]] as const).map(([k, t, d, p]) => (
              <label key={k} className={`mb-3 flex cursor-pointer items-center gap-4 border p-5 ${method === k ? 'border-choc bg-white/50' : 'border-sand'}`}><input type="radio" name="m" checked={method === k} onChange={() => setMethod(k)} className="accent-wine" /><div className="flex-1"><div className="font-medium">{t}</div><div className="text-sm text-choc/60">{d}</div></div><div>{p === 0 ? 'Free' : egp(p)}</div></label>))}
            <p className="mt-3 text-sm text-choc/60">Delivering to {f.name}, {f.address}, {f.city}, {f.gov}.</p>
            <div className="mt-6 flex gap-3"><button className="btn btn-line" onClick={() => setStep(1)}>Back</button><button className="btn btn-dark" onClick={() => setStep(3)}>Continue to payment</button></div>
          </div>}
          {step === 3 && <div>
            <h2 className="mb-5 font-serif text-3xl">Payment</h2>
            {([['cod', 'Cash on delivery', 'Pay the courier when your order arrives.'], ['card', 'Credit or debit card', 'Demo only. No real charge is made.']] as const).map(([k, t, d]) => (
              <label key={k} className={`mb-3 flex cursor-pointer items-center gap-4 border p-5 ${pay === k ? 'border-choc bg-white/50' : 'border-sand'}`}><input type="radio" name="p" checked={pay === k} onChange={() => { setPay(k); setErrs({}) }} className="accent-wine" /><div><div className="font-medium">{t}</div><div className="text-sm text-choc/60">{d}</div></div></label>))}
            {pay === 'card' && <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2"><label htmlFor="cn" className="label">Card number</label><input id="cn" inputMode="numeric" autoComplete="cc-number" className="field" placeholder="4242 4242 4242 4242" value={card.num} onChange={(e) => setCard({ ...card, num: e.target.value.replace(/[^\d ]/g, '').slice(0, 23) })} />{errs.num && <p className="err" role="alert">{errs.num}</p>}</div>
              <div className="sm:col-span-2"><label htmlFor="cname" className="label">Name on card</label><input id="cname" className="field" value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} />{errs.cname && <p className="err" role="alert">{errs.cname}</p>}</div>
              <div><label htmlFor="exp" className="label">Expiry (MM/YY)</label><input id="exp" className="field" placeholder="08/29" value={card.exp} onChange={(e) => { let v = e.target.value.replace(/[^\d]/g, '').slice(0, 4); if (v.length > 2) v = v.slice(0, 2) + '/' + v.slice(2); setCard({ ...card, exp: v }) }} />{errs.exp && <p className="err" role="alert">{errs.exp}</p>}</div>
              <div><label htmlFor="cvc" className="label">CVC</label><input id="cvc" inputMode="numeric" className="field" value={card.cvc} onChange={(e) => setCard({ ...card, cvc: e.target.value.replace(/\D/g, '').slice(0, 4) })} />{errs.cvc && <p className="err" role="alert">{errs.cvc}</p>}</div>
            </div>}
            <div className="mt-6 flex gap-3"><button className="btn btn-line" onClick={() => setStep(2)}>Back</button><button className="btn btn-dark" onClick={place}>Place order</button></div>
          </div>}
        </div>
        <aside className="h-fit bg-cream p-7">
          <h2 className="mb-5 font-serif text-3xl">Your order</h2>
          <div className="mb-5 space-y-4">{cart.map((l) => { const p = byId(l.pid)!; return <div key={l.pid + l.size + l.color} className="flex gap-3 text-sm"><img src={p.img} alt="" className="h-20 w-[60px] object-cover" /><div className="flex-1"><div className="font-serif text-lg leading-tight">{p.name}</div><div className="text-choc/60">{l.color} · {l.size} · x{l.qty}</div></div><div>{egp(p.price * l.qty)}</div></div> })}</div>
          <Summary method={method} />
        </aside>
      </div>
    </div>
  )
}
