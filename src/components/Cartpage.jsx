import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MdDelete, MdShoppingCart, MdArrowBack, MdFlashOn } from 'react-icons/md';
import { FaShieldAlt, FaTruck, FaUndo } from 'react-icons/fa';
import { useCart } from '../context/cartcontext';

const getAssetPath = (f) => { try { return new URL(`../assets/${f}`, import.meta.url).href; } catch { return ''; } };

const CartPage = () => {
  const { cartItems, removeFromCart, updateQty, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const shipping = cartTotal > 100 ? 0 : 9.99;
  const tax      = cartTotal * 0.08;
  const total    = cartTotal + shipping + tax;

  if (cartItems.length === 0) return (
    <div className="container py-5 text-center" style={{ minHeight:'60vh', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center' }}>
      <div style={{ fontSize:'80px', marginBottom:'16px', opacity:.25 }}>🛒</div>
      <h4 className="fw-bold text-dark mb-2">Your cart is empty</h4>
      <p className="text-muted mb-4">Looks like you haven't added anything yet.</p>
      <Link to="/listing" className="btn btn-primary px-5 fw-medium">Start Shopping</Link>
    </div>
  );

  return (
    <div style={{ background:'#f7f8fa', minHeight:'100vh' }}>
      <div className="container-fluid px-4 px-md-5 py-4">

        {/* Header */}
        <div className="d-flex align-items-center justify-content-between mb-4">
          <div>
            <h4 className="fw-bold text-dark mb-0">Shopping Cart</h4>
            <span className="text-muted small">{cartItems.length} item{cartItems.length!==1?'s':''}</span>
          </div>
          <button className="btn btn-link text-primary p-0 text-decoration-none fw-medium d-flex align-items-center gap-1"
            onClick={() => navigate(-1)}>
            <MdArrowBack size={18}/> Continue Shopping
          </button>
        </div>

        <div className="row g-4">

          {/* Cart items */}
          <div className="col-lg-8">
            <div className="bg-white rounded-3 border overflow-hidden" style={{ boxShadow:'0 1px 6px rgba(0,0,0,0.06)' }}>

              {/* Column headers */}
              <div className="d-none d-md-flex px-4 py-2 border-bottom" style={{ background:'#f9f9f9', fontSize:'12px', fontWeight:600, color:'#888', textTransform:'uppercase', letterSpacing:'0.5px' }}>
                <div style={{ flex:'2' }}>Product</div>
                <div style={{ flex:'1', textAlign:'center' }}>Price</div>
                <div style={{ flex:'1', textAlign:'center' }}>Quantity</div>
                <div style={{ flex:'1', textAlign:'center' }}>Total</div>
                <div style={{ width:'40px' }}></div>
              </div>

              {cartItems.map((item, idx) => (
                <div key={item.key} className={`d-flex flex-wrap align-items-center px-4 py-3 cart-row ${idx < cartItems.length-1 ? 'border-bottom' : ''}`}>
                  {/* Product */}
                  <div className="d-flex align-items-center gap-3" style={{ flex:'2', minWidth:'200px' }}>
                    <div className="d-flex align-items-center justify-content-center rounded-2 flex-shrink-0"
                         style={{ width:'70px', height:'70px', background:'#fafafa', border:'1px solid #eee' }}>
                      <img src={getAssetPath(item.img)} alt={item.name}
                           style={{ maxHeight:'58px', maxWidth:'100%', objectFit:'contain' }}/>
                    </div>
                    <div>
                      <Link to={`/product/${item.id}`} className="text-decoration-none">
                        <div className="fw-semibold text-dark lh-sm mb-1 cart-item-name" style={{ fontSize:'14px' }}>{item.name}</div>
                      </Link>
                      {item.size && <div className="text-muted" style={{ fontSize:'12px' }}>Variant: {item.size}</div>}
                      <div className="text-muted" style={{ fontSize:'12px' }}>
                        {item.shipping === 'Free Shipping'
                          ? <span className="text-success">✓ Free Shipping</span>
                          : item.shipping}
                      </div>
                    </div>
                  </div>

                  {/* Price */}
                  <div style={{ flex:'1', textAlign:'center' }} className="my-2 my-md-0">
                    <span className="fw-semibold" style={{ fontSize:'15px' }}>${item.price.toFixed(2)}</span>
                  </div>

                  {/* Qty */}
                  <div style={{ flex:'1', textAlign:'center' }} className="my-2 my-md-0">
                    <div className="d-inline-flex align-items-center border rounded-2 overflow-hidden">
                      <button className="btn btn-light border-0 px-2 py-1" style={{ fontSize:'16px' }}
                        onClick={() => updateQty(item.key, item.qty-1)}>−</button>
                      <span className="px-2 fw-semibold" style={{ minWidth:'30px', textAlign:'center', fontSize:'14px' }}>{item.qty}</span>
                      <button className="btn btn-light border-0 px-2 py-1" style={{ fontSize:'16px' }}
                        onClick={() => updateQty(item.key, item.qty+1)}>+</button>
                    </div>
                  </div>

                  {/* Total */}
                  <div style={{ flex:'1', textAlign:'center' }} className="my-2 my-md-0">
                    <span className="fw-bold text-primary" style={{ fontSize:'15px' }}>
                      ${(item.price * item.qty).toFixed(2)}
                    </span>
                  </div>

                  {/* Delete */}
                  <div style={{ width:'40px', textAlign:'center' }}>
                    <button className="btn btn-link p-1 text-danger" onClick={() => removeFromCart(item.key)}>
                      <MdDelete size={20}/>
                    </button>
                  </div>
                </div>
              ))}

              {/* Footer */}
              <div className="d-flex justify-content-between align-items-center px-4 py-3 border-top" style={{ background:'#fafafa' }}>
                <button className="btn btn-outline-danger btn-sm d-flex align-items-center gap-1" onClick={clearCart}>
                  <MdDelete size={15}/> Clear Cart
                </button>
                <Link to="/listing" className="btn btn-outline-primary btn-sm d-flex align-items-center gap-1">
                  <MdArrowBack size={15}/> Continue Shopping
                </Link>
              </div>
            </div>
          </div>

          {/* Order summary */}
          <div className="col-lg-4">
            <div className="bg-white rounded-3 border p-4 mb-3" style={{ boxShadow:'0 1px 6px rgba(0,0,0,0.06)' }}>
              <h5 className="fw-bold text-dark mb-3">Order Summary</h5>

              <div className="d-flex justify-content-between mb-2" style={{ fontSize:'14px' }}>
                <span className="text-muted">Subtotal ({cartItems.length} items)</span>
                <span className="fw-medium">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between mb-2" style={{ fontSize:'14px' }}>
                <span className="text-muted">Shipping</span>
                {shipping === 0
                  ? <span className="text-success fw-medium">Free</span>
                  : <span className="fw-medium">${shipping.toFixed(2)}</span>}
              </div>
              <div className="d-flex justify-content-between mb-3" style={{ fontSize:'14px' }}>
                <span className="text-muted">Tax (8%)</span>
                <span className="fw-medium">${tax.toFixed(2)}</span>
              </div>

              {shipping === 0 && (
                <div className="rounded-2 px-3 py-2 mb-3" style={{ background:'#e6f9ee', fontSize:'12px', color:'#198754' }}>
                  🎉 You qualify for free shipping!
                </div>
              )}
              {shipping > 0 && (
                <div className="rounded-2 px-3 py-2 mb-3" style={{ background:'#fff8e6', fontSize:'12px', color:'#856404' }}>
                  Add ${(100 - cartTotal).toFixed(2)} more for free shipping
                </div>
              )}

              <div className="border-top pt-3 d-flex justify-content-between align-items-center mb-4">
                <span className="fw-bold text-dark" style={{ fontSize:'16px' }}>Total</span>
                <span className="fw-bold text-dark" style={{ fontSize:'22px' }}>${total.toFixed(2)}</span>
              </div>

              <button className="btn btn-primary w-100 fw-bold py-3 mb-2 d-flex align-items-center justify-content-center gap-2 checkout-btn"
                      style={{ fontSize:'16px', borderRadius:'10px' }}>
                <MdFlashOn size={20}/> Proceed to Checkout
              </button>
              <button className="btn btn-outline-secondary w-100 py-2" style={{ fontSize:'14px' }}>
                Pay with PayPal
              </button>

              {/* Promo code */}
              <div className="mt-3">
                <div className="input-group">
                  <input type="text" className="form-control border-end-0 shadow-none" placeholder="Promo code"
                         style={{ fontSize:'13px' }}/>
                  <button className="btn btn-outline-primary border-start-0" style={{ fontSize:'13px' }}>Apply</button>
                </div>
              </div>
            </div>

            {/* Trust badges */}
            <div className="bg-white rounded-3 border p-3" style={{ boxShadow:'0 1px 4px rgba(0,0,0,0.05)' }}>
              {[
                { icon:<FaShieldAlt color="#0d6efd" size={16}/>, text:'Secure 256-bit SSL encryption' },
                { icon:<FaTruck     color="#198754" size={16}/>, text:'Fast delivery, tracked orders' },
                { icon:<FaUndo      color="#6f42c1" size={16}/>, text:'30-day hassle-free returns' },
              ].map(({ icon, text },i) => (
                <div key={i} className="d-flex align-items-center gap-2 py-2 border-bottom">
                  {icon}<span style={{ fontSize:'12px', color:'#555' }}>{text}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      <style>{`
        .cart-row { transition:background 0.15s; }
        .cart-row:hover { background:#fafeff; }
        .cart-item-name:hover { color:#0d6efd !important; }
        .checkout-btn { transition:all 0.2s ease; }
        .checkout-btn:hover { transform:translateY(-2px); box-shadow:0 6px 16px rgba(13,110,253,0.3); }
      `}</style>
    </div>
  );
};

export default CartPage;