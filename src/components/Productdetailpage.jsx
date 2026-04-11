import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FaStar, FaStarHalfAlt, FaRegStar, FaShieldAlt, FaTruck, FaUndo, FaBox } from 'react-icons/fa';
import { MdFavoriteBorder, MdFavorite, MdShoppingCart, MdFlashOn, MdVerified, MdShare, MdArrowBack, MdCheck } from 'react-icons/md';
import { useCart, ALL_PRODUCTS } from '../context/cartcontext';

const getAssetPath = (f) => { try { return new URL(`../assets/${f}`, import.meta.url).href; } catch { return ''; } };

const Stars = ({ rating, size=14, showNum=true }) => {
  const n = Math.min(5, Math.max(0, rating));
  const full=Math.floor(n), half=n%1>=.5, empty=5-full-(half?1:0);
  return (
    <span className="d-inline-flex align-items-center" style={{ gap:'2px' }}>
      {[...Array(full)].map((_,i) => <FaStar key={`f${i}`} size={size} color="#f5a623"/>)}
      {half && <FaStarHalfAlt size={size} color="#f5a623"/>}
      {[...Array(empty)].map((_,i) => <FaRegStar key={`e${i}`} size={size} color="#ddd"/>)}
      {showNum && <span style={{ fontSize:size-1,color:'#888',marginLeft:'5px',fontWeight:500 }}>{rating}</span>}
    </span>
  );
};

const REVIEWS = [
  { id:1,user:'Alex M.',    initials:'AM',color:'#0d6efd',rating:5,date:'15 Mar 2024',title:'Absolutely mind-blowing!',  verified:true,  helpful:42, text:'This exceeded every expectation I had. Build quality is exceptional — feels premium in hand. Arrived 2 days early, packaged perfectly. Been using it for 3 weeks now and zero complaints. Would buy again without hesitation.' },
  { id:2,user:'Sarah K.',   initials:'SK',color:'#198754',rating:4,date:'10 Mar 2024',title:'Great value, minor quibble', verified:true,  helpful:28, text:'Very happy with my purchase overall. Performance is exactly as advertised. The only reason for 4 stars is the color looked slightly different on screen vs real life — but still looks great. Setup was straightforward.' },
  { id:3,user:'James R.',   initials:'JR',color:'#6f42c1',rating:5,date:'2 Mar 2024', title:'Perfect gift, loved it!',   verified:false, helpful:19, text:'Bought this as an anniversary gift and the reaction was priceless. Packaging is beautiful and unboxing felt special. Product quality is top-notch. Shipping was faster than expected.' },
  { id:4,user:'Priya S.',   initials:'PS',color:'#fd7e14',rating:3,date:'22 Feb 2024',title:'Good but delivery was slow',verified:true,  helpful:11, text:"Product itself is great and works perfectly. However the delivery took 8 days instead of the promised 3-5 days. Customer service was helpful when I reached out. Would buy again but wish shipping was more reliable." },
  { id:5,user:'Omar T.',    initials:'OT',color:'#dc3545',rating:5,date:'18 Feb 2024',title:'Best purchase this year!',  verified:true,  helpful:55, text:'I researched this for weeks before buying and it did not disappoint. Every feature works as described. The quality-to-price ratio is outstanding. Already recommended to 4 friends.' },
];

const ProductDetailPage = () => {
  const { id }     = useParams();
  const navigate   = useNavigate();
  const { addToCart, toggleWishlist, wishlist } = useCart();
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setTimeout(() => setMounted(true), 50); window.scrollTo(0,0); }, [id]);

  const product = ALL_PRODUCTS.find(p => p.id === Number(id));
  const related  = ALL_PRODUCTS.filter(p => p.category === product?.category && p.id !== product?.id).slice(0,4);

  const [selSize,  setSelSize]  = useState(null);
  const [selColor, setSelColor] = useState(null);
  const [qty,      setQty]      = useState(1);
  const [tab,      setTab]      = useState('description');
  const [imgIdx,   setImgIdx]   = useState(0);
  const [addedAnim,setAddedAnim]= useState(false);
  const [helpfulIds,setHelpfulIds]=useState([]);

  useEffect(() => {
    if (product) { setSelSize(product.sizes?.[0]); setSelColor(product.colors?.[0]); setQty(1); setImgIdx(0); }
  }, [product]);

  if (!product) return (
    <div style={{ minHeight:'60vh',display:'flex',alignItems:'center',justifyContent:'center',flexDirection:'column',gap:'16px' }}>
      <div style={{ fontSize:'64px',opacity:.2 }}>🔍</div>
      <h5 className="text-muted">Product not found</h5>
      <Link to="/listing" className="btn btn-primary">Browse Products</Link>
    </div>
  );

  const disc   = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
  const isWish = wishlist.includes(product.id);
  const avgR   = (REVIEWS.reduce((s,r)=>s+r.rating,0)/REVIEWS.length).toFixed(1);

  const handleCart = () => {
    addToCart(product, qty, selSize);
    setAddedAnim(true);
    setTimeout(() => setAddedAnim(false), 1500);
  };
  const handleBuy = () => { addToCart(product, qty, selSize); navigate('/cart'); };
  const toggleHelpful = id => setHelpfulIds(p => p.includes(id) ? p.filter(x=>x!==id) : [...p,id]);

  const ratingBars = [5,4,3,2,1].map(s => ({
    s, count:REVIEWS.filter(r=>r.rating===s).length,
    pct:Math.round(REVIEWS.filter(r=>r.rating===s).length/REVIEWS.length*100),
  }));

  return (
    <div className={`pdp-root ${mounted?'pdp-mounted':''}`} style={{ background:'#f7f8fa', minHeight:'100vh' }}>
      <div className="container-fluid px-4 px-md-5 py-4">

        {/* Back + breadcrumb */}
        <div className="d-flex align-items-center gap-3 mb-4">
          <button className="btn btn-light border d-flex align-items-center gap-1 back-btn" style={{ borderRadius:'10px', fontSize:'13px' }}
            onClick={() => navigate(-1)}>
            <MdArrowBack size={16}/> Back
          </button>
          <nav style={{ flex:1 }}>
            <ol className="breadcrumb mb-0" style={{ fontSize:'13px' }}>
              <li className="breadcrumb-item"><Link to="/" className="text-primary text-decoration-none">Home</Link></li>
              <li className="breadcrumb-item">
                <Link to={`/listing?category=${encodeURIComponent(product.category)}`} className="text-primary text-decoration-none">
                  {product.category}
                </Link>
              </li>
              <li className="breadcrumb-item active text-dark fw-medium" style={{ overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap',maxWidth:'260px' }}>
                {product.name}
              </li>
            </ol>
          </nav>
        </div>

        {/* ══ MAIN PRODUCT PANEL ══ */}
        <div className="bg-white rounded-4 border-0 shadow-sm p-4 mb-4 pdp-card">
          <div className="row g-5">

            {/* ── Column 1: Images ── */}
            <div className="col-lg-5">
              {/* Main image */}
              <div className="main-img-wrap rounded-4 d-flex align-items-center justify-content-center position-relative mb-3"
                   style={{ height:'400px', background:'linear-gradient(145deg,#f8f9ff,#f0f2ff)', overflow:'hidden' }}>
                <img key={imgIdx} src={getAssetPath(product.img)} alt={product.name}
                     className="main-pdp-img"
                     style={{ maxHeight:'360px', maxWidth:'100%', objectFit:'contain' }}/>

                {disc > 0 && (
                  <div className="position-absolute top-0 start-0 m-3">
                    <span className="badge fw-bold px-3 py-2" style={{ background:'linear-gradient(135deg,#ff4757,#ff6b81)', fontSize:'14px', borderRadius:'20px' }}>
                      -{disc}% OFF
                    </span>
                  </div>
                )}
                <button className="position-absolute top-0 end-0 m-3 wish-fab" onClick={() => toggleWishlist(product.id)}>
                  {isWish ? <MdFavorite size={22} color="#0d6efd"/> : <MdFavoriteBorder size={22} color="#0d6efd"/>}
                </button>
                <button className="position-absolute bottom-0 end-0 m-3 share-fab" onClick={() => navigator.share?.({title:product.name,url:window.location.href})}>
                  <MdShare size={18} color="#666"/>
                </button>
              </div>

              {/* Thumbnails */}
              <div className="d-flex gap-2">
                {[0,1,2].map(i => (
                  <div key={i} onClick={() => setImgIdx(i)}
                       className={`thumb-wrap rounded-3 d-flex align-items-center justify-content-center cursor-pointer ${imgIdx===i?'thumb-active':''}`}
                       style={{ width:'80px', height:'80px', flexShrink:0, background:'#f8f9fa', border:'2px solid', borderColor:imgIdx===i?'#0d6efd':'#eee', transition:'all 0.2s' }}>
                    <img src={getAssetPath(product.img)} alt="" style={{ maxHeight:'60px', maxWidth:'68px', objectFit:'contain', opacity:imgIdx===i?1:0.6, transition:'opacity 0.2s' }}/>
                  </div>
                ))}
              </div>
            </div>

            {/* ── Column 2: Core info ── */}
            <div className="col-lg-4">
              <div className="d-flex align-items-center gap-2 mb-2">
                <span className="badge" style={{ background:'#e8f0fe', color:'#0d6efd', fontWeight:600, fontSize:'12px', padding:'5px 12px', borderRadius:'20px' }}>
                  {product.brand}
                </span>
                <span className="badge" style={{ background:'#e6f9ee', color:'#198754', fontSize:'11px', padding:'4px 10px', borderRadius:'20px' }}>
                  ✓ In Stock
                </span>
              </div>

              <h1 className="fw-bold text-dark mb-3" style={{ fontSize:'22px', lineHeight:'1.35' }}>{product.name}</h1>

              {/* Rating row */}
              <div className="d-flex align-items-center gap-3 mb-4 pb-3 border-bottom">
                <Stars rating={Number(avgR)} size={18}/>
                <span style={{ fontSize:'13px', color:'#666' }}>({REVIEWS.length} reviews)</span>
                <span style={{ fontSize:'13px', color:'#666' }}>· {product.orders.toLocaleString()} sold</span>
              </div>

              {/* Price */}
              <div className="mb-4">
                <div className="d-flex align-items-baseline gap-3 mb-1">
                  <span className="fw-bold" style={{ fontSize:'34px', color:'#0d6efd', lineHeight:1 }}>${product.price.toFixed(2)}</span>
                  <del className="text-muted" style={{ fontSize:'18px' }}>${product.oldPrice.toFixed(2)}</del>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <span className="badge" style={{ background:'#fff3cd', color:'#856404', fontSize:'12px', padding:'5px 12px', borderRadius:'20px' }}>
                    💰 Save ${(product.oldPrice-product.price).toFixed(2)}
                  </span>
                  {product.shipping === 'Free Shipping' && (
                    <span className="badge" style={{ background:'#e6f9ee', color:'#198754', fontSize:'12px', padding:'5px 12px', borderRadius:'20px' }}>
                      🚚 Free Shipping
                    </span>
                  )}
                </div>
              </div>

              {/* Color selector */}
              {product.colors?.length > 0 && (
                <div className="mb-4">
                  <div className="fw-semibold mb-2 text-dark" style={{ fontSize:'14px' }}>
                    Color: <span style={{ color:'#0d6efd' }}>{selColor}</span>
                  </div>
                  <div className="d-flex flex-wrap gap-2">
                    {product.colors.map(c => (
                      <button key={c} onClick={() => setSelColor(c)}
                              className={`color-chip ${selColor===c?'color-chip-active':''}`}>
                        {selColor===c && <MdCheck size={12} style={{ marginRight:'3px' }}/>}{c}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Size / Variant dropdown */}
              {product.sizes?.length > 0 && (
                <div className="mb-4">
                  <div className="fw-semibold mb-2 text-dark" style={{ fontSize:'14px' }}>
                    {product.category==='Clothes and wear'?'Size':'Variant'}:
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <select
                      className="form-select size-select"
                      value={selSize||''}
                      onChange={e => setSelSize(e.target.value)}
                      style={{ maxWidth:'220px', fontSize:'14px', padding:'10px 16px', border:'2px solid #e0e0e0', borderRadius:'12px', appearance:'auto', cursor:'pointer', transition:'border-color 0.2s', fontWeight:500 }}>
                      {product.sizes.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <span style={{ fontSize:'12px', color:'#0d6efd', cursor:'pointer', fontWeight:500 }}>Size guide</span>
                  </div>
                </div>
              )}

              {/* Qty + add to cart */}
              <div className="mb-4">
                <div className="fw-semibold mb-2 text-dark" style={{ fontSize:'14px' }}>Quantity:</div>
                <div className="d-flex align-items-center gap-3 flex-wrap">
                  <div className="d-flex align-items-center rounded-3 overflow-hidden" style={{ border:'2px solid #e0e0e0' }}>
                    <button className="qty-btn" onClick={() => setQty(q=>Math.max(1,q-1))}>−</button>
                    <span style={{ minWidth:'44px', textAlign:'center', fontWeight:700, fontSize:'16px', padding:'0 8px' }}>{qty}</span>
                    <button className="qty-btn" onClick={() => setQty(q=>q+1)}>+</button>
                  </div>
                  <span style={{ fontSize:'12px', color:'#888' }}>
                    Total: <strong style={{ color:'#0d6efd' }}>${(product.price*qty).toFixed(2)}</strong>
                  </span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="d-flex gap-3 mb-3">
                <button onClick={handleCart}
                  className={`btn flex-grow-1 fw-bold d-flex align-items-center justify-content-center gap-2 pdp-cta-btn ${addedAnim?'btn-success added-pulse':'btn-primary'}`}
                  style={{ borderRadius:'14px', padding:'14px', fontSize:'15px' }}>
                  {addedAnim
                    ? <><MdCheck size={20}/> Added!</>
                    : <><MdShoppingCart size={20}/> Add to Cart</>}
                </button>
                <button onClick={handleBuy}
                  className="btn flex-grow-1 fw-bold d-flex align-items-center justify-content-center gap-2 pdp-cta-btn"
                  style={{ borderRadius:'14px', padding:'14px', fontSize:'15px', background:'linear-gradient(135deg,#ff7c1c,#ff9a44)', border:'none', color:'white' }}>
                  <MdFlashOn size={20}/> Buy Now
                </button>
              </div>
              <button className="btn btn-outline-secondary w-100 d-flex align-items-center justify-content-center gap-2"
                      style={{ borderRadius:'14px', fontSize:'14px', padding:'10px' }}
                      onClick={() => toggleWishlist(product.id)}>
                {isWish ? <MdFavorite size={17} color="#0d6efd"/> : <MdFavoriteBorder size={17}/>}
                {isWish ? 'Saved to Wishlist' : 'Save to Wishlist'}
              </button>
            </div>

            {/* ── Column 3: Seller + Trust ── */}
            <div className="col-lg-3">
              {/* Seller box */}
              <div className="rounded-4 p-4 mb-3" style={{ background:'linear-gradient(145deg,#f8faff,#eef3ff)', border:'1px solid #e0eaff' }}>
                <div className="d-flex align-items-center gap-3 mb-3">
                  <div className="rounded-circle d-flex align-items-center justify-content-center fw-bold text-white"
                       style={{ width:'48px',height:'48px',background:'linear-gradient(135deg,#0d6efd,#0a58ca)',flexShrink:0,fontSize:'16px' }}>
                    TS
                  </div>
                  <div>
                    <div className="fw-bold text-dark" style={{ fontSize:'14px' }}>TopTech Store</div>
                    <div style={{ fontSize:'12px', color:'#0d6efd' }}>⭐ 98.7% positive</div>
                  </div>
                </div>
                <div className="d-flex gap-2 mb-3 flex-wrap">
                  {['Gold Seller','Ships Fast','Verified'].map(b => (
                    <span key={b} className="badge" style={{ background:'white', color:'#0d6efd', border:'1px solid #cde', fontSize:'11px', padding:'4px 10px', borderRadius:'20px' }}>{b}</span>
                  ))}
                </div>
                <button className="btn btn-primary w-100 btn-sm mb-2 fw-medium" style={{ borderRadius:'10px' }}>Contact Seller</button>
                <button className="btn btn-outline-secondary w-100 btn-sm fw-medium" style={{ borderRadius:'10px' }}>View Store</button>
              </div>

              {/* Trust badges */}
              <div className="rounded-4 p-4" style={{ background:'#fff', border:'1px solid #eee' }}>
                <div className="fw-bold mb-3 text-dark" style={{ fontSize:'14px' }}>🛡️ Buyer Protection</div>
                {[
                  { icon:<FaTruck color="#0d6efd" size={16}/>,     text:'Express delivery available' },
                  { icon:<FaUndo  color="#198754" size={16}/>,     text:'30-day free returns' },
                  { icon:<FaShieldAlt color="#6f42c1" size={16}/>, text:'Secure SSL payment' },
                  { icon:<FaBox color="#fd7e14" size={16}/>,       text:'Authentic products only' },
                  { icon:<MdVerified color="#0d6efd" size={18}/>,  text:'Verified seller badge' },
                ].map(({ icon, text },i) => (
                  <div key={i} className="d-flex align-items-center gap-2 py-2 trust-row" style={{ borderBottom:i<4?'1px solid #f5f5f5':'none' }}>
                    <div style={{ flexShrink:0 }}>{icon}</div>
                    <span style={{ fontSize:'12px', color:'#555' }}>{text}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* ══ TABS ══ */}
        <div className="bg-white rounded-4 shadow-sm mb-4 overflow-hidden pdp-card" style={{ border:'none' }}>
          <div className="d-flex border-bottom px-4" style={{ overflowX:'auto' }}>
            {[['description','📄 Description'],['specifications','📋 Specifications'],['reviews',`⭐ Reviews (${REVIEWS.length})`]].map(([key,label]) => (
              <button key={key} onClick={() => setTab(key)}
                      className={`tab-pill border-0 bg-transparent py-4 px-4 fw-semibold flex-shrink-0 ${tab===key?'tab-active':''}`}
                      style={{ fontSize:'14px', marginBottom:'-1px' }}>
                {label}
              </button>
            ))}
          </div>

          <div className="p-4 p-md-5">

            {/* ── DESCRIPTION ── */}
            {tab === 'description' && (
              <div className="tab-content-in">
                <p className="text-secondary lh-lg mb-4" style={{ fontSize:'16px', maxWidth:'800px' }}>{product.desc}</p>
                <div className="row g-3">
                  {[
                    { icon:'🏷️', label:'Brand',    val:product.brand },
                    { icon:'📦', label:'Category', val:product.category },
                    { icon:'🚚', label:'Shipping',  val:product.shipping },
                    { icon:'🛒', label:'Orders',    val:`${product.orders.toLocaleString()} sold` },
                    { icon:'⭐', label:'Rating',    val:`${avgR} / 5.0` },
                    { icon:'🔒', label:'Warranty',  val:'1 Year Manufacturer' },
                  ].map(({ icon, label, val }) => (
                    <div key={label} className="col-6 col-md-4 col-lg-2">
                      <div className="info-chip rounded-3 p-3 text-center h-100" style={{ background:'#f8faff', border:'1px solid #eef', transition:'all 0.2s' }}>
                        <div style={{ fontSize:'22px', marginBottom:'4px' }}>{icon}</div>
                        <div className="text-muted" style={{ fontSize:'11px', textTransform:'uppercase', letterSpacing:'0.5px' }}>{label}</div>
                        <div className="fw-bold text-dark mt-1" style={{ fontSize:'13px' }}>{val}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── SPECIFICATIONS ── */}
            {tab === 'specifications' && (
              <div className="tab-content-in row">
                <div className="col-md-8 col-lg-7">
                  <table className="table table-hover" style={{ fontSize:'14px' }}>
                    <tbody>
                      {[
                        ['Brand',product.brand],
                        ['Model',product.name.split(',')[0]],
                        ['Category',product.category],
                        ['Available Variants',product.sizes?.join(', ')||'—'],
                        ['Available Colors',product.colors?.join(', ')||'—'],
                        ['Rating',`${avgR} out of 5`],
                        ['Total Reviews',`${REVIEWS.length} customer reviews`],
                        ['Units Sold',`${product.orders.toLocaleString()}+`],
                        ['Shipping',product.shipping],
                        ['SKU',`SKU-${product.id.toString().padStart(6,'0')}`],
                        ['Warranty','12 months manufacturer warranty'],
                        ['Country of Origin','Imported'],
                      ].map(([k,v]) => (
                        <tr key={k}>
                          <td className="fw-semibold" style={{ width:'42%', background:'#f9f9fb', color:'#444' }}>{k}</td>
                          <td className="text-secondary">{v}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ── REVIEWS ── */}
            {tab === 'reviews' && (
              <div className="tab-content-in">
                <div className="row g-4 mb-5">
                  {/* Score */}
                  <div className="col-md-4 col-lg-3">
                    <div className="rounded-4 p-4 text-center h-100 d-flex flex-column align-items-center justify-content-center"
                         style={{ background:'linear-gradient(145deg,#f0f5ff,#e8f0fe)' }}>
                      <div className="fw-black mb-1" style={{ fontSize:'64px', lineHeight:1, color:'#0d6efd' }}>{avgR}</div>
                      <Stars rating={Number(avgR)} size={22} showNum={false}/>
                      <div className="text-muted mt-2" style={{ fontSize:'13px' }}>Based on {REVIEWS.length} reviews</div>
                    </div>
                  </div>
                  {/* Bars */}
                  <div className="col-md-8 col-lg-5 d-flex flex-column justify-content-center gap-3">
                    {ratingBars.map(({ s, count, pct }) => (
                      <div key={s} className="d-flex align-items-center gap-3">
                        <span className="text-muted fw-medium" style={{ fontSize:'13px', minWidth:'8px' }}>{s}</span>
                        <FaStar size={13} color="#f5a623"/>
                        <div className="flex-grow-1 rounded-pill overflow-hidden" style={{ height:'10px', background:'#eee' }}>
                          <div className="rating-bar-fill" style={{ width:`${pct}%`, height:'100%', background:'linear-gradient(90deg,#f5a623,#f7c35f)', borderRadius:'999px', transition:'width 0.8s ease' }}/>
                        </div>
                        <span className="text-muted" style={{ fontSize:'12px', minWidth:'20px' }}>{count}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Review cards */}
                <div className="d-flex flex-column gap-3 mb-5">
                  {REVIEWS.map((r,idx) => (
                    <div key={r.id} className="review-card rounded-4 p-4" style={{ background:'#fafbff', border:'1px solid #eef', animationDelay:`${idx*0.06}s` }}>
                      <div className="d-flex justify-content-between align-items-start mb-3">
                        <div className="d-flex align-items-center gap-3">
                          <div className="rounded-circle d-flex align-items-center justify-content-center fw-bold text-white flex-shrink-0"
                               style={{ width:'44px',height:'44px',background:r.color,fontSize:'14px',letterSpacing:'-0.5px' }}>
                            {r.initials}
                          </div>
                          <div>
                            <div className="d-flex align-items-center gap-2">
                              <span className="fw-bold text-dark" style={{ fontSize:'15px' }}>{r.user}</span>
                              {r.verified && <span className="badge" style={{ background:'#e6f9ee',color:'#198754',fontSize:'10px',padding:'3px 8px',borderRadius:'20px' }}>✓ Verified</span>}
                            </div>
                            <div className="text-muted" style={{ fontSize:'12px' }}>{r.date}</div>
                          </div>
                        </div>
                        <Stars rating={r.rating} size={14} showNum={false}/>
                      </div>
                      <div className="fw-semibold text-dark mb-2" style={{ fontSize:'15px' }}>{r.title}</div>
                      <p className="text-secondary lh-base mb-3" style={{ fontSize:'14px' }}>{r.text}</p>
                      <div className="d-flex align-items-center gap-2">
                        <span style={{ fontSize:'12px', color:'#888' }}>Helpful?</span>
                        <button
                          className={`btn btn-sm px-3 py-1 helpful-btn ${helpfulIds.includes(r.id)?'helpful-active':''}`}
                          style={{ fontSize:'12px', borderRadius:'20px' }}
                          onClick={() => toggleHelpful(r.id)}>
                          👍 {helpfulIds.includes(r.id) ? r.helpful+1 : r.helpful}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Write review */}
                <div className="rounded-4 p-4 p-md-5" style={{ background:'linear-gradient(145deg,#f8faff,#f0f4ff)', border:'1px solid #e0eaff' }}>
                  <h5 className="fw-bold text-dark mb-4">Write a Review</h5>
                  <div className="mb-3">
                    <label className="form-label fw-semibold" style={{ fontSize:'13px' }}>Your Rating *</label>
                    <div className="d-flex gap-2">
                      {[1,2,3,4,5].map(s => (
                        <FaStar key={s} size={28} color="#f5a623" style={{ cursor:'pointer', transition:'transform 0.15s' }}
                          onMouseEnter={e=>e.target.style.transform='scale(1.3)'}
                          onMouseLeave={e=>e.target.style.transform='scale(1)'}/>
                      ))}
                    </div>
                  </div>
                  <div className="row g-3 mb-3">
                    <div className="col-md-6">
                      <input type="text" className="form-control review-input" placeholder="Your name"/>
                    </div>
                    <div className="col-md-6">
                      <input type="text" className="form-control review-input" placeholder="Review title"/>
                    </div>
                  </div>
                  <textarea className="form-control review-input mb-3" rows={4} placeholder="Tell others about your experience with this product..."></textarea>
                  <button className="btn btn-primary fw-bold px-5 py-2" style={{ borderRadius:'12px', fontSize:'14px' }}>Submit Review</button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ══ RELATED PRODUCTS ══ */}
        {related.length > 0 && (
          <div className="mb-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <h5 className="fw-bold text-dark mb-0">Related Products</h5>
                <p className="text-muted mb-0" style={{ fontSize:'13px' }}>More from {product.category}</p>
              </div>
              <Link to={`/listing?category=${encodeURIComponent(product.category)}`}
                    className="btn btn-outline-primary btn-sm fw-semibold px-4" style={{ borderRadius:'20px', fontSize:'13px' }}>
                See All →
              </Link>
            </div>
            <div className="row g-3">
              {related.map((p,idx) => (
                <div key={p.id} className="col-6 col-md-4 col-lg-3" style={{ animationDelay:`${idx*0.07}s` }}>
                  <Link to={`/product/${p.id}`} className="text-decoration-none">
                    <div className="bg-white rounded-4 border-0 shadow-sm rel-card h-100 d-flex flex-column overflow-hidden">
                      <div className="d-flex align-items-center justify-content-center p-4" style={{ height:'180px', background:'linear-gradient(145deg,#f8f9ff,#f0f2ff)' }}>
                        <img src={getAssetPath(p.img)} alt={p.name} className="rel-img" style={{ maxHeight:'150px', maxWidth:'100%', objectFit:'contain' }}/>
                      </div>
                      <div className="p-3 flex-grow-1 d-flex flex-column">
                        <Stars rating={p.rating} size={12}/>
                        <p className="text-dark fw-medium mt-2 mb-2 lh-sm rel-name"
                           style={{ fontSize:'13px', display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical', overflow:'hidden' }}>
                          {p.name}
                        </p>
                        <div className="mt-auto d-flex align-items-baseline gap-2">
                          <span className="fw-bold text-dark" style={{ fontSize:'16px' }}>${p.price.toFixed(2)}</span>
                          <del className="text-muted" style={{ fontSize:'11px' }}>${p.oldPrice.toFixed(2)}</del>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      <style>{`
        /* Page entrance */
        .pdp-root { opacity:0; transform:translateY(12px); transition:all 0.45s cubic-bezier(0.25,0.8,0.25,1); }
        .pdp-mounted { opacity:1; transform:translateY(0); }
        .pdp-card { animation:fadeSlideUp 0.5s ease-out both; }
        @keyframes fadeSlideUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }

        /* Main image */
        .main-img-wrap { cursor:zoom-in; }
        .main-pdp-img { transition:transform 0.5s cubic-bezier(0.25,0.8,0.25,1); }
        .main-img-wrap:hover .main-pdp-img { transform:scale(1.06); }

        /* FABs */
        .wish-fab,.share-fab { background:white; border:none; border-radius:50%; width:46px; height:46px; display:flex; align-items:center; justify-content:center; box-shadow:0 4px 14px rgba(0,0,0,0.12); cursor:pointer; transition:all 0.25s; }
        .wish-fab:hover,.share-fab:hover { transform:scale(1.12); box-shadow:0 6px 20px rgba(0,0,0,0.18); }

        /* Color chips */
        .color-chip { padding:7px 16px; border:2px solid #e0e0e0; border-radius:25px; background:white; font-size:12px; cursor:pointer; transition:all 0.2s; color:#555; font-weight:500; display:flex; align-items:center; }
        .color-chip:hover { border-color:#0d6efd; color:#0d6efd; }
        .color-chip-active { border-color:#0d6efd !important; background:#0d6efd !important; color:white !important; }

        /* Size select */
        .size-select:focus { border-color:#0d6efd !important; box-shadow:0 0 0 3px rgba(13,110,253,0.12) !important; outline:none; }

        /* Qty */
        .qty-btn { border:none; background:transparent; padding:10px 18px; font-size:20px; font-weight:700; color:#444; cursor:pointer; transition:all 0.15s; }
        .qty-btn:hover { background:#f0f4ff; color:#0d6efd; }

        /* CTA */
        .pdp-cta-btn { transition:all 0.25s cubic-bezier(0.175,0.885,0.32,1.275); }
        .pdp-cta-btn:hover { transform:translateY(-3px); box-shadow:0 8px 20px rgba(0,0,0,0.2) !important; }
        .added-pulse { animation:addedPulse 0.4s ease; }
        @keyframes addedPulse { 0%,100% { transform:scale(1); } 50% { transform:scale(1.05); } }

        /* Tabs */
        .tab-pill { color:#888; border-bottom:3px solid transparent; transition:all 0.2s; white-space:nowrap; }
        .tab-pill:hover { color:#0d6efd; }
        .tab-active { color:#0d6efd !important; border-bottom-color:#0d6efd !important; }
        .tab-content-in { animation:fadeIn 0.3s ease; }
        @keyframes fadeIn { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }

        /* Info chips */
        .info-chip:hover { transform:translateY(-3px); box-shadow:0 6px 16px rgba(13,110,253,0.12); border-color:#cde !important; }

        /* Review cards */
        .review-card { animation:fadeSlideUp 0.4s ease-out both; }
        .helpful-btn { border:1.5px solid #e0e0e0; background:white; color:#666; transition:all 0.2s; }
        .helpful-btn:hover { border-color:#0d6efd; color:#0d6efd; }
        .helpful-active { border-color:#0d6efd !important; background:#e8f0fe !important; color:#0d6efd !important; font-weight:600; }

        /* Review input */
        .review-input { border:2px solid #e0e0e0; border-radius:10px; font-size:14px; padding:12px 16px; transition:border-color 0.2s; }
        .review-input:focus { border-color:#0d6efd; box-shadow:0 0 0 3px rgba(13,110,253,0.1); }

        /* Related */
        .rel-card { transition:all 0.28s cubic-bezier(0.25,0.8,0.25,1); border:1.5px solid #f0f0f0 !important; }
        .rel-card:hover { transform:translateY(-6px); box-shadow:0 14px 30px rgba(0,0,0,0.1) !important; border-color:#0d6efd !important; }
        .rel-img { transition:transform 0.35s ease; }
        .rel-card:hover .rel-img { transform:scale(1.08); }
        .rel-name { transition:color 0.2s; }
        .rel-card:hover .rel-name { color:#0d6efd; }

        /* Back button */
        .back-btn { transition:all 0.2s; }
        .back-btn:hover { background:#e8f0fe; border-color:#0d6efd; color:#0d6efd; }

        /* Trust row hover */
        .trust-row { transition:background 0.15s; border-radius:8px; padding:8px !important; margin:-4px; }
        .trust-row:hover { background:#f0f4ff; }

        .cursor-pointer { cursor:pointer; }
      `}</style>
    </div>
  );
};

export default ProductDetailPage;