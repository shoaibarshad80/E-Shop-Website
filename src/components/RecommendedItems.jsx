import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MdShoppingCart, MdFavoriteBorder, MdFavorite } from 'react-icons/md';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';
import { useCart, ALL_PRODUCTS } from '../context/cartcontext';

const getAssetPath = (f) => { try { return new URL(`../assets/${f}`, import.meta.url).href; } catch { return ''; } };

const StarRating = ({ rating }) => {
  const n = Math.min(5, Math.max(0, rating));
  const full=Math.floor(n), half=n%1>=.5, empty=5-full-(half?1:0);
  return (
    <span className="d-inline-flex align-items-center" style={{ gap:'2px' }}>
      {[...Array(full)].map((_,i) => <FaStar key={`f${i}`} size={11} color="#f5a623"/>)}
      {half && <FaStarHalfAlt size={11} color="#f5a623"/>}
      {[...Array(empty)].map((_,i) => <FaRegStar key={`e${i}`} size={11} color="#ddd"/>)}
      <span style={{ fontSize:'11px', color:'#aaa', marginLeft:'2px' }}>{rating}</span>
    </span>
  );
};

const RecommendedItems = () => {
  const [visibleCount, setVisibleCount] = useState(10);
  const { addToCart, toggleWishlist, wishlist } = useCart();

  // Curated mix — pick varied items from different categories
  const items = ALL_PRODUCTS.filter((_,i) => i % 2 === 0).slice(0, 18);

  return (
    <div className="rec-section container-fluid px-0 mb-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="fw-bold mb-0 text-dark" style={{ letterSpacing:'-0.3px' }}>Recommended Items</h4>
          <p className="text-muted mb-0" style={{ fontSize:'13px' }}>Picked just for you based on popular choices</p>
        </div>
        <Link to="/listing" className="btn btn-outline-primary btn-sm fw-semibold px-4" style={{ borderRadius:'20px', fontSize:'13px' }}>
          View All
        </Link>
      </div>

      <div className="row g-3">
        {items.slice(0, visibleCount).map((item, idx) => {
          const disc = Math.round(((item.oldPrice - item.price) / item.oldPrice) * 100);
          return (
            <div key={item.id} className="col-6 col-md-4 col-lg-3 col-xl-custom animate-card"
                 style={{ animationDelay:`${idx * 0.05}s` }}>
              <div className="rec-card h-100 rounded-4 bg-white d-flex flex-column position-relative overflow-hidden">

                {/* Discount badge */}
                {disc > 0 && (
                  <span className="position-absolute top-0 start-0 m-2 badge fw-bold"
                    style={{ background:'linear-gradient(135deg,#ff4757,#ff6b81)', fontSize:'11px', zIndex:2, borderRadius:'10px', padding:'5px 10px' }}>
                    -{disc}%
                  </span>
                )}

                {/* Wishlist */}
                <button className="rec-wish position-absolute top-0 end-0 m-2"
                  onClick={e => { e.preventDefault(); toggleWishlist(item.id); }}>
                  {wishlist.includes(item.id)
                    ? <MdFavorite size={16} color="#0d6efd"/>
                    : <MdFavoriteBorder size={16} color="#ccc"/>}
                </button>

                {/* Image — click → detail page */}
                <Link to={`/product/${item.id}`} className="text-decoration-none flex-shrink-0">
                  <div className="rec-img-wrap">
                    <img src={getAssetPath(item.img)} alt={item.name} className="rec-img"/>
                  </div>
                </Link>

                {/* Info */}
                <div className="p-3 d-flex flex-column flex-grow-1">
                  <div className="mb-1"><StarRating rating={item.rating}/></div>
                  <Link to={`/product/${item.id}`} className="text-decoration-none flex-grow-1">
                    <p className="rec-name mb-2">{item.name}</p>
                  </Link>
                  <div className="d-flex align-items-baseline gap-2 mb-3">
                    <span className="fw-bold text-dark" style={{ fontSize:'15px' }}>${item.price.toFixed(2)}</span>
                    <del className="text-muted" style={{ fontSize:'11px' }}>${item.oldPrice.toFixed(2)}</del>
                  </div>
                  <button
                    className="btn btn-primary btn-sm w-100 rec-cart-btn d-flex align-items-center justify-content-center gap-2 fw-semibold"
                    style={{ fontSize:'12px', borderRadius:'10px', padding:'9px' }}
                    onClick={() => addToCart(item, 1, item.sizes?.[0])}>
                    <MdShoppingCart size={14}/> Add to Cart
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {visibleCount < items.length && (
        <div className="text-center mt-5">
          <button
            className="btn btn-outline-primary px-5 fw-bold show-more-btn"
            style={{ borderRadius:'30px', fontSize:'14px', padding:'13px 48px' }}
            onClick={() => setVisibleCount(items.length)}>
            Show More Products
          </button>
        </div>
      )}

      <style>{`
        @media (min-width:1200px) { .col-xl-custom { width:20%; flex:0 0 auto; } }

        .animate-card { animation:fadeUpCard 0.5s ease-out both; }
        @keyframes fadeUpCard { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }

        .rec-card { border:1.5px solid #f0f0f0; box-shadow:0 2px 8px rgba(0,0,0,0.05); transition:all 0.3s cubic-bezier(0.25,0.8,0.25,1); cursor:pointer; }
        .rec-card:hover { transform:translateY(-7px); box-shadow:0 16px 36px rgba(0,0,0,0.13) !important; border-color:#0d6efd !important; }

        .rec-img-wrap { height:172px; background:linear-gradient(145deg,#f8f9ff,#f0f2ff); border-radius:14px 14px 0 0; overflow:hidden; padding:12px; display:flex; align-items:center; justify-content:center; }
        .rec-img { max-height:152px; max-width:100%; object-fit:contain; transition:transform 0.4s cubic-bezier(0.175,0.885,0.32,1.275); }
        .rec-card:hover .rec-img { transform:scale(1.12); }

        .rec-name { font-size:13px; color:#222; line-height:1.45; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; transition:color 0.2s; font-weight:500; }
        .rec-card:hover .rec-name { color:#0d6efd; }

        .rec-wish { background:white; border:1.5px solid #eee; border-radius:50%; width:30px; height:30px; display:flex; align-items:center; justify-content:center; cursor:pointer; z-index:2; transition:all 0.2s; box-shadow:0 2px 8px rgba(0,0,0,0.1); }
        .rec-wish:hover { transform:scale(1.2); border-color:#0d6efd; }

        .rec-cart-btn { transition:all 0.2s ease !important; border:none; }
        .rec-cart-btn:hover { transform:translateY(-2px); box-shadow:0 6px 16px rgba(13,110,253,0.32); }

        .show-more-btn { transition:all 0.25s ease; }
        .show-more-btn:hover { background:#0d6efd; color:white; transform:translateY(-2px); box-shadow:0 8px 20px rgba(13,110,253,0.3); }
      `}</style>
    </div>
  );
};

export default RecommendedItems;