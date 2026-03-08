import React from 'react';
import { MdAccountCircle } from 'react-icons/md';

// ⚠️ Ensure your path is correct
import bannerBg from '../assets/Banner-board-800x420 2.png';

const Hero = () => {
  return (
    <div className="bg-white border rounded p-3 mb-4 mt-0 shadow-sm overflow-hidden">
      <div className="d-none d-lg-grid" style={{ 
        gridTemplateColumns: '220px 1fr 210px', 
        gap: '15px',
        minHeight: '380px' 
      }}>
        
        {/* --- LEFT SIDEBAR: Animates from Left --- */}
        <div className="d-flex flex-column justify-content-between py-1 animate-slide-left">
          <ul className="list-unstyled mb-0" style={{ fontSize: '15px' }}>
            <li className="mb-1">
              <a href="#" className="text-decoration-none d-block px-3 py-2 rounded-2 fw-medium" style={{ backgroundColor: '#e5f1ff', color: '#1c1c1c' }}>
                Automobiles
              </a>
            </li>
            {["Clothes and wear", "Home interiors", "Computer and tech", "Tools, equipments", "Sports and outdoor", "Animal and pets", "Machinery tools", "More category"].map((cat, index) => (
              <li key={cat} style={{ animationDelay: `${index * 0.05}s` }} className="animate-fade-in">
                <a href="#" className="text-decoration-none text-secondary d-block px-3 py-2 rounded-2 hover-gray">{cat}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* --- CENTER BANNER: Zooms in slightly on Load --- */}
        <div 
          className="rounded-1 d-flex flex-column justify-content-center align-items-start p-5 animate-zoom-in"
          style={{ 
            backgroundImage: `url("${bannerBg}")`,
            backgroundSize: 'cover',
            backgroundPosition: 'center right',
            backgroundColor: '#afd0ca',
          }}
        >
          <div className="position-relative z-1 animate-slide-up" style={{ maxWidth: '300px' }}>
            <p className="fs-4 mb-1 text-dark" style={{ fontWeight: '400' }}>Latest trending</p>
            <h1 className="fw-bold text-dark mb-4" style={{ fontSize: '2.4rem', letterSpacing: '-1px' }}>Electronic items</h1>
            <button className="btn btn-white fw-medium px-4 py-2 shadow-sm rounded-3 text-dark bg-white border-0 btn-hover-scale">
              Learn more
            </button>
          </div>
        </div>

        {/* --- RIGHT SIDEBAR: Staggered Entrance --- */}
        <div className="d-flex flex-column gap-2">
          
          {/* User Card */}
          <div className="p-3 rounded-3 d-flex flex-column animate-pop-in" style={{ backgroundColor: '#E3F0FF', height: '155px', animationDelay: '0.4s' }}>
            <div className="d-flex align-items-center mb-2">
              <div className="bg-white rounded-circle d-flex justify-content-center align-items-end me-2" style={{ width: '44px', height: '44px', overflow: 'hidden' }}>
                <MdAccountCircle style={{ fontSize: '58px', color: '#ADC8FF', marginBottom: '-6px' }} />
              </div>
              <div className="text-dark fw-normal" style={{ fontSize: '15px', lineHeight: '1.2' }}>
                Hi, user <br /> <span className="text-muted small">let's get started</span>
              </div>
            </div>
            <div className="mt-auto">
              <button className="btn btn-primary btn-sm w-100 mb-2 rounded-2 border-0 fw-medium py-2 shadow-none" style={{ backgroundColor: '#0D6EFD', fontSize: '14px' }}>Join now</button>
              <button className="btn btn-white btn-sm w-100 text-primary bg-white border rounded-2 fw-medium py-2 shadow-none" style={{ fontSize: '14px', borderColor: '#DEE2E6' }}>Log in</button>
            </div>
          </div>

          {/* Orange Promo Card */}
          <div className="p-3 rounded-3 text-white d-flex align-items-center animate-pop-in" style={{ backgroundColor: '#F38332', height: '105px', animationDelay: '0.5s' }}>
            <p className="mb-0 fw-normal" style={{ fontSize: '15px', lineHeight: '1.4' }}>Get US $10 off <br/> with a new <br/> supplier</p>
          </div>

          {/* Teal Quote Card */}
          <div className="p-3 rounded-3 text-white d-flex align-items-center animate-pop-in" style={{ backgroundColor: '#55BDC3', height: '105px', animationDelay: '0.6s' }}>
            <p className="mb-0 fw-normal" style={{ fontSize: '15px', lineHeight: '1.4' }}>Send quotes with <br/> supplier <br/> preferences</p>
          </div>
          
        </div>
      </div>

      <style>{`
        /* 1. Animations */
        @keyframes slideLeft {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes zoomIn {
          from { opacity: 0; transform: scale(0.97); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes popIn {
          0% { opacity: 0; transform: scale(0.8); }
          70% { transform: scale(1.05); }
          100% { opacity: 1; transform: scale(1); }
        }

        .animate-slide-left { animation: slideLeft 0.6s ease-out forwards; }
        .animate-slide-up { animation: slideUp 0.8s ease-out 0.2s forwards; opacity: 0; }
        .animate-zoom-in { animation: zoomIn 0.8s ease-out forwards; }
        .animate-pop-in { animation: popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; opacity: 0; }
        .animate-fade-in { animation: slideLeft 0.4s ease-out forwards; opacity: 0; }

        /* 2. Hover Effects */
        .btn-hover-scale { transition: transform 0.2s; }
        .btn-hover-scale:hover { transform: scale(1.05); }
        .hover-gray:hover { background-color: #f8f9fa; color: #0d6efd !important; transition: 0.1s; transform: translateX(5px); }
      `}</style>
    </div>
  );
};

export default Hero;