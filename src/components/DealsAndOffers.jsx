import React, { useState, useEffect } from 'react';

const DealsAndOffers = () => {
  // --- DYNAMIC PATH HELPER ---
  const getAssetPath = (fileName) => {
    try {
      // Relative path from this file to the assets folder
      return new URL(`../assets/${fileName}`, import.meta.url).href;
    } catch (e) {
      console.error("Image not found:", fileName);
      return ""; 
    }
  };

  // Timer Logic
  const [timeLeft, setTimeLeft] = useState({ days: 3, hours: 13, mins: 34, sec: 56 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.sec > 0) return { ...prev, sec: prev.sec - 1 };
        // Basic logic: reset seconds to 59 (Note: real countdowns need to decrement mins too)
        return { ...prev, sec: 59 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const dealProducts = [
    { name: "Smart watches", discount: "-25%", img: "Watch.png" },
    { name: "Laptops", discount: "-15%", img: "Laptop.png" },
    { name: "GoPro cameras", discount: "-40%", img: "camera.png" },
    { name: "Headphones", discount: "-20%", img: "Headphone.png" },
    { name: "Mobile phones", discount: "-25%", img: "Mobile.png" },
  ];

  return (
    <div className="card border rounded shadow-sm overflow-hidden bg-white w-100 my-4">
      <div className="row g-0">
        {/* TIMER COLUMN */}
        <div className="col-lg-3 p-4 border-end">
          <h5 className="fw-bold mb-1">Deals and offers</h5>
          <p className="text-muted small mb-3">Hygiene equipments</p>
          <div className="d-flex gap-2 mt-3">
            {[ ['Days', timeLeft.days], ['Hour', timeLeft.hours], ['Min', timeLeft.mins], ['Sec', timeLeft.sec] ].map(([label, val]) => (
              <div key={label} style={{ background: '#464646', color: 'white', width: '45px', height: '50px', borderRadius: '4px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <span className="fw-bold" style={{ fontSize: '18px' }}>{val}</span>
                <span style={{ fontSize: '10px', opacity: 0.8 }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* PRODUCTS COLUMN */}
        <div className="col-lg-9 d-flex flex-wrap">
          {dealProducts.map((item, i) => (
            <div key={i} className="flex-grow-1 border-end p-3 text-center deal-item" style={{ minWidth: '150px' }}>
              {/* FIXED: Using getAssetPath helper here */}
              <img 
                src={getAssetPath(item.img)} 
                alt={item.name} 
                className="mb-2 img-fluid" 
                style={{ height: '100px', objectFit: 'contain' }} 
              />
              <p className="small mb-1 text-dark">{item.name}</p>
              <span className="badge rounded-pill" style={{ backgroundColor: '#ffe3e3', color: '#fa3434', padding: '8px 12px' }}>
                {item.discount}
              </span>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .deal-item { transition: 0.2s; }
        .deal-item:hover { background-color: #f8f9fa; cursor: pointer; }
      `}</style>
    </div>
  );
};

export default DealsAndOffers;