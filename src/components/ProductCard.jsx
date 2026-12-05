import { ArrowUpLeft, ShoppingBag } from 'lucide-react'
import { formatPrice } from '../utils.js'

export default function ProductCard({ product, onOpen, onAdd }) {
  return (
    <article className="product-card">
      <button className="product-image-button" onClick={() => onOpen(product)} aria-label={`مشاهده ${product.name}`}>
        <div className="product-image-wrap">
          <img src={product.image} alt={product.name} loading="lazy" decoding="async" />
          {product.badge && <span className="product-badge">{product.badge}</span>}
          <span className="image-arrow"><ArrowUpLeft size={17} /></span>
        </div>
      </button>
      <div className="product-info">
        <div className="product-meta"><span>{product.categoryLabel}</span><span className="meta-dot" /></div>
        <button className="product-name" onClick={() => onOpen(product)}>{product.name}</button>
        <div className="product-bottom">
          <div className="price-stack">
            <strong>{formatPrice(product.price)} <small>تومان</small></strong>
            {product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}
          </div>
          <button className="add-button" onClick={() => onAdd(product)} aria-label={`افزودن ${product.name} به سبد`}>
            <ShoppingBag size={17} />
          </button>
        </div>
      </div>
    </article>
  )
}