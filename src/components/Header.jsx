import React, { useState } from 'react';
// Ensure you have the Bootstrap JS bundle imported in your index.js or App.js:
// import 'bootstrap/dist/js/bootstrap.bundle.min.js';

const Header = () => {
  // --- STATE MANAGEMENT ---
  const [selectedSearchCat, setSelectedSearchCat] = useState("All category");
  const [selectedLang, setSelectedLang] = useState({ label: "English, USD", flag: "https://flagcdn.com/w20/us.png" });
  const [selectedShip, setSelectedShip] = useState({ name: "Germany", flag: "https://flagcdn.com/w20/de.png" });

  // --- DATA LISTS ---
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
      {/* Spacer to prevent content from going under the fixed header */}
      <div style={{ paddingTop: '160px' }}></div>

      <header className="fixed-top bg-white shadow-sm w-100">
        
        {/* TOP BAR: Logo, Search, Icons */}
        <div className="container-fluid border-bottom">
          <div className="px-md-4 py-3">
            <div className="row align-items-center g-0">
              
              {/* BRAND LOGO */}
              <div className="col-auto d-flex align-items-center">
                <a href="/" className="text-decoration-none d-flex align-items-center">
                  <img src="path/to/your/brand-logo.png" alt="Master" style={{ width: '40px' }} className="me-2" />
                  <span className="fs-3 fw-bold text-primary">Master</span>
                </a>
              </div>

              {/* SEARCH BAR WITH DYNAMIC CATEGORY */}
              <div className="col px-lg-5">
                <div className="input-group border rounded-2 overflow-hidden" style={{ borderColor: '#dee2e7' }}>
                  <input type="text" className="form-control border-0 shadow-none px-3" placeholder="Search" />
                  
                  <div className="dropdown">
                    <button 
                      className="btn btn-white border-start border-end dropdown-toggle rounded-0 shadow-none bg-white text-dark h-100" 
                      type="button" 
                      data-bs-toggle="dropdown"
                    >
                      {selectedSearchCat}
                    </button>
                    <ul className="dropdown-menu shadow-sm">
                      {searchCategories.map((cat, i) => (
                        <li key={i}>
                          <button className="dropdown-item" onClick={() => setSelectedSearchCat(cat)}>
                            {cat}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button className="btn btn-primary px-4 fw-bold shadow-none" type="button">Search</button>
                </div>
              </div>

              {/* USER ICONS (Profile, Msg, Orders, Cart) */}
              <div className="col-auto d-flex gap-4">
                <div className="text-center cursor-pointer" style={{ minWidth: '60px' }}>
                  <img src="path/to/profile.png" alt="Profile" style={{ width: '24px' }} />
                  <div className="mt-1 text-secondary small">Profile</div>
                </div>
                <div className="text-center cursor-pointer" style={{ minWidth: '60px' }}>
                  <img src="path/to/message.png" alt="Message" style={{ width: '24px' }} />
                  <div className="mt-1 text-secondary small">Message</div>
                </div>
                <div className="text-center cursor-pointer" style={{ minWidth: '60px' }}>
                  <img src="path/to/orders.png" alt="Orders" style={{ width: '24px' }} />
                  <div className="mt-1 text-secondary small">Orders</div>
                </div>
                <div className="text-center cursor-pointer" style={{ minWidth: '60px' }}>
                  <img src="path/to/cart.png" alt="Cart" style={{ width: '24px' }} />
                  <div className="mt-1 text-secondary small">My cart</div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* MIDDLE BAR: Nav & Settings */}
        <div className="container-fluid border-bottom bg-white">
          <div className="px-md-4 py-2 d-flex justify-content-between align-items-center">
            <nav className="d-flex gap-4 align-items-center">
              <a href="#" className="text-decoration-none text-dark fw-bold small"><i className="bi bi-list me-2"></i>All category</a>
              <a href="#" className="text-decoration-none text-dark small fw-medium">Hot offers</a>
              <a href="#" className="text-decoration-none text-dark small fw-medium">Gift boxes</a>
              <a href="#" className="text-decoration-none text-dark small fw-medium">Projects</a>
              <a href="#" className="text-decoration-none text-dark small fw-medium">Menu items</a>
            </nav>

            <div className="d-flex gap-4">
              {/* DYNAMIC LANGUAGE DROPDOWN */}
              <div className="dropdown">
                <span className="small fw-medium cursor-pointer dropdown-toggle d-flex align-items-center" data-bs-toggle="dropdown">
                  <img src={selectedLang.flag} className="me-2" style={{ width: '16px' }} alt="" />
                  {selectedLang.label}
                </span>
                <ul className="dropdown-menu dropdown-menu-end shadow-sm">
                  {languageOptions.map((opt, i) => (
                    <li key={i}>
                      <button className="dropdown-item d-flex align-items-center gap-2" onClick={() => setSelectedLang(opt)}>
                        <img src={opt.flag} style={{ width: '16px' }} alt="" /> {opt.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* DYNAMIC SHIPPING DROPDOWN */}
              <div className="dropdown">
                <span className="small fw-medium cursor-pointer dropdown-toggle d-flex align-items-center" data-bs-toggle="dropdown">
                  Ship to <img src={selectedShip.flag} className="ms-2 shadow-sm" style={{ width: '18px' }} alt="" />
                </span>
                <ul className="dropdown-menu dropdown-menu-end shadow-sm">
                  {shippingOptions.map((opt, i) => (
                    <li key={i}>
                      <button className="dropdown-item d-flex align-items-center gap-2" onClick={() => setSelectedShip(opt)}>
                        <img src={opt.flag} style={{ width: '18px' }} alt="" /> {opt.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR: Breadcrumbs (Green marked area) */}
        <div className="container-fluid py-2" style={{ backgroundColor: '#f7fafc' }}>
          <div className="px-md-4">
            <nav aria-label="breadcrumb">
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
        .cursor-pointer { cursor: pointer; }
        .dropdown-toggle::after { vertical-align: middle; margin-left: 5px; color: #8b96a5; }
        .dropdown-item:hover { background-color: #f8f9fa; }
      `}</style>
    </>
  );
};

export default Header;