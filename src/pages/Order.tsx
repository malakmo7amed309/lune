import { Link, useParams } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import { byId, egp } from '../data'
import { useStore } from '../store'
import NotFound from './NotFound'

export default function Order() {
  const { id } = useParams(); const { orders } = useStore()
  const o = orders.find((x) => x.id === id)
  if (!o) return <NotFound />
  return (
    <div className="mx-auto max-w-2xl px-5 pt-16 text-center">
      <CheckCircle2 size={52} className="mx-auto text-wine" /><h1 className="mt-4 text-5xl">Thank you, {o.ship.name.split(' ')[0]}.</h1>
      <p className="mt-3 text-choc/70">Your order <b>{o.id}</b> is confirmed. This is a demo store, so no email is sent and no real order is placed.</p>
      <div className="mt-10 bg-cream p-7 text-left text-sm">
        {o.lines.map((l) => { const p = byId(l.pid)!; return <div key={l.pid + l.size + l.color} className="flex items-center gap-4 border-b border-sand py-3"><img src={p.img} alt="" className="h-16 w-12 object-cover" /><div className="flex-1"><div className="font-serif text-lg">{p.name}</div><div className="text-choc/60">{l.color} · {l.size} · x{l.qty}</div></div><div>{egp(p.price * l.qty)}</div></div> })}
        <div className="space-y-1 pt-4"><div className="flex justify-between"><span>Subtotal</span><span>{egp(o.subtotal)}</span></div>{o.discount > 0 && <div className="flex justify-between"><span>Discount</span><span>-{egp(o.discount)}</span></div>}<div className="flex justify-between"><span>Delivery ({o.method})</span><span>{o.shipping ? egp(o.shipping) : 'Free'}</span></div><div className="flex justify-between border-t border-sand pt-2 text-lg"><span>Total</span><span>{egp(o.total)}</span></div></div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2"><div><div className="label">Delivering to</div>{o.ship.name}<br />{o.ship.address}<br />{o.ship.city}, {o.ship.gov}<br />{o.ship.phone}</div><div><div className="label">Payment</div>{o.payment}</div></div>
      </div>
      <div className="mt-8 flex justify-center gap-3"><Link to="/account" className="btn btn-line">View my orders</Link><Link to="/shop" className="btn btn-dark">Keep shopping</Link></div>
    </div>
  )
}
