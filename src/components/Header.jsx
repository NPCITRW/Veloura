import { Search, ShoppingBag, Menu, X, ArrowUpLeft } from 'lucide-react'

export default function Header({ cartCount, onCart, search, setSearch, onHome, mobileOpen, setMobileOpen }) {
  return (
    <header className="site-header">
      <div className="header-inner container">
        <button className="icon-button mobile-menu-button" onClick={() => setMobileOpen(!mobileOpen)} aria-label="باز کردن منو">
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <a className="brand" href="#top" onClick={onHome} aria-label="Veloura خانه">
          <span className="brand-mark">V</span>
          <span className="brand-name">VELOURA<span>SELECT YOUR STYLE</span></span>
        </a>
        <nav className={`main-nav ${mobileOpen ? 'is-open' : ''}`}>
          <a href="#top" onClick={() => setMobileOpen(false)}>خانه</a>
          <a href="#products" onClick={() => setMobileOpen(false)}>فروشگاه</a>
          <a href="#story" onClick={() => setMobileOpen(false)}>درباره ولوورا</a>
          <a href="#footer" onClick={() => setMobileOpen(false)}>ارتباط با ما</a>
        </nav>
        <div className="header-actions">
          <label className="header-search">
            <Search size={17} />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="جست‌وجوی محصول..." aria-label="جست‌وجوی محصول" />
            <kbd>⌕</kbd>
          </label>
          <button className="cart-button" onClick={onCart} aria-label="سبد خرید">
            <ShoppingBag size={19} />
            <span>سبد خرید</span>
            <b>{cartCount}</b>
          </button>
        </div>
      </div>
    </header>
  )
}