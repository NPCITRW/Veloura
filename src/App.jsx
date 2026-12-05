import { useEffect, useMemo, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowUpLeft, Check, Instagram, ShieldCheck, Truck, Headphones, Sparkles, SlidersHorizontal, X, Copy, MessageCircle } from 'lucide-react'
import Header from './components/Header.jsx'
import ProductCard from './components/ProductCard.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import ProductModal from './components/ProductModal.jsx'
import { categories, products } from './data/store.js'
import { WHATSAPP_NUMBER } from './data/store.js'
import { formatPrice } from './utils.js'

const initialCart = () => {
  try { return JSON.parse(localStorage.getItem('veloura-cart') || '[]') } catch { return [] }
}

export default function App() {
  const [cart, setCart] = useState(initialCart)
  const [cartOpen, setCartOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('featured')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [toast, setToast] = useState('')
  const [orderText, setOrderText] = useState('')

  useEffect(() => { localStorage.setItem('veloura-cart', JSON.stringify(cart)) }, [cart])

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)
  const filteredProducts = useMemo(() => {
    let list = products.filter(p => (category === 'all' || p.category === category) && (p.name.includes(search.trim()) || p.categoryLabel.includes(search.trim())))
    if (sort === 'price-low') list = [...list].sort((a,b) => a.price - b.price)
    if (sort === 'price-high') list = [...list].sort((a,b) => b.price - a.price)
    if (sort === 'newest') list = [...list].reverse()
    return list
  }, [category, search, sort])

  function notify(message) {
    setToast(message)
    window.clearTimeout(notify.timer)
    notify.timer = window.setTimeout(() => setToast(''), 2600)
  }

  function addToCart(product) {
    setCart(current => {
      const exists = current.find(item => item.id === product.id)
      return exists ? current.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item) : [...current, { ...product, qty: 1 }]
    })
    notify('به سبد خرید اضافه شد')
  }

  function changeQty(id, delta) {
    setCart(current => current.map(item => item.id === id ? { ...item, qty: item.qty + delta } : item).filter(item => item.qty > 0))
  }

  function buildOrder() {
    const lines = cart.map(item => `• ${item.name} × ${item.qty} — ${formatPrice(item.price * item.qty)} تومان`)
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
    return `سلام، برای ثبت سفارش از فروشگاه Veloura پیام می‌دهم:\n\n${lines.join('\n')}\n\nجمع کل: ${formatPrice(total)} تومان\n\nلطفاً برای موجودی و شرایط ارسال راهنمایی کنید.`
  }

  async function checkout() {
    const text = buildOrder()
    setOrderText(text)
    if (WHATSAPP_NUMBER.trim()) {
      window.open(`https://wa.me/${WHATSAPP_NUMBER.trim()}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
    } else {
      try {
        await navigator.clipboard.writeText(text)
        notify('متن سفارش کپی شد؛ شماره واتساپ هنوز تنظیم نشده است.')
      } catch {
        notify('شماره واتساپ هنوز تنظیم نشده؛ متن سفارش در پنجره نمایش داده شد.')
      }
    }
  }

  async function copyOrder() {
    try { await navigator.clipboard.writeText(orderText); notify('متن سفارش کپی شد') }
    catch { notify('کپی خودکار ممکن نشد؛ متن را دستی کپی کن') }
  }

  return (
    <div id="top" className="app-shell">
      <div className="announcement"><Sparkles size={14} /><span>انتخاب‌های خاص، برای سلیقه‌های خاص</span><span className="announcement-line" /> <span>VELOURA EDITION 01</span></div>
      <Header cartCount={cartCount} onCart={() => setCartOpen(true)} search={search} setSearch={setSearch} onHome={() => { setCategory('all'); setSearch('') }} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      <main>
        <section className="hero-section container">
          <div className="hero-copy">
            <span className="eyebrow"><span className="eyebrow-line" /> THE ART OF CHOICE</span>
            <h1>فراتر از<br /><em>یک انتخاب</em><span className="hero-period">.</span></h1>
            <p>جزئیاتی که تفاوت می‌سازند. مجموعه‌ای از انتخاب‌های مینیمال برای کسانی که به سادگیِ خاص اهمیت می‌دهند.</p>
            <div className="hero-actions">
              <a className="primary-button" href="#products">مشاهده مجموعه <ArrowLeft size={17} /></a>
              <a className="text-link" href="#story">داستان ولوورا <ArrowUpLeft size={16} /></a>
            </div>
            <div className="hero-index"><strong>01</strong><span /> <small>CURATED COLLECTION</small></div>
          </div>
          <div className="hero-visual">
            <div className="hero-image-frame"><img src={`${import.meta.env.BASE_URL}images/hero.webp`} loading="eager" fetchPriority="high" decoding="async" alt="چیدمان مینیمال اکسسوری‌ها روی پس‌زمینه تیره" /></div>
            <div className="hero-image-overlay" />
            <div className="hero-vertical-label">LESS, BUT BETTER — VELOURA</div>
            <div className="hero-stamp"><span>V</span><small>EST.<br/>2026</small></div>
            <div className="hero-caption"><span>01 / 06</span><span>THE SELECTED OBJECTS</span></div>
          </div>
          <a className="scroll-cue" href="#products"><span>SCROLL TO DISCOVER</span><ArrowDown size={15} /></a>
        </section>

        <section className="trust-strip container">
          <div><ShieldCheck /><span><b>انتخاب هوشمندانه</b><small>تمرکز بر جزئیات و کیفیت</small></span></div>
          <div><Truck /><span><b>هماهنگی آسان سفارش</b><small>جزئیات ارسال با فروشگاه</small></span></div>
          <div><Headphones /><span><b>پشتیبانی پاسخ‌گو</b><small>ارتباط مستقیم با مجموعه</small></span></div>
        </section>

        <section id="products" className="products-section container">
          <div className="section-heading">
            <div><span className="eyebrow"><span className="eyebrow-line" /> THE COLLECTION</span><h2>منتخب <em>ولوورا</em></h2><p>محصولاتی با حضور آرام، اما تأثیرگذار.</p></div>
            <div className="collection-count"><strong>0{filteredProducts.length}</strong><span>SELECTED ITEMS</span></div>
          </div>

          <div className="catalog-toolbar">
            <div className="category-tabs" role="group" aria-label="دسته‌بندی محصولات">
              {categories.map(item => <button key={item.id} className={category === item.id ? 'active' : ''} onClick={() => setCategory(item.id)}>{item.label}</button>)}
            </div>
            <label className="sort-select"><SlidersHorizontal size={15} /><span>مرتب‌سازی:</span><select value={sort} onChange={e => setSort(e.target.value)}><option value="featured">پیشنهادی</option><option value="newest">جدیدترین</option><option value="price-low">ارزان‌ترین</option><option value="price-high">گران‌ترین</option></select></label>
          </div>

          {filteredProducts.length ? <div className="product-grid">{filteredProducts.map(product => <ProductCard key={product.id} product={product} onOpen={setSelectedProduct} onAdd={addToCart} />)}</div> : <div className="no-results"><SearchIcon /><h3>محصولی پیدا نشد</h3><p>عبارت دیگری جست‌وجو کن یا دسته‌بندی را تغییر بده.</p><button className="text-link" onClick={() => { setSearch(''); setCategory('all') }}>پاک کردن فیلترها</button></div>}
        </section>

        <section id="story" className="story-section">
          <div className="story-inner container">
            <div className="story-number">V<span>/</span>01</div>
            <div className="story-copy"><span className="eyebrow">A QUIETER KIND OF LUXURY</span><h2>خاص بودن،<br /><em>در سادگی‌ست.</em></h2><p>ولوورا از یک ایده ساده شکل گرفته: انتخاب کمتر، اما دقیق‌تر. ما به طراحی ماندگار، جزئیات حساب‌شده و تجربه‌ای بی‌دردسر باور داریم.</p><a href="#products" className="text-link">کشف مجموعه <ArrowUpLeft size={16} /></a></div>
            <div className="story-art"><div className="story-ring ring-one" /><div className="story-ring ring-two" /><span>V</span><small>VELOURA<br/>SELECTED</small></div>
          </div>
        </section>

        <section className="newsletter-section container">
          <div><span className="eyebrow">STAY IN THE LOOP</span><h2>در جریان انتخاب‌های تازه باش.</h2><p>برای دریافت خبرهای مجموعه‌های جدید، راه ارتباطی خودت را ثبت کن.</p></div>
          <Newsletter notify={notify} />
        </section>
      </main>

      <footer id="footer" className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand"><a className="brand" href="#top"><span className="brand-mark">V</span><span className="brand-name">VELOURA<span>SELECT YOUR STYLE</span></span></a><p>انتخابی برای سلیقه‌های خاص.</p></div>
          <div className="footer-col"><b>دسترسی سریع</b><a href="#top">خانه</a><a href="#products">فروشگاه</a><a href="#story">درباره ما</a></div>
          <div className="footer-col"><b>راهنمای خرید</b><a href="#footer">نحوه ثبت سفارش</a><a href="#footer">شرایط ارسال</a><a href="#footer">پشتیبانی</a></div>
          <div className="footer-contact"><b>در ارتباط باشیم</b><p>برای اطلاعات بیشتر و ثبت سفارش، از راه ارتباطی فروشگاه استفاده کنید.</p><button className="outline-button" onClick={() => notify('راه ارتباطی فروشگاه را در تنظیمات پروژه وارد کنید.')}> <MessageCircle size={16} /> ارتباط با فروشگاه</button></div>
        </div>
        <div className="container footer-bottom"><span>© 2026 VELOURA STUDIO</span><span>DESIGNED WITH INTENTION</span><a href="#top">بازگشت به بالا ↑</a></div>
      </footer>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} items={cart} onChangeQty={changeQty} onRemove={id => setCart(c => c.filter(i => i.id !== id))} onCheckout={checkout} />
      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} onAdd={addToCart} />
      {orderText && <div className="order-modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setOrderText('') }}><section className="order-modal"><button className="icon-button order-close" onClick={() => setOrderText('')}><X /></button><span className="eyebrow">ORDER SUMMARY</span><h2>خلاصه سفارش</h2><p>این متن آماده ارسال است. برای فعال شدن ارسال مستقیم واتساپ، شماره فروشگاه را در فایل تنظیمات وارد کن.</p><pre>{orderText}</pre><button className="primary-button full-button" onClick={copyOrder}><Copy size={16} /> کپی متن سفارش</button></section></div>}
      {toast && <div className="toast"><Check size={16} />{toast}</div>}
    </div>
  )
}

function SearchIcon() { return <SlidersHorizontal size={24} /> }

function Newsletter({ notify }) {
  const [value, setValue] = useState('')
  function submit(e) {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) { notify('یک ایمیل معتبر وارد کن.'); return }
    notify('این بخش نمایشی است و هنوز به سامانه خبرنامه متصل نشده.')
    setValue('')
  }
  return <form className="newsletter-form" onSubmit={submit}><input type="email" value={value} onChange={e => setValue(e.target.value)} placeholder="ایمیل شما..." aria-label="ایمیل شما" /><button type="submit" aria-label="ثبت ایمیل"><ArrowLeft size={18} /></button></form>
}