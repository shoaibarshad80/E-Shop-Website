import React from 'react';

const RecommendedItems = () => {
  // Helper to resolve local asset paths
  const getAssetPath = (fileName) => {
    if (!fileName) return "";
    // If it's already a full URL (like placeholder), return it as is
    if (fileName.startsWith('http')) return fileName;
    
    try {
      return new URL(`../assets/${fileName}`, import.meta.url).href;
    } catch (e) {
      console.error("Image not found:", fileName);
      return ""; 
    }
  };

  const items = [
    { id: 1, price: 10.30, title: "T-shirts with multiple colors, for men", img: "Bshirt.png" }, // Make sure this exists
    { id: 2, price: 10.30, title: "Jeans shorts for men blue color", img: "KAcha.png" },
    { id: 3, price: 12.50, title: "Brown winter coat medium size", img: "Coat.png" },
    { id: 4, price: 34.00, title: "Jeans bag for travel for men", img: "Bbag.png" },
    { id: 5, price: 99.00, title: "Leather wallet", img: "Diary.png" },
    { id: 6, price: 9.99, title: "Canon camera black, 100x zoom", img: "camera.png" },
    { id: 7, price: 8.99, title: "Headset for gaming with mic", img: "head phne.png" },
    { id: 8, price: 10.30, title: "Smartwatch silver color modern", img: "Watch.png" },
    { id: 9, price: 10.30, title: "Blue wallet for men leather metarfial", img: "Diary.png" },
    { id: 10, price: 80.95, title: "Jeans bag for travel for men", img: "Bbag.png" },
  ];

  return (
    <div className="container-fluid px-0 mb-5 animate-fade-in-delayed">
      <h4 className="fw-bold mb-5 text-dark" style={{ fontSize: '1.5rem', letterSpacing: '-0.5px' }}>
        Recommended items
      </h4>
      
      <div className="row g-4">
        {items.map((item) => (
          <div key={item.id} className="col-6 col-md-4 col-lg-3 col-xl-custom">
            <div className="card h-100 item-card">
              <div className="d-flex justify-content-center align-items-center p-3" style={{ height: '200px' }}>
                <img 
                  
                  src={getAssetPath(item.img)} 
                  className="img-fluid" 
                  alt={item.title} 
                  style={{ maxHeight: '150px', objectFit: 'contain' }} 
                />
              </div>
              
              <div className="card-body pt-0 pb-3 px-3">
                <h6 className="fw-bold mb-1 text-dark">${item.price.toFixed(2)}</h6>
                <p className="card-text text-muted mb-0" style={{ fontSize: '14px', lineHeight: '1.4', fontWeight: '400' }}>
                  {item.title}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @media (min-width: 1200px) {
          .col-xl-custom {
            flex: 0 0 auto;
            width: 20%;
          }
        }

        .item-card {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
          cursor: pointer;
          border-radius: 6px;
          border: 1px solid #E0E0E0;
          background-color: #fff;
        }

        .item-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 6px 15px rgba(0,0,0,0.08);
          border-color: #bbbbbb;
        }

        .animate-fade-in-delayed {
          animation: fadeInUp 0.8s ease-out 0.3s forwards;
          opacity: 0;
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default RecommendedItems;