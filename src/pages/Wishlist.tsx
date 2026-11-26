import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { byId } from '../data'
import { useStore } from '../store'
export default function Wishlist() {
  const { wish } = useStore(); const items = wish.map(byId).filter(Boolean)
  return (
    <div className="mx-auto max-w-7xl px-5 pt-10"><h1 className="text-5xl">Wishlist</h1>
      {items.length === 0 ? <div className="py-24 text-center"><p className="font-serif text-3xl">Nothing saved yet.</p><p className="mt-2 text-choc/60">Tap the heart on any piece to keep it here.</p><Link to="/shop" className="btn btn-dark mt-6">Browse the shop</Link></div> :
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">{items.map((p) => p && <ProductCard key={p.id} p={p} />)}</div>}
    </div>)
}
