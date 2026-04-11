import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  const getAssetPath = (fileName) => {
    try { return new URL(`../assets/${fileName}`, import.meta.url).href; }
    catch (e) { return ""; }
  };

  const categories = [
    { label: "Automobiles",        cat: "Electronics" },
    { label: "Clothes and wear",   cat: "Clothes and wear" },
    { label: "Home interiors",     cat: "Home interiors" },
    { label: "Computer and tech",  cat: "Computer and tech" },
    { label: "Tools, equipments",  cat: "Electronics" },
    { label: "Sports and outdoor", cat: "Wearables" },
    { label: "Animal and pets",    cat: "Mobile accessory" },
    { label: "Machinery tools",    cat: "Electronics" },
    { label: "More category",      cat: "Smartphones" },
  ];

  return (
    <div className="container mb-4 fade-in-up" style={{ animationDelay: '0.4s' }}>
      <div className="bg-white border w-100 rounded p-3 shadow-sm">
        <div className="w-100 row g-3">

          {/* LEFT SIDEBAR */}
          <div className="col-lg-3 w-20 col-xl-2 d-none d-lg-block">
            <nav className="d-flex flex-column h-100 justify-content-between">
              {categories.map(({ label, cat }, i) => (
                <Link
                  key={label}
                  to={`/listing?category=${encodeURIComponent(cat)}`}
                  className={`text-decoration-none px-3 py-2 rounded hero-cat-link ${i === 0 ? 'active-cat' : 'text-secondary'}`}
                  style={{ fontSize: '15px' }}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* CENTER BANNER */}
          <div className="col-12 w-60 col-lg-6 col-xl-8">
            <div className="position-relative h-100 w-100 rounded overflow-hidden banner-hover" style={{ minHeight: '360px' }}>
              <div
                className="position-absolute top-0 start-0 w-100 h-100 banner-bg"
                style={{
                  backgroundImage: `url("${getAssetPath('Banner-board-800x420 2.png')}")`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundColor: '#9be0c8',
                }}
              ></div>
              <div className="position-relative p-4 p-md-5 d-flex flex-column justify-content-center h-100" style={{ zIndex: 2 }}>
                <p className="fs-4 mb-1 text-dark" style={{ fontWeight: '400' }}>Latest trending</p>
                <h1 className="fw-bold text-dark mb-4 display-6">Electronic items</h1>
                <div>
                  <Link to="/listing?category=Electronics">
                    <button className="btn btn-white fw-medium px-4 py-2 rounded bg-white text-dark shadow-sm banner-btn">
                      Learn more
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <div className="col-lg-3 col-xl-2 w-20 d-none d-lg-flex flex-column gap-3 h-100">
            <div className="p-3 rounded d-flex flex-column justify-content-center card-hover" style={{ backgroundColor: '#e3eeff', flex: '1.2' }}>
              <div className="d-flex align-items-center mb-3">
                <img
                  src="https://ui-avatars.com/api/?name=User&background=c7dfff&color=fff&rounded=true"
                  alt="User Avatar"
                  className="rounded-circle me-3"
                  style={{ width: '45px', height: '45px' }}
                />
                <div className="lh-sm text-dark">
                  <span style={{ fontSize: '14px' }}>Hi, user</span> <br />
                  <span style={{ fontSize: '15px', fontWeight: '500' }}>let's get started</span>
                </div>
              </div>
              <button className="btn btn-primary w-100 mb-2 py-1 shadow-sm" style={{ fontSize: '14px' }}>Join now</button>
              <button className="btn btn-white w-100 bg-white text-primary border py-1 shadow-sm" style={{ fontSize: '14px' }}>Log in</button>
            </div>

            <Link to="/listing?category=Smartphones" className="text-decoration-none">
              <div className="p-3 rounded text-white d-flex align-items-center card-hover" style={{ backgroundColor: '#F38332' }}>
                <p className="mb-0" style={{ fontSize: '15px', lineHeight: '1.3' }}>Get US $10 off <br/> with a new <br/> supplier</p>
              </div>
            </Link>

            <Link to="/listing?category=Mobile accessory" className="text-decoration-none">
              <div className="p-3 rounded text-white d-flex align-items-center card-hover" style={{ backgroundColor: '#55BDC3' }}>
                <p className="mb-0" style={{ fontSize: '15px', lineHeight: '1.3' }}>Send quotes with <br/> supplier <br/> preferences</p>
              </div>
            </Link>
          </div>

        </div>
      </div>

      <style>{`
        .fade-in-up { animation: fadeInUp 0.6s ease-out forwards; opacity: 0; }
        @keyframes fadeInUp { from { opacity:0; transform:translateY(15px); } to { opacity:1; transform:translateY(0); } }
        .hero-cat-link { transition: background-color 0.2s, color 0.2s; }
        .hero-cat-link:hover:not(.active-cat) { background-color: #f8f9fa; color: #212529 !important; }
        .active-cat { background-color: #e5f1ff; color: #1c1c1c; font-weight: 500; }
        .banner-bg { transition: transform 0.5s ease; }
        .banner-hover:hover .banner-bg { transform: scale(1.03); }
        .banner-btn { transition: transform 0.2s ease, box-shadow 0.2s ease; }
        .banner-hover:hover .banner-btn { transform: translateY(-2px); box-shadow: 0 4px 8px rgba(0,0,0,0.1) !important; }
        .card-hover { transition: transform 0.2s ease; cursor: pointer; }
        .card-hover:hover { transform: translateY(-3px); box-shadow: 0 6px 12px rgba(0,0,0,0.08); }
      `}</style>
    </div>
  );
};

export default Hero;