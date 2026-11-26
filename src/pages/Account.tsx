import { useState, FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { byId, egp } from '../data'
import { useStore } from '../store'

export default function Account() {
  const { user, signIn, signUp, signOut, orders, wish, notify } = useStore()
  const [mode, setMode] = useState<'in' | 'up'>('in')
  const [f, setF] = useState({ name: '', email: '', password: '' })
  const [err, setErr] = useState<Record<string, string>>({})
  const submit = (e: FormEvent) => {
    e.preventDefault(); const x: Record<string, string> = {}
    if (mode === 'up' && f.name.trim().length < 2) x.name = 'Enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(f.email)) x.email = 'Enter a valid email address.'
    if (f.password.length < 6) x.password = 'Use at least 6 characters.'
    if (Object.keys(x).length) { setErr(x); return }
    const r = mode === 'up' ? signUp({ name: f.name.trim(), email: f.email.trim().toLowerCase(), password: f.password }) : signIn(f.email.trim().toLowerCase(), f.password)
    if (r) setErr({ form: r }); else { setErr({}); notify(mode === 'up' ? 'Account created' : 'Welcome back') }
  }
  if (user) {
    const mine = orders.filter((o) => o.email.toLowerCase() === user.email || true)
    return (
      <div className="mx-auto max-w-4xl px-5 pt-10">
        <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-[12px] uppercase tracking-[0.3em] text-wine">My account</p><h1 className="mt-2 text-5xl">Hello, {user.name.split(' ')[0]}.</h1><p className="text-choc/60">{user.email}</p></div><button className="btn btn-line" onClick={() => { signOut(); setMode('in'); notify('Signed out') }}>Sign out</button></div>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">{[['Orders', mine.length], ['Saved pieces', wish.length], ['Member since', '2026']].map(([a, b]) => <div key={a as string} className="bg-cream p-6"><div className="label">{a}</div><div className="font-serif text-4xl">{b}</div></div>)}</div>
        <h2 className="mt-12 text-3xl">Order history</h2>
        {mine.length === 0 ? <p className="mt-4 text-choc/60">No orders yet. <Link to="/shop" className="underline">Start shopping</Link></p> :
          <div className="mt-5 divide-y divide-sand border-y border-sand">{mine.map((o) => <Link key={o.id} to={`/order/${o.id}`} className="flex flex-wrap items-center gap-4 py-5 hover:bg-cream"><div className="flex -space-x-3">{o.lines.slice(0, 3).map((l) => <img key={l.pid + l.size} src={byId(l.pid)!.img} alt="" className="h-14 w-11 border-2 border-ivory object-cover" />)}</div><div className="flex-1"><div className="font-medium">{o.id}</div><div className="text-sm text-choc/60">{new Date(o.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })} · {o.status}</div></div><div>{egp(o.total)}</div></Link>)}</div>}
      </div>)
  }
  return (
    <div className="mx-auto max-w-md px-5 pt-16">
      <h1 className="text-5xl">{mode === 'in' ? 'Sign in' : 'Create account'}</h1>
      <p className="mt-2 text-sm text-choc/60">Demo store: accounts are saved only in this browser.</p>
      <form onSubmit={submit} noValidate className="mt-8 space-y-5">
        {mode === 'up' && <div><label htmlFor="an" className="label">Name</label><input id="an" className="field" autoComplete="name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />{err.name && <p className="err" role="alert">{err.name}</p>}</div>}
        <div><label htmlFor="ae" className="label">Email</label><input id="ae" type="email" className="field" autoComplete="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />{err.email && <p className="err" role="alert">{err.email}</p>}</div>
        <div><label htmlFor="ap" className="label">Password</label><input id="ap" type="password" className="field" autoComplete={mode === 'in' ? 'current-password' : 'new-password'} value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} />{err.password && <p className="err" role="alert">{err.password}</p>}</div>
        {err.form && <p className="err" role="alert">{err.form}</p>}
        <button className="btn btn-dark w-full">{mode === 'in' ? 'Sign in' : 'Create account'}</button>
      </form>
      <p className="mt-6 text-center text-sm">{mode === 'in' ? 'New to LUNÉ?' : 'Already have an account?'} <button className="underline underline-offset-4" onClick={() => { setMode(mode === 'in' ? 'up' : 'in'); setErr({}) }}>{mode === 'in' ? 'Create an account' : 'Sign in'}</button></p>
    </div>)
}
