import { Link } from 'react-router-dom'
export default function NotFound() {
  return <div className="mx-auto max-w-xl px-5 py-32 text-center"><p className="text-[12px] uppercase tracking-[0.3em] text-wine">404</p><h1 className="mt-3 text-5xl">This page has gone missing.</h1><p className="mt-4 text-choc/70">The link may be old, or the piece may no longer be in the collection.</p><Link to="/shop" className="btn btn-dark mt-8">Back to the shop</Link></div>
}
