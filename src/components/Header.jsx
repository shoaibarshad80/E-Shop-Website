import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MdPerson, MdMessage, MdFavorite, MdShoppingCart, MdSearch, MdClose } from 'react-icons/md';
import { BsList } from 'react-icons/bs';
import { useCart } from '../context/CartContext';

const Header = () => {
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const [searchQuery,      setSearchQuery]      = useState('');
  const [selectedSearchCat,setSelectedSearchCat]= useState('All category');
  const [selectedLang,     setSelectedLang]     = useState({ label:'English, USD', flag:'https://flagcdn.com/w20/us.png' });
  const [selectedShip,     setSelectedShip]     = useState({ name:'Germany',       flag:'https://flagcdn.com/w20/de.png' });

  const searchCategories = ['All category','Electronics','Smartphones','Modern tech','Health & Beauty','Home & Garden','Automobiles','Sports & Outdoors','Toys & Hobbies','Fashion & Apparel'];
  const languageOptions  = [
    { label:'English, USD', flag:'https://flagcdn.com/w20/us.png' },
    { label:'English, GBP', flag:'https://flagcdn.com/w20/gb.png' },
    { label:'Arabic, AED',  flag:'https://flagcdn.com/w20/ae.png' },
    { label:'German, EUR',  flag:'https://flagcdn.com/w20/de.png' },
    { label:'French, EUR',  flag:'https://flagcdn.com/w20/fr.png' },
    { label:'Japanese, JPY',flag:'https://flagcdn.com/w20/jp.png' },
    { label:'Australian, AUD',flag:'https://flagcdn.com/w20/au.png' },
  ];
  const shippingOptions  = [
    { name:'Germany',       flag:'https://flagcdn.com/w20/de.png' },
    { name:'USA',           flag:'https://flagcdn.com/w20/us.png' },
    { name:'UAE',           flag:'https://flagcdn.com/w20/ae.png' },
    { name:'United Kingdom',flag:'https://flagcdn.com/w20/gb.png' },
    { name:'France',        flag:'https://flagcdn.com/w20/fr.png' },
    { name:'Japan',         flag:'https://flagcdn.com/w20/jp.png' },
    { name:'Australia',     flag:'https://flagcdn.com/w20/au.png' },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      const cat = selectedSearchCat === 'All category' ? '' : selectedSearchCat;
      navigate(`/listing${cat ? `?category=${encodeURIComponent(cat)}` : ''}`);
    }
  };

  return (
    <>
      <div className="header-spacer"></div>

      <header className="fixed-top bg-white border-bottom shadow-sm slide-down-anim" style={{ zIndex:1030 }}>

        {/* ── TOP BAR ── */}
        <div className="container-fluid px-4 px-xl-5 py-2 py-lg-3">
          <div className="d-flex align-items-center justify-content-between gap-3">

            {/* LOGO */}
            <Link to="/" className="text-decoration-none d-flex align-items-center flex-shrink-0 logo-hover">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQzTqf4PP114GWttWIg40iuC5fec3-4dA11w&s"
                   alt="Logo" style={{ width:'38px' }} className="me-2 rounded-1"/>
              <span className="fs-3 fw-bold text-primary d-none d-sm-inline">E-Shop</span>
            </Link>

            {/* SEARCH BAR */}
            <form className="input-group border rounded-2 flex-grow-1 mx-lg-4 search-hover border-primary"
                  style={{ maxWidth:'700px' }} onSubmit={handleSearch}>
              <input
                type="text"
                className="form-control border-0 shadow-none px-3"
                placeholder="Search for items..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button type="button" className="btn btn-light border-0 shadow-none px-2"
                  onClick={() => setSearchQuery('')}>
                  <MdClose size={16} color="#999"/>
                </button>
              )}
              <div className="dropdown d-none d-md-block border-start border-primary">
                <button type="button" className="btn btn-light dropdown-toggle border-0 rounded-0 shadow-none text-truncate dropdown-btn-hover"
                  style={{ width:'140px', backgroundColor:'#f8f9fa' }} data-bs-toggle="dropdown">
                  {selectedSearchCat}
                </button>
                <ul className="dropdown-menu dropdown-fade shadow border-0 mt-1">
                  {searchCategories.map((cat,i) => (
                    <li key={i}>
                      <button type="button" className="dropdown-item small py-2 item-hover"
                        onClick={() => setSelectedSearchCat(cat)}>{cat}</button>
                    </li>
                  ))}
                </ul>
              </div>
              <button type="submit" className="btn btn-primary px-lg-4 fw-medium search-btn-hover d-flex align-items-center gap-1">
                <MdSearch size={18}/><span className="d-none d-md-inline">Search</span>
              </button>
            </form>

            {/* DESKTOP ACTIONS */}
            <div className="d-none d-lg-flex gap-4 align-items-center">
              {[
                { icon:<MdPerson/>,      label:'Profile', to:'/listing' },
                { icon:<MdMessage/>,     label:'Message', to:'/' },
                { icon:<MdFavorite/>,    label:'Orders',  to:'/' },
              ].map((item,idx) => (
                <Link key={idx} to={item.to} className="text-center cursor-pointer nav-icon-item text-decoration-none">
                  <span className="fs-4 d-block text-secondary icon-part">{item.icon}</span>
                  <span className="small text-secondary fw-medium text-part" style={{ fontSize:'12px' }}>{item.label}</span>
                </Link>
              ))}

              {/* Cart with badge */}
              <Link to="/cart" className="text-center cursor-pointer nav-icon-item text-decoration-none position-relative">
                <span className="fs-4 d-block text-secondary icon-part">
                  <MdShoppingCart/>
                  {cartCount > 0 && (
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                      style={{ fontSize:'10px', transform:'translate(-50%, -30%)' }}>
                      {cartCount > 99 ? '99+' : cartCount}
                    </span>
                  )}
                </span>
                <span className="small text-secondary fw-medium text-part" style={{ fontSize:'12px' }}>My cart</span>
              </Link>
            </div>

            {/* MOBILE MENU */}
            <div className="d-lg-none d-flex align-items-center gap-2">
              <Link to="/cart" className="position-relative">
                <MdShoppingCart size={26} color="#555"/>
                {cartCount > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                    style={{ fontSize:'9px', transform:'translate(-50%,-30%)' }}>
                    {cartCount}
                  </span>
                )}
              </Link>
              <div className="dropdown">
                <button className="btn btn-light border" data-bs-toggle="dropdown">☰</button>
                <ul className="dropdown-menu dropdown-menu-end dropdown-fade shadow p-2 mt-2" style={{ width:'220px' }}>
                  <li><Link className="dropdown-item py-2 item-hover" to="/"><MdPerson className="me-2"/> Profile</Link></li>
                  <li><Link className="dropdown-item py-2 item-hover" to="/cart"><MdShoppingCart className="me-2"/> My Cart</Link></li>
                  <hr className="dropdown-divider"/>
                  <li><Link className="dropdown-item py-2 item-hover" to="/listing">All Products</Link></li>
                </ul>
              </div>
            </div>

          </div>
        </div>

        {/* ── SECONDARY NAV ── */}
        <div className="d-none d-lg-block border-top">
          <div className="container-fluid px-4 px-xl-5 py-2 d-flex justify-content-between align-items-center">
            <nav className="d-flex gap-4 align-items-center">
              <Link to="/listing" className="text-decoration-none text-dark fw-bold small d-flex align-items-center all-category-hover">
                <BsList className="fs-5 me-2"/> All category
              </Link>
              {[
                { label:'Hot offers',  cat:'Electronics' },
                { label:'Gift boxes',  cat:'Home interiors' },
                { label:'Projects',    cat:'Computer and tech' },
                { label:'Menu items',  cat:'Smartphones' },
              ].map(({ label, cat }) => (
                <Link key={label} to={`/listing?category=${encodeURIComponent(cat)}`}
                  className="text-decoration-none text-dark small fw-medium nav-link-hover relative-underline">
                  {label}
                </Link>
              ))}
            </nav>

            <div className="d-flex gap-4">
              <div className="dropdown">
                <span className="small fw-medium cursor-pointer dropdown-toggle nav-link-hover d-flex align-items-center" data-bs-toggle="dropdown">
                  <img src={selectedLang.flag} className="me-2 rounded-1" style={{ width:'18px' }} alt=""/> {selectedLang.label}
                </span>
                <ul className="dropdown-menu dropdown-menu-end dropdown-fade shadow border-0 mt-2">
                  {languageOptions.map((opt,i) => (
                    <li key={i}>
                      <button className="dropdown-item small py-2 d-flex align-items-center item-hover" onClick={() => setSelectedLang(opt)}>
                        <img src={opt.flag} className="me-2 rounded-1" style={{ width:'16px' }} alt=""/> {opt.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="dropdown">
                <span className="small fw-medium cursor-pointer dropdown-toggle nav-link-hover d-flex align-items-center" data-bs-toggle="dropdown">
                  Ship to <img src={selectedShip.flag} className="ms-2 rounded-1" style={{ width:'18px' }} alt=""/>
                </span>
                <ul className="dropdown-menu dropdown-menu-end dropdown-fade shadow border-0 mt-2">
                  {shippingOptions.map((opt,i) => (
                    <li key={i}>
                      <button className="dropdown-item small py-2 d-flex align-items-center item-hover" onClick={() => setSelectedShip(opt)}>
                        <img src={opt.flag} className="me-2 rounded-1" style={{ width:'16px' }} alt=""/> {opt.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </header>

      <style>{`
        .header-spacer { height: 125px; }
        @media (max-width:991px) { .header-spacer { height: 75px; } }
        .slide-down-anim { animation: slideDown 0.4s ease-out; }
        @keyframes slideDown { from { transform:translateY(-100%); opacity:0; } to { transform:translateY(0); opacity:1; } }
        .logo-hover { transition:transform 0.3s; }
        .logo-hover:hover { transform:scale(1.04); }
        .search-hover:hover { box-shadow:0 4px 12px rgba(13,110,253,0.15) !important; }
        .search-btn-hover { transition:all 0.2s; }
        .search-btn-hover:hover { background-color:#0b5ed7; }
        .dropdown-btn-hover:hover { background-color:#e9ecef !important; }
        .nav-icon-item { transition:all 0.25s; }
        .icon-part,.text-part { transition:all 0.25s; }
        .nav-icon-item:hover { transform:translateY(-3px); }
        .nav-icon-item:hover .icon-part,.nav-icon-item:hover .text-part { color:#0d6efd !important; }
        .nav-link-hover { transition:color 0.2s; }
        .nav-link-hover:hover { color:#0d6efd !important; }
        .all-category-hover:hover { color:#0d6efd !important; }
        .relative-underline { position:relative; }
        .relative-underline::after { content:''; position:absolute; width:0; height:2px; bottom:-4px; left:0; background:#0d6efd; transition:width 0.3s; }
        .relative-underline:hover::after { width:100%; }
        .dropdown-fade { animation:fadeIn 0.2s ease-in-out; }
        @keyframes fadeIn { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
        .item-hover { transition:all 0.15s; border-radius:4px; margin:0 4px; width:calc(100% - 8px); }
        .item-hover:hover { background-color:#e9ecef; color:#0d6efd; padding-left:1rem !important; }
        .cursor-pointer { cursor:pointer; }
      `}</style>
    </>
  );
};

export default Header;