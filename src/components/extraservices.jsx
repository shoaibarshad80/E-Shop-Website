import React from 'react';
import { IoSearchOutline, IoCubeOutline } from "react-icons/io5"; 
import { BsSend } from "react-icons/bs"; 
import { MdSecurity } from "react-icons/md"; 

const ExtraServices = () => {
  const getAssetPath = (fileName) => {
    try { return new URL(`../assets/${fileName}`, import.meta.url).href; } 
    catch (e) { return ""; }
  };

  const services = [
    { id: 1, title: "Source from Industry Hubs", img: "1.png", icon: <IoSearchOutline /> },
    { id: 2, title: "Customize Your Products", img: "2.png", icon: <IoCubeOutline /> },
    { id: 3, title: "Fast, reliable shipping by ocean or air", img: "3.png", icon: <BsSend /> },
    { id: 4, title: "Product monitoring and inspection", img: "4.png", icon: <MdSecurity /> }, 
  ];

  const regions = [
    { name: "Arabic Emirates", domain: "shopname.ae", flag: "ae" },
    { name: "Australia", domain: "shopname.com.au", flag: "au" },
    { name: "United States", domain: "shopname.com", flag: "us" },
    { name: "Russia", domain: "shopname.ru", flag: "ru" },
    { name: "Italy", domain: "shopname.it", flag: "it" },
    { name: "Denmark", domain: "denmark.com.dk", flag: "dk" },
    { name: "France", domain: "shopname.com.fr", flag: "fr" },
    { name: "China", domain: "shopname.cn", flag: "cn" },
    { name: "Great Britain", domain: "shopname.co.uk", flag: "gb" },
    { name: "Germany", domain: "shopname.de", flag: "de" },
  ];

  return (
    <div className="container py-4 fade-in-up" style={{ animationDelay: '0.6s' }}>
      
      {/* --- SECTION: EXTRA SERVICES --- */}
      <h4 className="fw-bold mb-4 text-dark" style={{ letterSpacing: '-0.5px' }}>Our extra services</h4>
      <div className="row g-3 mb-5">
        {services.map((service) => (
          <div key={service.id} className="col-12 col-sm-6 col-lg-3">
            <div className="card h-100 service-card border-0 shadow-sm rounded-3 overflow-hidden bg-white">
              <div className="position-relative" style={{ height: '120px' }}>
                <img src={getAssetPath(service.img)} alt={service.title} className="w-100 h-100 object-fit-cover service-img" />
                <div className="position-absolute top-0 start-0 w-100 h-100 overlay-bg" style={{ backgroundColor: 'rgba(0,0,0,0.2)' }}></div>
                
                <div className="service-icon-wrapper shadow-sm border border-2 border-white">
                  {service.icon}
                </div>
              </div>

              <div className="card-body pt-4 pb-3 px-3">
                <p className="fw-medium text-dark mb-0 lh-sm" style={{ maxWidth: '180px', fontSize: '16px' }}>
                  {service.title}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* --- SECTION: SUPPLIERS BY REGION --- */}
      <h4 className="fw-bold mb-4 text-dark" style={{ letterSpacing: '-0.5px' }}>Suppliers by region</h4>
      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-5 g-3">
        {regions.map((reg, index) => (
          <div key={index} className="col">
            <div className="d-flex align-items-center gap-3 p-2 rounded-2 region-hover border border-transparent">
              <img src={`https://flagcdn.com/w40/${reg.flag}.png`} alt={reg.name} className="rounded-1 shadow-sm region-flag" style={{ width: '28px', height: '20px', objectFit: 'cover' }} />
              <div className="lh-1">
                <div className="text-dark small fw-medium">{reg.name}</div>
                <div className="text-muted" style={{ fontSize: '12px' }}>{reg.domain}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .fade-in-up { animation: fadeInUp 0.6s ease-out forwards; opacity: 0; }
        
        .service-card { transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1); cursor: pointer; }
        .service-card:hover { transform: translateY(-8px); box-shadow: 0 12px 25px rgba(0,0,0,0.1) !important; }
        
        .service-img { transition: transform 0.5s ease; }
        .service-card:hover .service-img { transform: scale(1.08); }
        .overlay-bg { transition: background-color 0.3s ease; }
        .service-card:hover .overlay-bg { background-color: rgba(0,0,0,0.1) !important; }
        
        .service-icon-wrapper {
          position: absolute; bottom: -20px; right: 20px; width: 50px; height: 50px;
          background-color: #D1E7FF; border-radius: 50%; display: flex; align-items: center; justify-content: center;
          font-size: 22px; color: #1c1c1c; z-index: 2; transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        .service-card:hover .service-icon-wrapper { transform: scale(1.15) translateY(-5px); background-color: #0d6efd; color: white; }
        
        .region-hover { transition: all 0.2s ease; cursor: pointer; border-color: transparent; }
        .region-hover:hover { background-color: #f8f9fa; border-color: #dee2e6 !important; transform: translateX(3px); }
        .region-flag { transition: transform 0.2s ease; }
        .region-hover:hover .region-flag { transform: scale(1.1); }
      `}</style>
    </div>
  );
};

export default ExtraServices;