import React from 'react';
import { IoSearchOutline, IoCubeOutline } from "react-icons/io5"; 
import { BsSend } from "react-icons/bs"; 
import { MdSecurity } from "react-icons/md"; 

const ExtraServices = () => {
  const getAssetPath = (fileName) => {
    try {
      return new URL(`../assets/${fileName}`, import.meta.url).href;
    } catch (e) {
      return ""; 
    }
  };

  const services = [
    { id: 1, title: "Source from Industry Hubs", img: "1.png", icon: <IoSearchOutline /> },
    { id: 2, title: "Customize Your Products", img: "2.png", icon: <IoCubeOutline /> },
    { id: 3, title: "Fast, reliable shipping by ocean or air", img: "3.png", icon: <BsSend /> },
    { id: 4, title: "Product monitoring and inspection", img: "4.png", icon: <MdSecurity /> }, 
  ];

  const regions = [
    { name: "Arabic Emirates", domain: "shopname.ae", flag: "ae" },
    { name: "Australia", domain: "shopname.ae", flag: "au" },
    { name: "United States", domain: "shopname.ae", flag: "us" },
    { name: "Russia", domain: "shopname.ru", flag: "ru" },
    { name: "Italy", domain: "shopname.it", flag: "it" },
    { name: "Denmark", domain: "denmark.com.dk", flag: "dk" },
    { name: "France", domain: "shopname.com.fr", flag: "fr" },
    { name: "Arabic Emirates", domain: "shopname.ae", flag: "ae" },
    { name: "China", domain: "shopname.ae", flag: "cn" },
    { name: "Great Britain", domain: "shopname.co.uk", flag: "gb" },
  ];

  return (
    <div className="container-fluid px-0 py-4 animate-fade-in">
      
      {/* --- EXTRA SERVICES --- */}
      <h4 className="fw-bold mb-5 text-dark" style={{ fontSize: '1.5rem' }}>Our extra services</h4>
      <div className="row g-4 mb-5">
        {services.map((service, index) => (
          <div key={service.id} className="col-12 col-sm-6 col-lg-3">
            <div className="card h-100 service-card border-0 shadow-sm overflow-hidden position-relative" 
                 style={{ border: '1px solid #E0E0E0 !important', borderRadius: '8px' }}>
              <div style={{ height: '120px', position: 'relative', overflow: 'hidden' }}>
                <img 
                  src={getAssetPath(service.img)} 
                  alt={service.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1 }}></div>
              </div>
              
              <div className="position-absolute rounded-circle d-flex align-items-center justify-content-center shadow-sm"
                   style={{ width: '55px', height: '55px', bottom: '58px', right: '20px', zIndex: '3', backgroundColor: '#D1E7FF', border: '2px solid white' }}>
                <span style={{ fontSize: '24px', display: 'flex', color: index === 3 ? '#000000' : '#1c1c1c' }}>
                    {service.icon}
                </span>
              </div>

              <div className="card-body bg-white py-4 px-3" style={{ minHeight: '100px' }}>
                <p className="fw-medium text-dark mb-0" style={{ maxWidth: '170px', fontSize: '16px', lineHeight: '1.3' }}>
                  {service.title}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* --- SUPPLIERS BY REGION --- */}
      <h4 className="fw-bold mb-5 text-dark" style={{ fontSize: '1.5rem' }}>Suppliers by region</h4>
      <div className="row row-cols-2 row-cols-md-3 row-cols-lg-5 g-4">
        {regions.map((reg, index) => (
          <div key={index} className="col d-flex align-items-center gap-2 mb-2 region-hover">
            {/* Flag Image */}
            <img 
              src={`https://flagcdn.com/w40/${reg.flag}.png`} 
              alt={reg.name} 
              style={{ width: '28px', height: '20px', objectFit: 'cover', borderRadius: '2px' }} 
            />
            {/* Text Container */}
            <div style={{ lineHeight: '1.1' }}>
              <div className="text-dark fw-normal" style={{ fontSize: '15px' }}>
                {reg.name}
              </div>
              <div className="text-muted" style={{ fontSize: '13px' }}>
                {reg.domain}
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .service-card { transition: all 0.3s ease; }
        .service-card:hover { transform: translateY(-5px); box-shadow: 0 10px 25px rgba(0,0,0,0.1) !important; }
        
        .region-hover { cursor: pointer; transition: opacity 0.2s; }
        .region-hover:hover { opacity: 0.7; }

        @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fadeIn 0.8s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default ExtraServices;