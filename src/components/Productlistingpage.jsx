import React, { useState, useEffect } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import {
  MdFavoriteBorder, MdFavorite, MdList, MdGridOn, MdClose,
  MdKeyboardArrowDown, MdKeyboardArrowUp, MdShoppingCart, MdFlashOn
} from 'react-icons/md';
import { FaStar, FaStarHalfAlt, FaRegStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { useCart, ALL_PRODUCTS } from '../context/CartContext';

const getAssetPath = (f) => { try { return new URL(`../assets/${f}`, import.meta.url).href; } catch { return ''; } };

const CATEGORIES = ['Mobile accessory','Electronics','Smartphones','Computer and tech','Wearables','Audio','Clothes and wear','Home interiors'];
const BRANDS     = ['Samsung','Apple','Huawei','Pocco','Lenovo','Canon','Sony','Dell'];
const FEATURES   = ['Metallic','Plastic cover','8GB Ram','Super power','Large Memory'];

const StarRating = ({ rating }) => {
  const n = Math.min(5, Math.max(0, rating));
  const full = Math.floor(n), half = n%1>=0.5, empty = 5-full-(half?1:0);
  return (
    <span className="d-inline-flex align-items-center gap-1">
      {[...Array(full)].map((_,i)  => <FaStar        key={`f${i}`} size={12} color="#f5a623"/>)}
      {half &&                          <FaStarHalfAlt              size={12} color="#f5a623"/>}
      {[...Array(empty)].map((_,i) => <FaRegStar      key={`e${i}`} size={12} color="#d0d0d0"/>)}
      <span style={{ fontSize:'12px', color:'#888' }}>{rating}</span>
    </span>
  );
};

const FilterSection = ({ title, children, defaultOpen=true }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-top pt-3 pb-1 mb-1">
      <div className="d-flex justify-content-between align-items-center mb-2 cursor-pointer" onClick={() => setOpen(!open)}>
        <h6 className="fw-bold mb-0" style={{ fontSize:'14px', color:'#1c1c1c' }}>{title}</h6>
        {open ? <MdKeyboardArrowUp size={20} color="#888"/> : <MdKeyboardArrowDown size={20} color="#888"/>}
      </div>
      {open && children}
    </div>
  );
};

const ProductListingPage = () => {
  const [searchParams]   = useSearchParams();
  const navigate         = useNavigate();
  const { addToCart, toggleWishlist, wishlist } = useCart();
  const urlCat           = searchParams.get('category') || 'Mobile accessory';

  const [activeCat,      setActiveCat]      = useState(urlCat);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedFeats,  setSelectedFeats]  = useState([]);
  const [tags,           setTags]           = useState(['Samsung','Apple','Poco','Metallic','4 star','3 star']);
  const [viewMode,       setViewMode]       = useState('grid');
  const [currentPage,    setCurrentPage]    = useState(1);
  const [perPage,        setPerPage]        = useState(9);
  const [verifiedOnly,   setVerifiedOnly]   = useState(true);
  const [sortBy,         setSortBy]         = useState('Featured');

  // Sync with URL param changes
  useEffect(() => {
    const cat = searchParams.get('category') || 'Mobile accessory';
    setActiveCat(cat);
    setCurrentPage(1);
  }, [searchParams]);

  const toggleBrand = b  => setSelectedBrands(p => p.includes(b)  ? p.filter(x=>x!==b)  : [...p,b]);
  const toggleFeat  = f  => setSelectedFeats (p => p.includes(f)  ? p.filter(x=>x!==f)  : [...p,f]);
  const removeTag   = t  => setTags(p => p.filter(x => x !== t));
  const clearFilters = () => { setTags([]); setSelectedBrands([]); setSelectedFeats([]); };
  const selectCat   = c  => { setActiveCat(c); setCurrentPage(1); navigate(`/listing?category=${encodeURIComponent(c)}`); };

  let filtered = ALL_PRODUCTS.filter(p =>
    (!activeCat || p.category === activeCat) &&
    (selectedBrands.length===0 || selectedBrands.includes(p.brand)) &&
    (selectedFeats.length===0  || selectedFeats.includes(p.feature))
  );
  if (sortBy==='Price: Low–High')  filtered=[...filtered].sort((a,b)=>a.price-b.price);
  if (sortBy==='Price: High–Low')  filtered=[...filtered].sort((a,b)=>b.price-a.price);
  if (sortBy==='Top Rated')        filtered=[...filtered].sort((a,b)=>b.rating-a.rating);

  const totalPages = Math.max(1, Math.ceil(filtered.length/perPage));
  const pageSlice  = filtered.slice((currentPage-1)*perPage, currentPage*perPage);

  return (
    <div style={{ background:'#f7f8fa', minHeight:'100vh' }}>
      <div className="container-fluid px-4 px-md-5 py-4">

        {/* Breadcrumb */}
        <nav className="mb-4">
          <ol className="breadcrumb mb-0" style={{ fontSize:'13px' }}>
            {['Home','Clothings',"Men's wear",activeCat].map((c,i,arr) => (
              <li key={c} className={`breadcrumb-item${i===arr.length-1?' active fw-medium text-dark':''}`}>
                {i<arr.length-1 ? <Link to="/" className="text-primary text-decoration-none">{c}</Link> : c}
              </li>
            ))}
          </ol>
        </nav>

        <div className="row g-4">

          {/* ── SIDEBAR ── */}
          <div className="col-lg-3 d-none d-lg-block">
            <div className="bg-white rounded-3 border p-3" style={{ boxShadow:'0 1px 6px rgba(0,0,0,0.06)' }}>
              <FilterSection title="Category">
                {CATEGORIES.map(cat => (
                  <div key={cat} onClick={() => selectCat(cat)}
                       className={`sidebar-cat py-1 px-2 rounded cursor-pointer d-flex justify-content-between align-items-center ${activeCat===cat?'active-cat':''}`}
                       style={{ fontSize:'13px', marginBottom:'2px' }}>
                    <span>{cat}</span>
                    <MdKeyboardArrowDown size={14} color="#bbb"/>
                  </div>
                ))}
                <a href="#" className="text-primary text-decoration-none fw-medium d-block mt-2" style={{ fontSize:'13px' }}>See all</a>
              </FilterSection>

              <FilterSection title="Brands">
                {BRANDS.map(b => (
                  <div key={b} className="form-check mb-2">
                    <input className="form-check-input" type="checkbox" id={`b-${b}`}
                      checked={selectedBrands.includes(b)} onChange={()=>toggleBrand(b)}/>
                    <label className="form-check-label cursor-pointer" htmlFor={`b-${b}`}
                      style={{ fontSize:'13px', color:'#444' }}>{b}</label>
                  </div>
                ))}
                <a href="#" className="text-primary text-decoration-none fw-medium" style={{ fontSize:'13px' }}>See all</a>
              </FilterSection>

              <FilterSection title="Features">
                {FEATURES.map(f => (
                  <div key={f} className="form-check mb-2">
                    <input className="form-check-input" type="checkbox" id={`f-${f}`}
                      checked={selectedFeats.includes(f)} onChange={()=>toggleFeat(f)}/>
                    <label className="form-check-label cursor-pointer" htmlFor={`f-${f}`}
                      style={{ fontSize:'13px', color:'#444' }}>{f}</label>
                  </div>
                ))}
                <a href="#" className="text-primary text-decoration-none fw-medium" style={{ fontSize:'13px' }}>See all</a>
              </FilterSection>

              {['Price range','Condition','Ratings','Manufacturer'].map(t => (
                <FilterSection key={t} title={t} defaultOpen={false}>
                  <p className="text-muted small mb-1">No options available</p>
                </FilterSection>
              ))}
            </div>
          </div>

          {/* ── MAIN ── */}
          <div className="col-12 col-lg-9">

            {/* Header bar */}
            <div className="bg-white rounded-3 border p-3 mb-3 d-flex flex-wrap justify-content-between align-items-center gap-2"
                 style={{ boxShadow:'0 1px 4px rgba(0,0,0,0.06)' }}>
              <div style={{ fontSize:'14px' }}>
                <span className="text-muted">{filtered.length.toLocaleString()} items in </span>
                <span className="fw-bold text-dark">{activeCat}</span>
              </div>
              <div className="d-flex align-items-center gap-3 flex-wrap">
                <div className="form-check mb-0">
                  <input className="form-check-input" type="checkbox" id="verified"
                    checked={verifiedOnly} onChange={()=>setVerifiedOnly(!verifiedOnly)}/>
                  <label className="form-check-label" htmlFor="verified" style={{ fontSize:'13px' }}>Verified only</label>
                </div>
                <select className="form-select form-select-sm border-0 bg-light fw-medium"
                  style={{ width:'145px', fontSize:'13px' }}
                  value={sortBy} onChange={e=>setSortBy(e.target.value)}>
                  <option>Featured</option>
                  <option>Price: Low–High</option>
                  <option>Price: High–Low</option>
                  <option>Top Rated</option>
                </select>
                <div className="d-flex border rounded overflow-hidden">
                  <button className={`btn btn-sm px-2 border-0 ${viewMode==='grid'?'btn-primary':'btn-light'}`}
                    onClick={()=>setViewMode('grid')}><MdGridOn size={18}/></button>
                  <button className={`btn btn-sm px-2 border-0 ${viewMode==='list'?'btn-primary':'btn-light'}`}
                    onClick={()=>setViewMode('list')}><MdList size={18}/></button>
                </div>
              </div>
            </div>

            {/* Active tags */}
            {tags.length > 0 && (
              <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
                {tags.map(tag => (
                  <span key={tag} className="filter-pill d-inline-flex align-items-center gap-1 px-3 py-1 rounded border bg-white"
                    style={{ fontSize:'13px', color:'#333' }}>
                    {tag}
                    <MdClose size={15} className="cursor-pointer ms-1" style={{ color:'#999' }} onClick={()=>removeTag(tag)}/>
                  </span>
                ))}
                <button className="btn btn-link btn-sm p-0 text-primary fw-medium text-decoration-none"
                  style={{ fontSize:'13px' }} onClick={clearFilters}>Clear all filter</button>
              </div>
            )}

            {pageSlice.length===0 && (
              <div className="bg-white rounded-3 border p-5 text-center">
                <p className="text-muted mb-0">No products found. Try selecting a different category or clearing filters.</p>
              </div>
            )}

            {/* ── GRID ── */}
            {viewMode==='grid' && pageSlice.length>0 && (
              <div className="row g-3">
                {pageSlice.map(p => (
                  <div key={p.id} className="col-6 col-md-4">
                    <div className="bg-white border rounded-3 h-100 product-card d-flex flex-column">

                      {/* Image */}
                      <Link to={`/product/${p.id}`} className="text-decoration-none">
                        <div className="d-flex justify-content-center align-items-center p-3"
                             style={{ height:'190px', background:'#fafafa', borderRadius:'12px 12px 0 0', overflow:'hidden' }}>
                          <img src={getAssetPath(p.img)} alt={p.name} className="pc-img"
                               style={{ maxHeight:'165px', maxWidth:'100%', objectFit:'contain' }}/>
                        </div>
                      </Link>

                      <div className="p-3 d-flex flex-column flex-grow-1">
                        {/* Price + wishlist */}
                        <div className="d-flex justify-content-between align-items-center mb-1">
                          <div>
                            <span className="fw-bold text-dark" style={{ fontSize:'16px' }}>${p.price.toFixed(2)}</span>
                            <del className="text-muted ms-2" style={{ fontSize:'12px' }}>${p.oldPrice.toFixed(2)}</del>
                          </div>
                          <button className="wish-btn" onClick={()=>toggleWishlist(p.id)}>
                            {wishlist.includes(p.id)
                              ? <MdFavorite size={16} color="#0d6efd"/>
                              : <MdFavoriteBorder size={16} color="#0d6efd"/>}
                          </button>
                        </div>
                        <div className="mb-1"><StarRating rating={p.rating}/></div>
                        <Link to={`/product/${p.id}`} className="text-decoration-none flex-grow-1">
                          <p className="text-dark mb-3 lh-sm"
                             style={{ fontSize:'13px', display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical', overflow:'hidden' }}>
                            {p.name}
                          </p>
                        </Link>

                        {/* Action buttons */}
                        <div className="d-flex gap-2">
                          <button
                            className="btn btn-primary btn-sm flex-grow-1 d-flex align-items-center justify-content-center gap-1 action-btn"
                            onClick={() => addToCart(p, 1, p.sizes?.[0])}>
                            <MdShoppingCart size={14}/> Cart
                          </button>
                          <button
                            className="btn btn-sm flex-grow-1 d-flex align-items-center justify-content-center gap-1 action-btn order-btn"
                            onClick={() => { addToCart(p, 1, p.sizes?.[0]); navigate('/cart'); }}>
                            <MdFlashOn size={14}/> Order
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* ── LIST ── */}
            {viewMode==='list' && pageSlice.length>0 && (
              <div className="d-flex flex-column gap-3">
                {pageSlice.map(p => (
                  <div key={p.id} className="bg-white border rounded-3 list-card d-flex overflow-hidden">
                    <Link to={`/product/${p.id}`} className="text-decoration-none d-flex align-items-center justify-content-center flex-shrink-0 p-3"
                         style={{ width:'180px', background:'#fafafa', borderRight:'1px solid #eee' }}>
                      <img src={getAssetPath(p.img)} alt={p.name}
                           style={{ maxHeight:'130px', maxWidth:'100%', objectFit:'contain' }}/>
                    </Link>
                    <div className="p-3 flex-grow-1">
                      <Link to={`/product/${p.id}`} className="text-decoration-none">
                        <h6 className="fw-bold text-dark mb-1" style={{ fontSize:'15px' }}>{p.name}</h6>
                      </Link>
                      <div className="mb-1">
                        <span className="fw-bold" style={{ fontSize:'17px' }}>${p.price.toFixed(2)}</span>
                        <del className="text-muted ms-2" style={{ fontSize:'12px' }}>${p.oldPrice.toFixed(2)}</del>
                      </div>
                      <StarRating rating={p.rating}/>
                      <div className="text-muted mt-1" style={{ fontSize:'12px' }}>
                        {p.orders} orders · <span className="text-success fw-medium">{p.shipping}</span>
                      </div>
                    </div>
                    <div className="p-3 d-flex flex-column justify-content-center gap-2 flex-shrink-0" style={{ minWidth:'130px' }}>
                      <button className="btn btn-primary btn-sm fw-medium d-flex align-items-center justify-content-center gap-1 action-btn"
                        onClick={() => addToCart(p, 1, p.sizes?.[0])}>
                        <MdShoppingCart size={14}/> Add to Cart
                      </button>
                      <button className="btn btn-sm fw-medium d-flex align-items-center justify-content-center gap-1 action-btn order-btn"
                        onClick={() => { addToCart(p, 1, p.sizes?.[0]); navigate('/cart'); }}>
                        <MdFlashOn size={14}/> Order Now
                      </button>
                      <Link to={`/product/${p.id}`}>
                        <button className="btn btn-outline-secondary btn-sm w-100" style={{ fontSize:'12px' }}>View Details</button>
                      </Link>
                      <button className="wish-btn mx-auto" onClick={()=>toggleWishlist(p.id)}>
                        {wishlist.includes(p.id) ? <MdFavorite size={16} color="#0d6efd"/> : <MdFavoriteBorder size={16} color="#0d6efd"/>}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* ── PAGINATION ── */}
            {filtered.length>0 && (
              <div className="d-flex justify-content-end align-items-center gap-3 mt-4 flex-wrap">
                <div className="d-flex align-items-center gap-2">
                  <span className="text-muted" style={{ fontSize:'13px' }}>Show</span>
                  <select className="form-select form-select-sm" style={{ width:'72px', fontSize:'13px' }}
                    value={perPage} onChange={e=>{ setPerPage(Number(e.target.value)); setCurrentPage(1); }}>
                    <option value={9}>9</option>
                    <option value={12}>12</option>
                    <option value={6}>6</option>
                  </select>
                </div>
                <nav>
                  <ul className="pagination pagination-sm mb-0 gap-1">
                    <li className={`page-item ${currentPage===1?'disabled':''}`}>
                      <button className="page-link rounded border" style={{ fontSize:'13px' }}
                        onClick={()=>setCurrentPage(p=>Math.max(1,p-1))}><FaChevronLeft size={10}/></button>
                    </li>
                    {[...Array(totalPages)].map((_,i) => (
                      <li key={i} className={`page-item ${currentPage===i+1?'active':''}`}>
                        <button className="page-link rounded border" style={{ fontSize:'13px', minWidth:'34px' }}
                          onClick={()=>setCurrentPage(i+1)}>{i+1}</button>
                      </li>
                    ))}
                    <li className={`page-item ${currentPage===totalPages?'disabled':''}`}>
                      <button className="page-link rounded border" style={{ fontSize:'13px' }}
                        onClick={()=>setCurrentPage(p=>Math.min(totalPages,p+1))}><FaChevronRight size={10}/></button>
                    </li>
                  </ul>
                </nav>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .cursor-pointer{cursor:pointer;}
        .sidebar-cat{color:#555;transition:all 0.18s;}
        .sidebar-cat:hover{background:#f0f4ff;color:#0d6efd;}
        .active-cat{background:#e8f0fe;color:#0d6efd!important;font-weight:600;}
        .product-card{border-color:#e8eaed!important;transition:all 0.25s ease;cursor:pointer;}
        .product-card:hover{transform:translateY(-5px);box-shadow:0 8px 24px rgba(0,0,0,0.11)!important;border-color:#0d6efd!important;}
        .pc-img{transition:transform 0.35s cubic-bezier(0.175,0.885,0.32,1.275);}
        .product-card:hover .pc-img{transform:scale(1.07);}
        .list-card{border-color:#e8eaed!important;transition:all 0.22s ease;}
        .list-card:hover{border-color:#0d6efd!important;box-shadow:0 4px 16px rgba(0,0,0,0.09)!important;}
        .wish-btn{background:transparent;border:1.5px solid #0d6efd;border-radius:50%;width:30px;height:30px;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all 0.2s;flex-shrink:0;}
        .wish-btn:hover{background:#e8f0fe;transform:scale(1.12);}
        .action-btn{border-radius:6px;font-size:12px;transition:all 0.2s ease;}
        .action-btn:hover{transform:translateY(-1px);box-shadow:0 3px 8px rgba(0,0,0,0.15);}
        .order-btn{background:#ff7c1c;border:none;color:white;}
        .order-btn:hover{background:#e56a10!important;color:white!important;}
        .filter-pill{cursor:default;transition:background 0.15s;}
        .filter-pill:hover{background:#f0f0f0!important;}
        .form-check-input:checked{background-color:#0d6efd;border-color:#0d6efd;}
        .page-item.active .page-link{background-color:#0d6efd;color:#fff;border-color:#0d6efd;}
        .page-link{color:#555;}
        .page-link:hover{background:#f0f4ff;color:#0d6efd;}
      `}</style>
    </div>
  );
};

export default ProductListingPage;