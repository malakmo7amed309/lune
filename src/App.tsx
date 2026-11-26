import { HashRouter, Route, Routes } from 'react-router-dom'
import { Provider } from './store'
import Layout from './components/Layout'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Product from './pages/Product'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Order from './pages/Order'
import Wishlist from './pages/Wishlist'
import Account from './pages/Account'
import Info from './pages/Info'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Provider><HashRouter><Routes><Route element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="shop" element={<Shop />} /><Route path="shop/:category" element={<Shop />} /><Route path="search" element={<Shop search />} />
      <Route path="product/:slug" element={<Product />} /><Route path="cart" element={<Cart />} /><Route path="checkout" element={<Checkout />} />
      <Route path="order/:id" element={<Order />} /><Route path="wishlist" element={<Wishlist />} /><Route path="account" element={<Account />} />
      <Route path="contact" element={<Info />} /><Route path=":page" element={<Info />} />
      <Route path="*" element={<NotFound />} />
    </Route></Routes></HashRouter></Provider>
  )
}
