import { useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { CATEGORIES, PRODUCTS } from '../data'

const SORTS = [['featured', 'Featured'], ['new', 'Newest'], ['popular', 'Top rated'], ['low', 'Price: low to high'], ['high', 'Price: high to low']]
const ALL_COLORS = Array.from(new Map(PRODUCTS.flatMap((p) => p.colors).map((c) => [c.name, c])).values())
const SIZES = ['XS', 'S', 'M', 'L', 'XL']

export default function Shop({ search }: { search?: boolean }) {
  const { category } = useParams()
  const [sp, setSp] = useSearchParams()
  const cat = CATEGORIES.find((c) => c.slug === category)
  const q = (sp.get('q') || '').toLowerCase()
  const sort = sp.get('sort') || 'featured'
  const sizes = sp.getAll('size'), colors = sp.getAll('color')
  const max = Number(sp.get('max') || 7000)
  const sale = sp.get('sale') === '1'
  const [open, setOpen] = useState(false)
  const set = (k: string, v: string | null) => { const n = new URLSearchParams(sp); if (v === null) n.delete(k); else n.set(k, v); setSp(n, { replace: true }) }
  const toggle = (k: string, v: string) => { const n = new URLSearchParams(sp); const cur = n.getAll(k); n.delete(k); (cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v]).forEach((x) => n.append(k, x)); setSp(n, { replace: true }) }
  const list = useMemo(() => {
    let l = PRODUCTS.filter((p) => (!cat || p.category === cat.slug) && p.price <= max && (!sale || p.was) &&
      (!sizes.length || sizes.some((s) => p.sizes.includes(s))) && (!colors.length || colors.some((c) => p.colors.some((x) => x.name === c))) &&
      (!q || (p.name + ' ' + p.category + ' ' + p.material + ' ' + p.desc).toLowerCase().includes(q)))
    if (sort === 'new') l = [...l].sort((a, b) => b.created - a.created)
    if (sort === 'popular') l = [...l].sort((a, b) => b.rating - a.rating)
    if (sort === 'low') l = [...l].sort((a, b) => a.price - b.price)
    if (sort === 'high') l = [...l].sort((a, b) => b.price - a.price)
    return l
  }, [cat, q, sort, sizes.join(), colors.join(), max, sale])
  const active = sizes.length + colors.length + (max < 7000 ? 1 : 0) + (sale ? 1 : 0)
  const panel = (
    <div className="space-y-8 text-sm">
      <div><h3 className="label">Category</h3><ul className="space-y-1.5"><li><Link to="/shop" className={!cat ? 'font-semibold' : 'hover:underline'}>All</Link></li>{CATEGORIES.map((c) => <li key={c.slug}><Link to={`/shop/${c.slug}`} className={cat?.slug === c.slug ? 'font-semibold' : 'hover:underline'}>{c.name}</Link></li>)}</ul></div>
      <div><h3 className="label">Size</h3><div className="flex flex-wrap gap-2">{SIZES.map((s) => <button key={s} aria-pressed={sizes.includes(s)} onClick={() => toggle('size', s)} className={`h-10 min-w-10 border px-3 ${sizes.includes(s) ? 'border-choc bg-choc text-ivory' : 'border-sand hover:border-choc'}`}>{s}</button>)}</div></div>
      <div><h3 className="label">Colour</h3><div className="flex flex-wrap gap-2.5">{ALL_COLORS.map((c) => <button key={c.name} title={c.name} aria-label={c.name} aria-pressed={colors.includes(c.name)} onClick={() => toggle('color', c.name)} className={`h-8 w-8 rounded-full border-2 ${colors.includes(c.name) ? 'border-wine ring-2 ring-wine/30' : 'border-choc/15'}`} style={{ background: c.hex }} />)}</div></div>
      <div><h3 className="label">Max price: EGP {max.toLocaleString('en-US')}</h3><input type="range" min={500} max={7000} step={100} value={max} onChange={(e) => set('max', e.target.value === '7000' ? null : e.target.value)} className="w-full accent-wine" aria-label="Maximum price" /></div>
      <label className="flex items-center gap-2"><input type="checkbox" checked={sale} onChange={(e) => set('sale', e.target.checked ? '1' : null)} className="accent-wine" /> On sale only</label>
      {active > 0 && <button onClick={() => setSp(q ? { q } : {}, { replace: true })} className="underline underline-offset-4">Clear filters ({active})</button>}
    </div>
  )
  return (
    <div className="mx-auto max-w-7xl px-5 pt-10">
      <p className="text-xs uppercase tracking-[0.2em] text-choc/60"><Link to="/">Home</Link> / <Link to="/shop">Shop</Link>{cat && <> / {cat.name}</>}</p>
      <h1 className="mt-3 text-5xl">{search ? `Results for "${sp.get('q')}"` : cat ? cat.name : 'All pieces'}</h1>
      <p className="mt-2 text-choc/70">{search ? `${list.length} ${list.length === 1 ? 'piece' : 'pieces'} found` : cat ? cat.blurb : 'Everything in the collection, in one place.'}</p>
      <div className="mt-8 flex items-center justify-between border-y border-sand py-3 text-sm">
        <button className="flex items-center gap-2 lg:hidden" onClick={() => setOpen(true)}><SlidersHorizontal size={16} /> Filters{active > 0 && ` (${active})`}</button>
        <span className="hidden lg:block">{list.length} pieces</span>
        <label className="flex items-center gap-2">Sort <select value={sort} onChange={(e) => set('sort', e.target.value === 'featured' ? null : e.target.value)} className="border border-sand bg-transparent px-3 py-2" aria-label="Sort products">{SORTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label>
      </div>
      <div className="mt-8 grid gap-10 lg:grid-cols-[220px_1fr]">
        <aside className="hidden lg:block">{panel}</aside>
        <div>
          {list.length === 0 ? <div className="py-20 text-center"><p className="font-serif text-3xl">Nothing matches.</p><p className="mt-2 text-choc/60">Try removing a filter.</p><button className="btn btn-dark mt-6" onClick={() => setSp(q ? { q } : {}, { replace: true })}>Clear filters</button></div> :
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>}
        </div>
      </div>
      {open && <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Filters"><div className="absolute inset-0 bg-choc/40" onClick={() => setOpen(false)} /><div className="absolute bottom-0 left-0 right-0 max-h-[85vh] overflow-y-auto bg-ivory p-6"><div className="mb-6 flex items-center justify-between"><h2 className="font-serif text-2xl">Filters</h2><button onClick={() => setOpen(false)} aria-label="Close filters"><X /></button></div>{panel}<button className="btn btn-dark mt-8 w-full" onClick={() => setOpen(false)}>Show {list.length} pieces</button></div></div>}
    </div>
  )
}
