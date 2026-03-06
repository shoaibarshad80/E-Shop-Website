import React from 'react';

const Footer = () => {
  return (
    // mt-auto forces it to the bottom.
    // m-0 and p-0 remove any hidden spacing. 
    // width: '100%' forces it to take the entire screen width.
    <footer className="mt-auto bg-white m-0 p-0" style={{ width: '100%', maxWidth: '100vw', overflowX: 'hidden' }}>
      
      {/* --- TOP SECTION: Newsletter --- */}
      <div className="py-4 py-md-5 text-center bg-light w-100">
        {/* container-fluid forces the inner content to stretch out */}
        <div className="container-fluid px-4 px-md-5">
          <h5 className="fw-bold text-dark mb-1">Subscribe on our newsletter</h5>
          <p className="text-secondary mb-3 small">
            Get daily news on upcoming offers from many suppliers all over the world
          </p>
          
          <div className="d-flex justify-content-center">
            <div className="input-group" style={{ maxWidth: '380px' }}>
              <span className="input-group-text bg-white border-end-0 text-muted">
                <i className="bi bi-envelope"></i>
              </span>
              <input 
                type="email" 
                className="form-control border-start-0 ps-0 shadow-none" 
                placeholder="Email" 
              />
              <button className="btn btn-primary px-3 px-md-4 fw-medium shadow-none" type="button">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* --- MIDDLE SECTION: Main Links --- */}
      <div className="py-5 border-bottom w-100">
        <div className="container-fluid px-4 px-md-5">
          <div className="row gy-4 m-0">
            
            {/* Column 1: Brand & Social */}
            <div className="col-12 col-lg-3 pe-lg-5 p-0">
              <a href="/" className="text-decoration-none d-flex align-items-center mb-3">
                <img 
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQzTqf4PP114GWttWIg40iuC5fec3-4dA11w&s" 
                  alt="Logo" 
                  style={{ width: '40px' }} 
                  className="me-2" 
                />
                <span className="fs-3 fw-bold text-primary">E-Shop</span>
              </a>
              <p className="text-secondary small mb-3">
                Best information about the company goes here but now lorem ipsum is
              </p>
              <div className="d-flex gap-2">
                <a href="#" className="btn btn-secondary rounded-circle d-flex align-items-center justify-content-center p-0" style={{ width: '32px', height: '32px' }}>
                  <i className="bi bi-facebook small"></i>
                </a>
                <a href="#" className="btn btn-secondary rounded-circle d-flex align-items-center justify-content-center p-0" style={{ width: '32px', height: '32px' }}>
                  <i className="bi bi-twitter small"></i>
                </a>
                <a href="#" className="btn btn-secondary rounded-circle d-flex align-items-center justify-content-center p-0" style={{ width: '32px', height: '32px' }}>
                  <i className="bi bi-linkedin small"></i>
                </a>
                <a href="#" className="btn btn-secondary rounded-circle d-flex align-items-center justify-content-center p-0" style={{ width: '32px', height: '32px' }}>
                  <i className="bi bi-instagram small"></i>
                </a>
                <a href="#" className="btn btn-secondary rounded-circle d-flex align-items-center justify-content-center p-0" style={{ width: '32px', height: '32px' }}>
                  <i className="bi bi-youtube small"></i>
                </a>
              </div>
            </div>

            {/* Column 2: About */}
            <div className="col-6 col-sm-4 col-md-2 p-0 px-sm-2">
              <h6 className="fw-bold text-dark mb-3">About</h6>
              <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                <li><a href="#" className="link-secondary text-decoration-none small">About Us</a></li>
                <li><a href="#" className="link-secondary text-decoration-none small">Find store</a></li>
                <li><a href="#" className="link-secondary text-decoration-none small">Categories</a></li>
                <li><a href="#" className="link-secondary text-decoration-none small">Blogs</a></li>
              </ul>
            </div>

            {/* Column 3: Partnership */}
            <div className="col-6 col-sm-4 col-md-2 p-0 px-sm-2">
              <h6 className="fw-bold text-dark mb-3">Partnership</h6>
              <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                <li><a href="#" className="link-secondary text-decoration-none small">About Us</a></li>
                <li><a href="#" className="link-secondary text-decoration-none small">Find store</a></li>
                <li><a href="#" className="link-secondary text-decoration-none small">Categories</a></li>
                <li><a href="#" className="link-secondary text-decoration-none small">Blogs</a></li>
              </ul>
            </div>

            {/* Column 4: Information */}
            <div className="col-6 col-sm-4 col-md-2 p-0 px-sm-2">
              <h6 className="fw-bold text-dark mb-3">Information</h6>
              <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                <li><a href="#" className="link-secondary text-decoration-none small">Help Center</a></li>
                <li><a href="#" className="link-secondary text-decoration-none small">Money Refund</a></li>
                <li><a href="#" className="link-secondary text-decoration-none small">Shipping</a></li>
                <li><a href="#" className="link-secondary text-decoration-none small">Contact us</a></li>
              </ul>
            </div>

            {/* Column 5: For users */}
            <div className="col-6 col-sm-6 col-md-1 p-0 px-sm-2">
              <h6 className="fw-bold text-dark mb-3 text-nowrap">For users</h6>
              <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                <li><a href="#" className="link-secondary text-decoration-none small">Login</a></li>
                <li><a href="#" className="link-secondary text-decoration-none small">Register</a></li>
                <li><a href="#" className="link-secondary text-decoration-none small">Settings</a></li>
                <li><a href="#" className="link-secondary text-decoration-none small text-nowrap">My Orders</a></li>
              </ul>
            </div>

            {/* Column 6: Get app */}
            <div className="col-12 col-sm-6 col-md-2 p-0 px-sm-2">
              <h6 className="fw-bold text-dark mb-3">Get app</h6>
              <div className="d-flex flex-row flex-lg-column gap-2">
                <a href="#">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" style={{ height: '38px' }} />
                </a>
                <a href="#">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" style={{ height: '38px' }} />
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* --- BOTTOM SECTION: Copyright & Language --- */}
      <div className="py-3 bg-light w-100">
        <div className="container-fluid px-4 px-md-5 d-flex flex-column flex-md-row justify-content-between align-items-center">
          <p className="mb-2 mb-md-0 text-secondary small">© 2023 E-Shop.</p>
          
          <div className="dropdown">
            <button className="btn btn-link link-secondary text-decoration-none p-0 d-flex align-items-center shadow-none small" type="button" data-bs-toggle="dropdown">
              <img src="https://flagcdn.com/w20/us.png" alt="US" className="me-2" style={{ width: '18px' }} />
              English <i className="bi bi-chevron-up ms-2" style={{ fontSize: '12px' }}></i>
            </button>
            <ul className="dropdown-menu dropdown-menu-end shadow-sm">
              <li><a className="dropdown-item small" href="#">English</a></li>
              <li><a className="dropdown-item small" href="#">Spanish</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* --- ADDED THIS TO MAKE THE BOLD TEXT LOOK GOOD --- */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@600;700&display=swap');
        
        .fw-bold {
          font-family: 'Poppins', sans-serif !important;
          letter-spacing: 0.3px;
        }
      `}</style>
    </footer>
  );
};

export default Footer;