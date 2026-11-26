import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { Product, egp } from '../data'
import { useStore } from '../store'

export default function ProductCard({ p }: { p: Product }) {
  const { wish, toggleWish, notify } = useStore()
  const on = wish.includes(p.id)
  return (
    <div className="group relative">
      <Link to={`/product/${p.slug}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-cream">
          <img src={p.img} alt={p.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
          {p.tags.includes('new') && <span className="absolute left-3 top-3 bg-ivory px-2.5 py-1 text-[10px] uppercase tracking-[0.16em]">New</span>}
          {p.tags.includes('sale') && <span className="absolute left-3 top-3 bg-wine px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-ivory">Sale</span>}
          {p.tags.includes('bestseller') && <span className="absolute left-3 top-3 bg-choc px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-ivory">Bestseller</span>}
        </div>
        <div className="mt-3 flex items-start justify-between gap-3">
          <div>
            <h3 className="font-serif text-xl leading-tight">{p.name}</h3>
            <div className="mt-1 flex gap-1.5">{p.colors.map((c) => <span key={c.name} title={c.name} className="h-3 w-3 rounded-full border border-choc/20" style={{ background: c.hex }} />)}</div>
          </div>
          <div className="text-right text-sm">
            {p.was && <div className="text-choc/50 line-through">{egp(p.was)}</div>}
            <div className={p.was ? 'text-wine' : ''}>{egp(p.price)}</div>
          </div>
        </div>
      </Link>
      <button
        aria-label={on ? `Remove ${p.name} from wishlist` : `Save ${p.name} to wishlist`} aria-pressed={on}
        onClick={() => { toggleWish(p.id); notify(on ? 'Removed from wishlist' : 'Saved to wishlist') }}
        className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-ivory/90 text-choc transition hover:bg-ivory"
      ><Heart size={17} className={on ? 'fill-wine text-wine' : ''} /></button>
    </div>
  )
}
