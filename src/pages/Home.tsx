import { Link } from 'react-router-dom'
import { ArrowRight, Truck, RotateCcw, ShieldCheck } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { CATEGORIES, PRODUCTS, byId } from '../data'
import { useStore } from '../store'

export default function Home() {
  const { recent } = useStore()
  const news = [...PRODUCTS].sort((a, b) => b.created - a.created).filter((p) => p.tags.includes('new')).slice(0, 4)
  const best = PRODUCTS.filter((p) => p.tags.includes('bestseller')).slice(0, 4)
  const rec = recent.map(byId).filter(Boolean).slice(0, 4)
  const hero = PRODUCTS.find((p) => p.id === 'p33')!
  return (
    <div>
      <section className="mx-auto grid max-w-7xl items-stretch gap-0 px-0 lg:grid-cols-2">
        <div className="flex flex-col justify-center px-6 py-16 lg:px-16">
          <p className="mb-5 text-[12px] uppercase tracking-[0.3em] text-wine">Autumn Winter 2026</p>
          <h1 className="text-5xl leading-[1.05] sm:text-7xl">Quiet clothes,<br />made to be worn.</h1>
          <p className="mt-6 max-w-md text-lg text-choc/70">Coats, tailoring and dresses in a palette of ivory, taupe and chocolate. Cut simply, finished well, delivered across Egypt.</p>
          <div className="mt-9 flex flex-wrap gap-4"><Link to="/shop" className="btn btn-dark">Shop the collection <ArrowRight size={16} /></Link><Link to="/shop/outerwear" className="btn btn-line">Outerwear</Link></div>
        </div>
        <div className="relative min-h-[460px] lg:min-h-[680px]"><img src={hero.img} alt={hero.name} className="absolute inset-0 h-full w-full object-cover object-top" fetchPriority="high" />
          <Link to={`/product/${hero.slug}`} className="absolute bottom-5 left-5 bg-ivory px-5 py-3 text-sm hover:bg-cream"><span className="font-serif text-lg">{hero.name}</span><br /><span className="text-choc/60">View piece</span></Link></div>
      </section>

      <section className="mx-auto mt-24 max-w-7xl px-5">
        <div className="mb-8 flex items-end justify-between"><h2 className="text-4xl">Shop by category</h2><Link to="/shop" className="text-sm underline underline-offset-4">All products</Link></div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((c) => { const p = PRODUCTS.find((x) => x.category === c.slug)!; return (
            <Link key={c.slug} to={`/shop/${c.slug}`} className="group">
              <div className="aspect-[3/4] overflow-hidden bg-cream"><img src={p.img} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /></div>
              <div className="mt-3 font-serif text-xl">{c.name}</div><div className="text-sm text-choc/60">{PRODUCTS.filter((x) => x.category === c.slug).length} pieces</div>
            </Link>) })}
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-7xl px-5">
        <div className="mb-8 flex items-end justify-between"><h2 className="text-4xl">New arrivals</h2><Link to="/shop?sort=new" className="text-sm underline underline-offset-4">View all new</Link></div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">{news.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      </section>

      <section className="mt-24 bg-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 lg:grid-cols-2">
          <img src={byId('p53')!.img} alt="Burgundy open-back dress" loading="lazy" className="aspect-[4/3] w-full object-cover object-center" />
          <div className="lg:px-10"><p className="mb-4 text-[12px] uppercase tracking-[0.3em] text-wine">The edit</p><h2 className="text-4xl sm:text-5xl">Evening, in burgundy.</h2>
            <p className="mt-5 max-w-md text-choc/70">Two dresses in deep wine satin and crepe, made for long dinners and slow walks home.</p>
            <Link to="/shop/dresses" className="btn btn-dark mt-8">Shop dresses <ArrowRight size={16} /></Link></div>
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-7xl px-5">
        <div className="mb-8 flex items-end justify-between"><h2 className="text-4xl">Bestsellers</h2><Link to="/shop?sort=popular" className="text-sm underline underline-offset-4">Shop bestsellers</Link></div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">{best.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      </section>

      {rec.length > 0 && <section className="mx-auto mt-24 max-w-7xl px-5"><h2 className="mb-8 text-4xl">Recently viewed</h2><div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">{rec.map((p) => p && <ProductCard key={p.id} p={p} />)}</div></section>}

      <section className="mx-auto mt-24 grid max-w-7xl gap-8 border-y border-sand px-5 py-10 md:grid-cols-3">
        {[[Truck, 'Delivery across Egypt', '2 to 5 working days. Free over EGP 3,000.'], [RotateCcw, '14-day returns', 'Unworn pieces with tags can be returned.'], [ShieldCheck, 'Pay on delivery', 'Or pay by card. Your choice at checkout.']].map(([Icon, t, d]) => { const I = Icon as typeof Truck; return (
          <div key={t as string} className="flex gap-4"><I className="mt-1 shrink-0 text-wine" /><div><h3 className="font-serif text-xl">{t as string}</h3><p className="text-sm text-choc/70">{d as string}</p></div></div>) })}
      </section>
    </div>
  )
}
