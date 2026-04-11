import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const DealsAndOffers = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 3, hours: 13, mins: 34, sec: 56 });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, mins, sec } = prev;
        if (sec > 0) return { ...prev, sec: sec - 1 };
        if (mins > 0) return { ...prev, mins: mins - 1, sec: 59 };
        if (hours > 0) return { ...prev, hours: hours - 1, mins: 59, sec: 59 };
        if (days > 0) return { days: days - 1, hours: 23, mins: 59, sec: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const getAssetPath = (fileName) => {
    try { return new URL(`../assets/${fileName}`, import.meta.url).href; }
    catch (e) { return ""; }
  };

  const deals = [
    { name: "Smart watches", disc: "25%", img: "Watch.png",    cat: "Wearables" },
    { name: "Laptops",        disc: "15%", img: "Laptop.png",   cat: "Electronics" },
    { name: "Cameras",        disc: "40%", img: "camera.png",  cat: "Electronics" },
    { name: "Headphones",     disc: "20%", img: "Headphone.png",cat: "Audio" },
    { name: "Mobiles",        disc: "25%", img: "Mobile.png",   cat: "Smartphones" },
  ];

  return (
    <div className="container my-4 fade-in-up" style={{ animationDelay: '0.2s' }}>
      <div className="card border shadow-sm overflow-hidden rounded-3">
        <div className="row g-0">

          {/* LEFT: Title & Countdown */}
          <div className="col-lg-3 p-4 p-xl-5 border-end bg-white">
            <h5 className="fw-bold mb-1 fs-4 text-dark">Deals and offers</h5>
            <p className="text-secondary small mb-4">Hygiene equipments</p>
            <div className="d-flex gap-2">
              {Object.entries(timeLeft).map(([label, val]) => (
                <div key={label} className="bg-dark text-white rounded-2 d-flex flex-column justify-content-center align-items-center"
                     style={{ width:'50px', height:'55px' }}>
                  <div className="fw-bold fs-5 lh-1 mb-1">{String(val).padStart(2,'0')}</div>
                  <div className="lh-1" style={{ fontSize:'11px', opacity:'0.8' }}>
                    {label.charAt(0).toUpperCase()+label.slice(1)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Deal Cards */}
          <div className="col-lg-9 d-flex flex-nowrap overflow-auto bg-white deals-scroll">
            {deals.map((item, i) => (
              <Link
                key={i}
                to={`/listing?category=${encodeURIComponent(item.cat)}`}
                className="text-decoration-none flex-fill border-end p-4 text-center deal-hover cursor-pointer d-flex flex-column align-items-center justify-content-between"
                style={{ minWidth:'170px' }}
              >
                <div className="mb-3 w-100 d-flex justify-content-center align-items-center" style={{ height:'120px' }}>
                  <img src={getAssetPath(item.img)} alt={item.name}
                       className="deal-img" style={{ maxHeight:'100px', maxWidth:'100%', objectFit:'contain' }}/>
                </div>
                <div>
                  <p className="text-dark fw-medium mb-2" style={{ fontSize:'15px' }}>{item.name}</p>
                  <span className="badge rounded-pill fw-bold px-3 py-2"
                        style={{ backgroundColor:'#ffe3e3', color:'#eb001b', fontSize:'14px' }}>
                    -{item.disc}
                  </span>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </div>

      <style>{`
        .fade-in-up { animation: fadeInUp 0.6s ease-out forwards; opacity: 0; }
        @keyframes fadeInUp { from { opacity:0; transform:translateY(15px); } to { opacity:1; transform:translateY(0); } }
        .deal-hover { transition: background-color 0.3s ease; }
        .deal-hover:hover { background-color: #f8f9fa; }
        .deal-img { transition: transform 0.3s cubic-bezier(0.175,0.885,0.32,1.275); }
        .deal-hover:hover .deal-img { transform: scale(1.15); }
        .deals-scroll::-webkit-scrollbar { height: 6px; }
        .deals-scroll::-webkit-scrollbar-track { background: #f1f1f1; }
        .deals-scroll::-webkit-scrollbar-thumb { background: #c1c1c1; border-radius: 4px; }
      `}</style>
    </div>
  );
};

export default DealsAndOffers;