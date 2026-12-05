import { X, ShoppingBag, Check } from 'lucide-react'
import { formatPrice } from '../utils.js'

export default function ProductModal({ product, onClose, onAdd }) {
  if (!product) return null
  return (
    <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <section className="product-modal" role="dialog" aria-modal="true" aria-label={product.name}>
        <button className="modal-close icon-button" onClick={onClose} aria-label="بستن"><X /></button>
        <div className="modal-image"><img src={product.image} alt={product.name} /></div>
        <div className="modal-content">
          <span className="eyebrow">{product.categoryLabel}</span>
          <h2>{product.name}</h2>
          <p className="modal-description">{product.description}</p>
          <ul className="spec-list">{product.specs.map(spec => <li key={spec}><Check size={15} />{spec}</li>)}</ul>
          <div className="modal-price">{formatPrice(product.price)} <small>تومان</small></div>
          <button className="primary-button full-button" onClick={() => { onAdd(product); onClose() }}><ShoppingBag size={17} /> افزودن به سبد خرید</button>
          <p className="demo-note">اطلاعات و قیمت‌ها نمونه و نمایشی هستند.</p>
        </div>
      </section>
    </div>
  )
}