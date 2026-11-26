import { useState, FormEvent } from 'react'
import { useParams } from 'react-router-dom'
import { useStore } from '../store'
import NotFound from './NotFound'

const P: Record<string, { title: string; intro: string; body: [string, string][] }> = {
  about: { title: 'About LUNÉ', intro: 'LUNÉ is a considered womenswear label, designed in Cairo.', body: [['Our idea', 'We make a small collection of coats, tailoring, dresses and knits in a quiet palette. Each piece is meant to be worn often and for years, not for a single season.'], ['Our palette', 'Ivory, taupe, chocolate brown and a touch of dusty rose and burgundy. It makes every piece easy to combine.'], ['This project', 'LUNÉ is a demo store built by Malak Mohamed as a frontend portfolio project. No real orders are taken and no payments are processed. Photography is from Unsplash photographers, used under the Unsplash License.']] },
  shipping: { title: 'Shipping & returns', intro: 'Delivery across all governorates in Egypt.', body: [['Delivery', 'Standard delivery takes 2 to 5 working days and costs EGP 60, or is free over EGP 3,000. Express delivery (1 to 2 working days in Cairo and Giza) costs EGP 120.'], ['Payment', 'Pay on delivery or by card.'], ['Returns', 'You can return unworn pieces with tags within 14 days of delivery. Contact us with your order number and we will arrange the pickup.']] },
  'size-guide': { title: 'Size guide', intro: 'Measurements are in centimetres.', body: [['How to measure', 'Measure over light clothing. Bust at the fullest point, waist at the narrowest point, hips at the widest point.']] },
  faq: { title: 'FAQ', intro: 'Quick answers to common questions.', body: [['Can I pay on delivery?', 'Yes. Cash on delivery is available across Egypt.'], ['How do I track my order?', 'Sign in and open My account. Your order history shows the status of each order.'], ['Can I change my order?', 'Contact us within 12 hours of ordering and we will update it if it has not shipped.'], ['Do you have a promo code?', 'Try LUNE10 for 10% off, or join the list for WELCOME15.']] },
  privacy: { title: 'Privacy', intro: 'This is a demo store.', body: [['What we store', 'Your cart, wishlist, account and orders are stored only in your own browser (localStorage). Nothing is sent to a server.']] },
  terms: { title: 'Terms', intro: 'Terms of use for this demo.', body: [['Demo store', 'LUNÉ is a portfolio project. Products cannot be bought and prices are illustrative.']] },
}
const SIZES = [['XS', '80-84', '62-66', '88-92'], ['S', '85-89', '67-71', '93-97'], ['M', '90-94', '72-76', '98-102'], ['L', '95-100', '77-82', '103-108'], ['XL', '101-106', '83-88', '109-114']]

export default function Info() {
  const { page } = useParams(); const key = page || 'contact'
  const d = P[key]
  if (key === 'contact') return <Contact />
  if (!d) return <NotFound />
  return (
    <div className="mx-auto max-w-3xl px-5 pt-14"><h1 className="text-5xl">{d.title}</h1><p className="mt-3 text-lg text-choc/70">{d.intro}</p>
      <div className="mt-10 space-y-8">{d.body.map(([h, t]) => <section key={h}><h2 className="text-2xl">{h}</h2><p className="mt-2 text-choc/75">{t}</p></section>)}</div>
      {key === 'size-guide' && <div className="mt-8 overflow-x-auto"><table className="w-full min-w-[420px] text-left text-sm"><thead><tr className="border-b border-choc">{['Size', 'Bust', 'Waist', 'Hips'].map((h) => <th key={h} className="py-3 font-medium">{h}</th>)}</tr></thead><tbody>{SIZES.map((r) => <tr key={r[0]} className="border-b border-sand">{r.map((c, i) => <td key={i} className="py-3">{c}</td>)}</tr>)}</tbody></table></div>}
    </div>)
}

function Contact() {
  const { notify } = useStore()
  const [f, setF] = useState({ name: '', email: '', msg: '' }); const [e, setE] = useState<Record<string, string>>({}); const [sent, setSent] = useState(false)
  const go = (ev: FormEvent) => { ev.preventDefault(); const x: Record<string, string> = {}; if (f.name.trim().length < 2) x.name = 'Enter your name.'; if (!/^\S+@\S+\.\S+$/.test(f.email)) x.email = 'Enter a valid email address.'; if (f.msg.trim().length < 10) x.msg = 'Write a few words so we can help.'; setE(x); if (!Object.keys(x).length) { setSent(true); notify('Message sent') } }
  return (
    <div className="mx-auto max-w-xl px-5 pt-14"><h1 className="text-5xl">Contact</h1><p className="mt-3 text-choc/70">Questions about sizing, an order or a delivery? Write to us.</p>
      {sent ? <p className="mt-10 bg-cream p-6">Thank you, {f.name}. We will reply to {f.email} within one working day.</p> :
        <form onSubmit={go} noValidate className="mt-8 space-y-5">
          <div><label htmlFor="cn" className="label">Name</label><input id="cn" className="field" value={f.name} onChange={(x) => setF({ ...f, name: x.target.value })} />{e.name && <p className="err" role="alert">{e.name}</p>}</div>
          <div><label htmlFor="ce" className="label">Email</label><input id="ce" type="email" className="field" value={f.email} onChange={(x) => setF({ ...f, email: x.target.value })} />{e.email && <p className="err" role="alert">{e.email}</p>}</div>
          <div><label htmlFor="cm" className="label">Message</label><textarea id="cm" rows={5} className="field" value={f.msg} onChange={(x) => setF({ ...f, msg: x.target.value })} />{e.msg && <p className="err" role="alert">{e.msg}</p>}</div>
          <button className="btn btn-dark">Send message</button></form>}
    </div>)
}
