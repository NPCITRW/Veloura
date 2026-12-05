import { Minus, Plus, Trash2, X, ShoppingBag, ArrowLeft } from 'lucide-react'
import { formatPrice } from '../utils.js'

export default function CartDrawer({ open, onClose, items, onChangeQty, onRemove, onCheckout }) {
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0)
  return (
    <>
      <div className={`drawer-backdrop ${open ? 'visible' : ''}`} onClick={onClose} />
      <aside className={`cart-drawer ${open ? 'open' : ''}`} aria-hidden={!open}>
        <div className="drawer-head">
          <div><span className="eyebrow">YOUR SELECTION</span><h2>سبد خرید <span>({items.reduce((n, i) => n + i.qty, 0)})</span></h2></div>
          <button className="icon-button" onClick={onClose} aria-label="بستن"><X /></button>
        </div>
        {items.length === 0 ? (
          <div className="empty-cart"><span className="empty-icon"><ShoppingBag size={28} /></span><h3>سبد خریدت خالیه</h3><p>هنوز چیزی انتخاب نکردی. محصولات منتخب ولوورا رو ببین.</p><button className="primary-button" onClick={onClose}>مشاهده محصولات <ArrowLeft size={17} /></button></div>
        ) : (
          <>
            <div className="cart-items">
              {items.map(item => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />
                  <div className="cart-item-content">
                    <h3>{item.name}</h3>
                    <strong>{formatPrice(item.price)} <small>تومان</small></strong>
                    <div className="quantity-control">
                      <button onClick={() => onChangeQty(item.id, 1)} aria-label="افزایش"><Plus size={14} /></button>
                      <span>{item.qty}</span>
                      <button onClick={() => onChangeQty(item.id, -1)} aria-label="کاهش"><Minus size={14} /></button>
                      <button className="remove-item" onClick={() => onRemove(item.id)} aria-label="حذف"><Trash2 size={14} /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="drawer-summary">
              <div className="total-line"><span>جمع سفارش</span><strong>{formatPrice(total)} <small>تومان</small></strong></div>
              <p>هزینه ارسال در مرحله هماهنگی مشخص می‌شود.</p>
              <button className="primary-button full-button" onClick={onCheckout}>ادامه و ثبت سفارش <ArrowLeft size={17} /></button>
            </div>
          </>
        )}
      </aside>
    </>
  )
}