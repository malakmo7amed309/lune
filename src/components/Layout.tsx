import { useEffect, useRef, useState, FormEvent } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Heart, Menu, Minus, Plus, Search, ShoppingBag, User, X } from 'lucide-react'
import { useStore, totals } from '../store'
import { byId, CATEGORIES, egp, PRODUCTS } from '../data'

function Logo({ light }: { light?: boolean }) {
  return <Link to="/" aria-label="LUNÉ home" className={`font-serif text-[30px] tracking-[0.32em] ${light ? 'text-ivory' : 'text-choc'}`}>LUNÉ</Link>
}

function SearchOverlay({ onClose }: { onClose: () => void }) {
  const nav = useNavigate()
  const [q, setQ] = useState('')
  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => { ref.current?.focus(); const h = (e: KeyboardEvent) => e.key === 'Escape' && onClose(); window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h) }, [onClose])
  const hits = q.trim().length > 1 ? PRODUCTS.filter((p) => (p.name + ' ' + p.category + ' ' + p.material).toLowerCase().includes(q.trim().toLowerCase())).slice(0, 5) : []
  const go = (e: FormEvent) => { e.preventDefault(); if (q.trim()) { nav(`/search?q=${encodeURIComponent(q.trim())}`); onClose() } }
  return (
    <div className="fixed inset-0 z-50 bg-ivory/98 backdrop-blur" role="dialog" aria-modal="true" aria-label="Search">
      <div className="mx-auto max-w-3xl px-5 pt-24">
        <button onClick={onClose} aria-label="Close search" className="absolute right-5 top-5 p-2"><X /></button>
        <form onSubmit={go} className="flex items-center gap-3 border-b border-choc pb-3">
          <Search size={22} /><input ref={ref} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search coats, blazers, dresses…" className="w-full bg-transparent font-serif text-3xl outline-none placeholder:text-choc/40" aria-label="Search products" />
        </form>
        <div className="mt-6 space-y-3">
          {hits.map((p) => (
            <Link key={p.id} to={`/product/${p.slug}`} onClick={onClose} className="flex items-center gap-4 hover:bg-cream">
              <img src={p.img} alt="" className="h-20 w-16 object-cover" /><div className="flex-1"><div className="font-serif text-xl">{p.name}</div><div className="text-sm text-choc/60">{egp(p.price)}</div></div>
            </Link>))}
          {q.trim().length > 1 && hits.length === 0 && <p className="text-choc/60">No matches for "{q}".</p>}
          {q.trim().length > 1 && hits.length > 0 && <button onClick={go} className="text-sm underline underline-offset-4">See all results</button>}
          {q.trim().length <= 1 && <div className="flex flex-wrap gap-2 pt-2">{['trench', 'blazer', 'satin', 'knit', 'leather'].map((s) => <button key={s} onClick={() => setQ(s)} className="border border-sand px-4 py-1.5 text-sm hover:border-choc">{s}</button>)}</div>}
        </div>
      </div>
    </div>
  )
}

function CartDrawer() {
  const { drawer, setDrawer, cart, setQty, removeLine, promo } = useStore()
  const t = totals(cart, promo)
  useEffect(() => { document.body.style.overflow = drawer ? 'hidden' : ''; return () => { document.body.style.overflow = '' } }, [drawer])
  if (!drawer) return null
  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Shopping bag">
      <div className="absolute inset-0 bg-choc/40" onClick={() => setDrawer(false)} />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-ivory shadow-2xl">
        <div className="flex items-center justify-between border-b border-sand px-6 py-5"><h2 className="font-serif text-2xl">Your bag ({t.count})</h2><button onClick={() => setDrawer(false)} aria-label="Close bag"><X /></button></div>
        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
          {cart.length === 0 && <p className="py-10 text-center text-choc/60">Your bag is empty.<br /><Link to="/shop" onClick={() => setDrawer(false)} className="mt-4 inline-block underline underline-offset-4">Start shopping</Link></p>}
          {cart.map((l, i) => { const p = byId(l.pid); if (!p) return null; return (
            <div key={l.pid + l.size + l.color} className="flex gap-4">
              <img src={p.img} alt={p.name} className="h-28 w-[84px] object-cover" />
              <div className="flex-1 text-sm">
                <div className="flex justify-between gap-2"><Link to={`/product/${p.slug}`} onClick={() => setDrawer(false)} className="font-serif text-lg leading-tight">{p.name}</Link><button onClick={() => removeLine(i)} aria-label={`Remove ${p.name}`}><X size={16} /></button></div>
                <div className="text-choc/60">{l.color} · {l.size}</div>
                <div className="mt-2 flex items-center justify-between">
                  <div className="flex items-center border border-sand"><button aria-label="Decrease quantity" className="p-2" onClick={() => setQty(i, l.qty - 1)}><Minus size={14} /></button><span className="w-7 text-center">{l.qty}</span><button aria-label="Increase quantity" className="p-2" onClick={() => setQty(i, l.qty + 1)}><Plus size={14} /></button></div>
                  <div>{egp(p.price * l.qty)}</div>
                </div>
              </div>
            </div>) })}
        </div>
        {cart.length > 0 && <div className="border-t border-sand px-6 py-5">
          <div className="mb-1 flex justify-between text-sm"><span>Subtotal</span><span>{egp(t.subtotal)}</span></div>
          <p className="mb-4 text-xs text-choc/60">{t.subtotal >= 3000 ? 'You have free standard delivery.' : `Add ${egp(3000 - t.subtotal)} for free delivery.`}</p>
          <Link to="/cart" onClick={() => setDrawer(false)} className="btn btn-line mb-3 w-full">View bag</Link>
          <Link to="/checkout" onClick={() => setDrawer(false)} className="btn btn-dark w-full">Checkout</Link>
        </div>}
      </aside>
    </div>
  )
}

export default function Layout() {
  const { cart, wish, user, setDrawer, drawer, toast: rawToast, notify, subscribed, subscribe } = useStore()
  const onCheckout = useLocation().pathname === '/checkout'
  const toast = drawer || onCheckout ? '' : rawToast
  const [menu, setMenu] = useState(false)
  const [search, setSearch] = useState(false)
  const [email, setEmail] = useState('')
  const [emailErr, setEmailErr] = useState('')
  const loc = useLocation()
  const clearToast = () => notify('')
  useEffect(() => { setMenu(false); setDrawer(false); clearToast(); window.scrollTo(0, 0) }, [loc.pathname])
  const count = cart.reduce((s, l) => s + l.qty, 0)
  const sub = (e: FormEvent) => { e.preventDefault(); if (!/^\S+@\S+\.\S+$/.test(email)) { setEmailErr('Enter a valid email address.'); return } setEmailErr(''); subscribe(email); notify('Thank you. You are on the list.') }
  const nl = ({ isActive }: { isActive: boolean }) => `text-[12px] uppercase tracking-[0.18em] hover:text-wine ${isActive ? 'text-wine' : ''}`
  return (
    <div className="flex min-h-screen flex-col">
      <div className="bg-choc py-2 text-center text-[11px] uppercase tracking-[0.2em] text-ivory">Free delivery across Egypt over EGP 3,000 · Pay on delivery available</div>
      <header className="sticky top-0 z-40 border-b border-sand bg-ivory/95 backdrop-blur">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5">
          <button className="lg:hidden" aria-label="Open menu" onClick={() => setMenu(true)}><Menu /></button>
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            <NavLink to="/shop" end className={nl}>Shop all</NavLink>
            {CATEGORIES.slice(0, 3).map((c) => <NavLink key={c.slug} to={`/shop/${c.slug}`} className={nl}>{c.name}</NavLink>)}
            <NavLink to="/about" className={nl}>About</NavLink>
          </nav>
          <div className="absolute left-1/2 -translate-x-1/2"><Logo /></div>
          <div className="flex items-center gap-1 sm:gap-3">
            <button aria-label="Search" className="p-2" onClick={() => setSearch(true)}><Search size={20} /></button>
            <Link to="/account" aria-label={user ? 'Your account' : 'Sign in'} className="hidden p-2 sm:block"><User size={20} /></Link>
            <Link to="/wishlist" aria-label={`Wishlist (${wish.length})`} className="relative hidden p-2 sm:block"><Heart size={20} />{wish.length > 0 && <span className="absolute right-0 top-0 grid h-4 min-w-4 place-items-center rounded-full bg-wine px-1 text-[10px] text-ivory">{wish.length}</span>}</Link>
            <button aria-label={`Bag (${count})`} className="relative p-2" onClick={() => setDrawer(true)}><ShoppingBag size={20} />{count > 0 && <span className="absolute right-0 top-0 grid h-4 min-w-4 place-items-center rounded-full bg-wine px-1 text-[10px] text-ivory">{count}</span>}</button>
          </div>
        </div>
      </header>
      {menu && (
        <div className="fixed inset-0 z-50 bg-ivory" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="flex h-[72px] items-center justify-between border-b border-sand px-5"><Logo /><button aria-label="Close menu" onClick={() => setMenu(false)}><X /></button></div>
          <nav className="space-y-5 px-6 py-8 font-serif text-3xl" aria-label="Mobile">
            <Link to="/shop" className="block">Shop all</Link>
            {CATEGORIES.map((c) => <Link key={c.slug} to={`/shop/${c.slug}`} className="block">{c.name}</Link>)}
            <div className="space-y-3 border-t border-sand pt-6 font-sans text-sm uppercase tracking-[0.16em]">
              <Link to="/account" className="block">{user ? 'My account' : 'Sign in'}</Link><Link to="/wishlist" className="block">Wishlist ({wish.length})</Link><Link to="/about" className="block">About</Link><Link to="/contact" className="block">Contact</Link>
            </div>
          </nav>
        </div>)}
      {search && <SearchOverlay onClose={() => setSearch(false)} />}
      <CartDrawer />
      <main className="flex-1"><Outlet /></main>
      <footer className="mt-24 bg-choc text-ivory">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-xs text-sm text-ivory/70">Considered womenswear for every day. Designed in Cairo, delivered across Egypt.</p>
            {subscribed ? <p className="mt-6 text-sm text-rose">You are subscribed. Welcome code: WELCOME15</p> : (
              <form onSubmit={sub} className="mt-6" noValidate>
                <label htmlFor="nl" className="mb-2 block text-[11px] uppercase tracking-[0.16em] text-ivory/70">Join the list, get 15% off</label>
                <div className="flex"><input id="nl" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" className="w-full bg-ivory/10 px-4 py-3 text-sm outline-none placeholder:text-ivory/40 focus:bg-ivory/15" /><button className="bg-ivory px-5 text-[12px] uppercase tracking-[0.14em] text-choc hover:bg-rose">Join</button></div>
                {emailErr && <p className="mt-1 text-xs text-rose">{emailErr}</p>}
              </form>)}
          </div>
          <div><h4 className="mb-4 text-[11px] uppercase tracking-[0.2em] text-ivory/60">Shop</h4><ul className="space-y-2 text-sm">{CATEGORIES.map((c) => <li key={c.slug}><Link className="hover:text-rose" to={`/shop/${c.slug}`}>{c.name}</Link></li>)}</ul></div>
          <div><h4 className="mb-4 text-[11px] uppercase tracking-[0.2em] text-ivory/60">Help</h4><ul className="space-y-2 text-sm"><li><Link className="hover:text-rose" to="/shipping">Shipping & returns</Link></li><li><Link className="hover:text-rose" to="/size-guide">Size guide</Link></li><li><Link className="hover:text-rose" to="/faq">FAQ</Link></li><li><Link className="hover:text-rose" to="/contact">Contact</Link></li></ul></div>
          <div><h4 className="mb-4 text-[11px] uppercase tracking-[0.2em] text-ivory/60">LUNÉ</h4><ul className="space-y-2 text-sm"><li><Link className="hover:text-rose" to="/about">About</Link></li><li><Link className="hover:text-rose" to="/privacy">Privacy</Link></li><li><Link className="hover:text-rose" to="/terms">Terms</Link></li><li><Link className="hover:text-rose" to="/account">Account</Link></li></ul></div>
        </div>
        <div className="border-t border-ivory/10 py-5 text-center text-xs text-ivory/50">© 2026 LUNÉ. A portfolio project by Malak Mohamed. Demo store, no real orders. Photography via Unsplash.</div>
      </footer>
      <div aria-live="polite" className={`pointer-events-none fixed top-24 left-1/2 z-[60] -translate-x-1/2 bg-choc px-6 py-3 text-sm text-ivory shadow-xl transition-all ${toast ? 'translate-y-0 opacity-100' : '-translate-y-3 opacity-0'}`}>{toast}</div>
    </div>
  )
}
