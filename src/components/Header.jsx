import React, { useState } from 'react';
// 1. IMPORTING SOLID MATERIAL DESIGN ICONS
import { MdPerson, MdMessage, MdFavorite, MdShoppingCart } from "react-icons/md";
import { BsList } from "react-icons/bs";

const Header = () => {
  const [selectedSearchCat, setSelectedSearchCat] = useState("All category");
  const [selectedLang, setSelectedLang] = useState({ label: "English, USD", flag: "https://flagcdn.com/w20/us.png" });
  const [selectedShip, setSelectedShip] = useState({ name: "Germany", flag: "https://flagcdn.com/w20/de.png" });

  const searchCategories = ["All category", "Electronics", "Smartphones", "Modern tech", "Health", "Home"];
  const languageOptions = [
    { label: "English, USD", flag: "https://flagcdn.com/w20/us.png" },
    { label: "Arabic, AED", flag: "https://flagcdn.com/w20/ae.png" },
    { label: "German, EUR", flag: "https://flagcdn.com/w20/de.png" }
  ];
  const shippingOptions = [
    { name: "Germany", flag: "https://flagcdn.com/w20/de.png" },
    { name: "United States", flag: "https://flagcdn.com/w20/us.png" },
    { name: "UAE", flag: "https://flagcdn.com/w20/ae.png" }
  ];

  return (
    <>
      <div className="header-spacer"></div>

      <header className="fixed-top bg-white shadow-sm start-0" style={{ width: '100%', zIndex: 1050 }}>
        
        {/* --- SECTION 1: MAIN TOP BAR --- */}
        <div className="container-fluid border-bottom">
          <div className="px-lg-4 py-2 py-lg-3 d-flex align-items-center justify-content-between gap-2 gap-lg-4">
            
            {/* BRAND LOGO */}
            <a href="/" className="text-decoration-none d-flex align-items-center flex-shrink-0">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQzTqf4PP114GWttWIg40iuC5fec3-4dA11w&s" alt="Logo" style={{ width: '40px' }} className="me-2" />
              <span className="fs-3 fw-bold text-primary d-none d-sm-inline">E-Shop</span>
            </a>

            {/* SEARCH BAR */}
            <div className="input-group border rounded-2 overflow-hidden flex-grow-1" style={{ borderColor: '#dee2e7', maxWidth: '800px' }}>
              <input type="text" className="form-control border-0 shadow-none px-2 px-md-3" placeholder="Search" />
              
              <div className="dropdown d-none d-md-block">
                <button 
                  className="btn btn-white border-start border-end dropdown-toggle rounded-0 shadow-none bg-white text-dark h-100 text-truncate" 
                  style={{ maxWidth: '140px' }}
                  type="button" 
                  data-bs-toggle="dropdown"
                >
                  {selectedSearchCat}
                </button>
                <ul className="dropdown-menu shadow-sm">
                  {searchCategories.map((cat, i) => (
                    <li key={i}>
                      <button className="dropdown-item" onClick={() => setSelectedSearchCat(cat)}>{cat}</button>
                    </li>
                  ))}
                </ul>
              </div>

              <button className="btn btn-primary px-3 px-lg-4 fw-bold shadow-none" type="button">Search</button>
            </div>

            {/* DESKTOP ICONS (Updated with solid icons & hover effect) */}
            <div className="d-none d-lg-flex gap-4 flex-shrink-0">
              <div className="text-center cursor-pointer icon-wrapper" style={{ minWidth: '50px' }}>
                <MdPerson className="fs-4 icon-element" />
                <div className="mt-1 small-text text-element fw-medium">Profile</div>
              </div>
              <div className="text-center cursor-pointer icon-wrapper" style={{ minWidth: '50px' }}>
                <MdMessage className="fs-4 icon-element" />
                <div className="mt-1 small-text text-element fw-medium">Message</div>
              </div>
              <div className="text-center cursor-pointer icon-wrapper" style={{ minWidth: '50px' }}>
                <MdFavorite className="fs-4 icon-element" />
                <div className="mt-1 small-text text-element fw-medium">Orders</div>
              </div>
              <div className="text-center cursor-pointer icon-wrapper" style={{ minWidth: '50px' }}>
                <MdShoppingCart className="fs-4 icon-element" />
                <div className="mt-1 small-text text-element fw-medium">My cart</div>
              </div>
            </div>

            {/* RESPONSIVE MOBILE DROPDOWN */}
            <div className="d-lg-none flex-shrink-0">
              <div className="dropdown">
                <button className="btn btn-light border shadow-none px-2 py-1 rounded" type="button" data-bs-toggle="dropdown">
                  <span className="fs-4">☰</span>
                </button>
                <div className="dropdown-menu dropdown-menu-end shadow p-3 mt-2" style={{ width: '260px' }}>
                  
                  <div className="d-flex justify-content-between text-center mb-3">
                    <div className="cursor-pointer icon-wrapper">
                      <MdPerson className="fs-4 icon-element" />
                      <div className="mt-1 text-element fw-medium" style={{ fontSize: '10px' }}>Profile</div>
                    </div>
                    <div className="cursor-pointer icon-wrapper">
                      <MdMessage className="fs-4 icon-element" />
                      <div className="mt-1 text-element fw-medium" style={{ fontSize: '10px' }}>Message</div>
                    </div>
                    <div className="cursor-pointer icon-wrapper">
                      <MdFavorite className="fs-4 icon-element" />
                      <div className="mt-1 text-element fw-medium" style={{ fontSize: '10px' }}>Orders</div>
                    </div>
                    <div className="cursor-pointer icon-wrapper">
                      <MdShoppingCart className="fs-4 icon-element" />
                      <div className="mt-1 text-element fw-medium" style={{ fontSize: '10px' }}>Cart</div>
                    </div>
                  </div>
                  
                  <hr className="my-2" />
                  <div className="d-flex flex-column gap-2 mb-3">
                    <a href="#" className="text-decoration-none text-dark fw-medium small">All category</a>
                    <a href="#" className="text-decoration-none text-dark fw-medium small">Hot offers</a>
                    <a href="#" className="text-decoration-none text-dark fw-medium small">Gift boxes</a>
                  </div>
                  <hr className="my-2" />

                  <div className="d-flex justify-content-between align-items-center mt-3">
                     <div className="dropdown dropdown-submenu">
                      <span className="small fw-medium cursor-pointer dropdown-toggle" data-bs-toggle="dropdown">
                        <img src={selectedLang.flag} style={{ width: '14px' }} className="me-1" alt="" /> {selectedLang.label.split(',')[0]}
                      </span>
                      <ul className="dropdown-menu shadow-sm">
                        {languageOptions.map((opt, i) => (
                          <li key={i}><button className="dropdown-item small" onClick={() => setSelectedLang(opt)}>{opt.label}</button></li>
                        ))}
                      </ul>
                    </div>
                    <div className="dropdown dropdown-submenu">
                      <span className="small fw-medium cursor-pointer dropdown-toggle" data-bs-toggle="dropdown">
                        <img src={selectedShip.flag} style={{ width: '14px' }} className="me-1" alt="" /> {selectedShip.name}
                      </span>
                      <ul className="dropdown-menu shadow-sm dropdown-menu-end">
                        {shippingOptions.map((opt, i) => (
                          <li key={i}><button className="dropdown-item small" onClick={() => setSelectedShip(opt)}>{opt.name}</button></li>
                        ))}
                      </ul>
                    </div>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>

        {/* --- SECTION 2: DESKTOP NAV & SETTINGS --- */}
        <div className="container-fluid border-bottom bg-white d-none d-lg-block">
          <div className="px-md-4 py-2 d-flex justify-content-between align-items-center">
            <nav className="d-flex gap-4 align-items-center">
              <a href="#" className="text-decoration-none text-dark fw-bold small d-flex align-items-center">
                <BsList className="fs-5 me-2" />All category
              </a>
              <a href="#" className="text-decoration-none text-dark small fw-medium hover-blue">Hot offers</a>
              <a href="#" className="text-decoration-none text-dark small fw-medium hover-blue">Gift boxes</a>
              <a href="#" className="text-decoration-none text-dark small fw-medium hover-blue">Projects</a>
              <a href="#" className="text-decoration-none text-dark small fw-medium hover-blue">Menu items</a>
            </nav>
            <div className="d-flex gap-4">
              <div className="dropdown">
                <span className="small fw-medium cursor-pointer dropdown-toggle d-flex align-items-center hover-blue" data-bs-toggle="dropdown">
                  <img src={selectedLang.flag} className="me-2" style={{ width: '16px' }} alt="" /> {selectedLang.label}
                </span>
                <ul className="dropdown-menu dropdown-menu-end shadow-sm">
                  {languageOptions.map((opt, i) => (
                    <li key={i}><button className="dropdown-item d-flex align-items-center gap-2" onClick={() => setSelectedLang(opt)}><img src={opt.flag} style={{ width: '16px' }} alt="" /> {opt.label}</button></li>
                  ))}
                </ul>
              </div>
              <div className="dropdown">
                <span className="small fw-medium cursor-pointer dropdown-toggle d-flex align-items-center hover-blue" data-bs-toggle="dropdown">
                  Ship to <img src={selectedShip.flag} className="ms-2 shadow-sm" style={{ width: '18px' }} alt="" />
                </span>
                <ul className="dropdown-menu dropdown-menu-end shadow-sm">
                  {shippingOptions.map((opt, i) => (
                    <li key={i}><button className="dropdown-item d-flex align-items-center gap-2" onClick={() => setSelectedShip(opt)}><img src={opt.flag} style={{ width: '18px' }} alt="" /> {opt.name}</button></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* --- SECTION 3: BREADCRUMBS --- */}
        <div className="container-fluid py-2 bg-light">
          <div className="px-md-4">
            <nav aria-label="breadcrumb" className="overflow-auto text-nowrap breadcrumb-nav">
              <ol className="breadcrumb m-0" style={{ fontSize: '13px' }}>
                <li className="breadcrumb-item"><a href="#" className="text-secondary text-decoration-none">Home</a></li>
                <li className="breadcrumb-item"><a href="#" className="text-secondary text-decoration-none">Clothings</a></li>
                <li className="breadcrumb-item active text-dark fw-medium">Summer clothing</li>
              </ol>
            </nav>
          </div>
        </div>
      </header>

      <style>{`
        /* Dynamic spacer */
        .header-spacer { height: 140px; }
        @media (max-width: 991px) { .header-spacer { height: 110px; } }

        /* --- SMOOTH HOVER EFFECT FOR ICONS --- */
        .icon-wrapper .icon-element, 
        .icon-wrapper .text-element {
          color: #8b96a5; /* Matching the muted gray from your screenshot */
          transition: all 0.25s ease-in-out;
        }
        
        .icon-wrapper:hover .icon-element {
          color: #0d6efd; /* Changes to blue */
          transform: translateY(-2px); /* Slight lift effect */
        }
        
        .icon-wrapper:hover .text-element {
          color: #0d6efd;
        }

        /* Hover for nav links */
        .hover-blue { transition: color 0.2s; }
        .hover-blue:hover { color: #0d6efd !important; }

        .cursor-pointer { cursor: pointer; }
        .dropdown-toggle::after { vertical-align: middle; margin-left: 5px; color: #8b96a5; }
        .dropdown-item:hover { background-color: #f8f9fa; }
        .small-text { font-size: 11px; }
        .dropdown-submenu { position: relative; }
        .breadcrumb-nav::-webkit-scrollbar { display: none; }
        .breadcrumb-nav { scrollbar-width: none; }
        
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700&display=swap');
        .fw-bold { font-family: 'Poppins', sans-serif !important; letter-spacing: 0.3px; }
      `}</style>
    </>
  );
};

export default Header;