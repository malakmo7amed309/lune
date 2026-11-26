import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Check, ChevronDown, Heart, Minus, Plus, Star } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { PRODUCTS, egp, CATEGORIES } from '../data'
import { useStore } from '../store'
import NotFound from './NotFound'

const VIEWS = [{ n: 'Full', cls: 'object-cover object-center' }, { n: 'Top', cls: 'scale-150 object-cover object-top' }, { n: 'Detail', cls: 'scale-[2] object-cover object-[50%_45%]' }]

export default function Product() {
  const { slug } = useParams()
  const p = PRODUCTS.find((x) => x.slug === slug)
  const { addToCart, wish, toggleWish, notify, setDrawer, seen } = useStore()
  const [color, setColor] = useState('')
  const [size, setSize] = useState('')
  const [qty, setQty] = useState(1)
  const [view, setView] = useState(0)
  const [err, setErr] = useState('')
  const [open, setOpen] = useState<string>('Details')
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null)
  useEffect(() => { if (p) { setColor(p.colors[0].name); setSize(p.sizes.length === 1 ? p.sizes[0] : ''); setQty(1); setView(0); setErr(''); seen(p.id); document.title = `${p.name} | LUNÉ` } return () => { document.title = 'LUNÉ | Considered womenswear' } }, [p?.id])
  if (!p) return <NotFound />
  const cat = CATEGORIES.find((c) => c.slug === p.category)!
  const rel = PRODUCTS.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4)
  const on = wish.includes(p.id)
  const add = () => {
    if (!size) { setErr('Please choose a size.'); return }
    addToCart({ pid: p.id, size, color, qty }); setDrawer(true)
  }
  const sections: [string, string | string[]][] = [['Details', p.details], ['Material & care', `${p.material}. Cool gentle wash or dry clean. Iron on low heat. Do not tumble dry.`], ['Delivery & returns', 'Delivery across Egypt in 2 to 5 working days. Free standard delivery over EGP 3,000. Returns accepted within 14 days for unworn pieces with tags.']]
  return (
    <div className="mx-auto max-w-7xl px-5 pt-8">
      <p className="text-xs uppercase tracking-[0.2em] text-choc/60"><Link to="/">Home</Link> / <Link to={`/shop/${cat.slug}`}>{cat.name}</Link> / {p.name}</p>
      <div className="mt-6 grid gap-10 lg:grid-cols-[1.15fr_1fr]">
        <div className="grid gap-3 md:grid-cols-[84px_1fr]">
          <div className="order-2 flex gap-3 md:order-1 md:flex-col">
            {VIEWS.map((v, i) => <button key={v.n} aria-label={`${v.n} view`} aria-pressed={view === i} onClick={() => setView(i)} className={`aspect-[3/4] w-20 overflow-hidden border md:w-full ${view === i ? 'border-choc' : 'border-transparent opacity-70 hover:opacity-100'}`}><img src={p.img} alt="" className={`h-full w-full ${v.cls}`} /></button>)}
          </div>
          <div className="relative order-1 aspect-[3/4] cursor-zoom-in overflow-hidden bg-cream md:order-2"
            onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 }) }} onMouseLeave={() => setZoom(null)}>
            <img src={p.img} alt={p.name} className={`h-full w-full transition-transform duration-300 ${VIEWS[view].cls}`} style={zoom ? { transform: 'scale(1.8)', transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined} />
          </div>
        </div>
        <div className="lg:pt-4">
          <h1 className="text-5xl leading-tight">{p.name}</h1>
          <div className="mt-3 flex items-center gap-3 text-sm"><span className="flex text-wine">{[1, 2, 3, 4, 5].map((i) => <Star key={i} size={14} className={i <= Math.round(p.rating) ? 'fill-wine' : ''} />)}</span><span className="text-choc/60">{p.rating.toFixed(1)} · {p.reviews} reviews</span></div>
          <div className="mt-4 flex items-baseline gap-3 text-2xl">{p.was && <span className="text-lg text-choc/50 line-through">{egp(p.was)}</span>}<span className={p.was ? 'text-wine' : ''}>{egp(p.price)}</span></div>
          <p className="mt-5 text-choc/75">{p.desc}</p>
          <div className="mt-7"><div className="label">Colour: <span className="normal-case tracking-normal text-choc">{color}</span></div>
            <div className="flex gap-3">{p.colors.map((c) => <button key={c.name} aria-label={c.name} aria-pressed={color === c.name} onClick={() => setColor(c.name)} className={`h-9 w-9 rounded-full border-2 ${color === c.name ? 'border-wine ring-2 ring-wine/30' : 'border-choc/15'}`} style={{ background: c.hex }} />)}</div></div>
          <div className="mt-6"><div className="flex items-center justify-between"><span className="label">Size</span><Link to="/size-guide" className="text-xs underline underline-offset-4">Size guide</Link></div>
            <div className="flex flex-wrap gap-2">{p.sizes.map((s) => <button key={s} aria-pressed={size === s} onClick={() => { setSize(s); setErr('') }} className={`h-11 min-w-12 border px-4 text-sm ${size === s ? 'border-choc bg-choc text-ivory' : 'border-sand hover:border-choc'}`}>{s}</button>)}</div>
            {err && <p role="alert" className="err">{err}</p>}</div>
          <div className="mt-7 flex gap-3">
            <div className="flex items-center border border-sand"><button aria-label="Decrease quantity" className="p-3.5" onClick={() => setQty(Math.max(1, qty - 1))}><Minus size={15} /></button><span className="w-8 text-center" aria-live="polite">{qty}</span><button aria-label="Increase quantity" className="p-3.5" onClick={() => setQty(Math.min(10, qty + 1))}><Plus size={15} /></button></div>
            <button onClick={add} className="btn btn-dark flex-1">Add to bag</button>
            <button aria-label={on ? 'Remove from wishlist' : 'Save to wishlist'} aria-pressed={on} onClick={() => { toggleWish(p.id); notify(on ? 'Removed from wishlist' : 'Saved to wishlist') }} className="grid w-14 place-items-center border border-sand hover:border-choc"><Heart className={on ? 'fill-wine text-wine' : ''} /></button>
          </div>
          <p className="mt-4 flex items-center gap-2 text-sm text-choc/70"><Check size={16} className="text-wine" /> In stock. Ships in 1 to 2 working days.</p>
          <div className="mt-8 border-t border-sand">
            {sections.map(([t, body]) => (
              <div key={t} className="border-b border-sand">
                <button className="flex w-full items-center justify-between py-4 text-left text-sm uppercase tracking-[0.14em]" aria-expanded={open === t} onClick={() => setOpen(open === t ? '' : t)}>{t}<ChevronDown size={18} className={`transition ${open === t ? 'rotate-180' : ''}`} /></button>
                {open === t && <div className="pb-5 text-sm text-choc/75">{Array.isArray(body) ? <ul className="list-disc space-y-1 pl-5">{body.map((b) => <li key={b}>{b}</li>)}</ul> : body}</div>}
              </div>))}
          </div>
        </div>
      </div>
      <section className="mt-24"><h2 className="mb-8 text-4xl">You may also like</h2><div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">{rel.map((x) => <ProductCard key={x.id} p={x} />)}</div></section>
    </div>
  )
}
