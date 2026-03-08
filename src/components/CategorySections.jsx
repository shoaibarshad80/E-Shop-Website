import React from 'react';

const CategorySections = () => {
  // --- FIXED DYNAMIC PATH HELPER ---
  const getAssetPath = (fileName) => {
    try {
      // Use ../assets/ to go from src/components to src/assets
      return new URL(`../assets/${fileName}`, import.meta.url).href;
    } catch (e) {
      console.error("Image not found:", fileName);
      return ""; 
    }
  };

  const homeProducts = [
    { name: "Soft chairs", price: "19", img: "Sofa.png" },
    { name: "Lamp", price: "19", img: "lamp.png" },
    { name: "Kitchen dishes", price: "19", img: "93.png" },
    { name: "Smart watches", price: "19", img: "Watch.png" },
    { name: "Kitchen mixer", price: "100", img: "juscer.png" },
    { name: "Blenders", price: "39", img: "Katel.png" },
    { name: "Home appliance", price: "19", img: "7.png" },
    { name: "Coffee maker", price: "10", img: "coffe.png" },
  ];

  const electronicsProducts = [
    { name: "Smart watches", price: "19", img: "Watch.png" },
    { name: "Cameras", price: "89", img: "camera.png" },
    { name: "Headphones", price: "10", img: "Headphone.png" },
    { name: "Gaming set", price: "35", img: "head phne.png" },
    { name: "Laptops & PC", price: "340", img: "Laptop.png" },
    { name: "Smartphones", price: "19", img: "Iphone.png" },
    { name: "Electric kettle", price: "240", img: "Katel.png" },
    { name: "Smart TV", price: "400", img: "Mobile.png" },
  ];

  return (
    <div className="container my-4">
      
      {/* SECTION 1: HOME AND OUTDOOR */}
      <div className="card border rounded shadow-sm mb-4 overflow-hidden bg-white">
        <div className="row g-0">
          <div className="col-lg-3 col-md-4 p-4 d-flex flex-column justify-content-start position-relative" 
               style={{ backgroundColor: '#F8F1E5', minHeight: '260px' }}>
            <h4 className="fw-bold mb-4 text-dark position-relative z-2" style={{ maxWidth: '150px' }}>
              Home and outdoor
            </h4>
            <button className="btn btn-white text-dark fw-bold shadow-sm position-relative z-2 align-self-start border-0 px-3 py-2">
              Source now
            </button>
            <img 
              src={getAssetPath('Home Outdpr.png')} 
              alt="bg" 
              className="position-absolute bottom-0 end-0 h-100 w-100 object-fit-cover" 
              style={{ zIndex: 1 }} 
            />
          </div>

          <div className="col-lg-9 col-md-8">
            <div className="row g-0 h-100">
              {homeProducts.map((product, index) => (
                <div key={index} className="col-6 col-lg-3 border-bottom border-end p-3 position-relative product-cell bg-white">
                  <div className="fw-medium text-dark text-truncate small">{product.name}</div>
                  <div className="text-muted mt-1 extra-small">From<br/>USD {product.price}</div>
                  <img src={getAssetPath(product.img)} alt={product.name} className="product-img-pos" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: ELECTRONICS */}
      <div className="card border rounded shadow-sm mb-4 overflow-hidden bg-white">
        <div className="row g-0">
          <div className="col-lg-3 col-md-4 p-4 d-flex flex-column justify-content-start position-relative" 
               style={{ backgroundColor: '#E3EDF6', minHeight: '260px' }}>
            <h4 className="fw-bold mb-4 text-dark position-relative z-2" style={{ maxWidth: '200px' }}>
              Consumer electronics and gadgets
            </h4>
            <button className="btn btn-white text-dark fw-bold shadow-sm position-relative z-2 align-self-start border-0 px-3 py-2">
              Source now
            </button>
            <img 
              src={getAssetPath('Costomer gargets.png')} 
              alt="bg" 
              className="position-absolute bottom-0 end-0 h-100 w-100 object-fit-cover" 
              style={{ zIndex: 1 }} 
            />
          </div>

          <div className="col-lg-9 col-md-8">
            <div className="row g-0 h-100">
              {electronicsProducts.map((product, index) => (
                <div key={index} className="col-6 col-lg-3 border-bottom border-end p-3 position-relative product-cell bg-white">
                  <div className="fw-medium text-dark text-truncate small">{product.name}</div>
                  <div className="text-muted mt-1 extra-small">From<br/>USD {product.price}</div>
                  <img src={getAssetPath(product.img)} alt={product.name} className="product-img-pos" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .product-cell { height: 130px; cursor: pointer; transition: 0.2s; position: relative; }
        .product-cell:hover { background-color: #f8f9fa !important; }
        .product-img-pos { position: absolute; bottom: 10px; right: 10px; width: 65px; height: 65px; object-fit: contain; }
        .extra-small { font-size: 12px; line-height: 1.2; }
        .btn-white { background: white; color: black; z-index: 2; }
        .z-2 { z-index: 2; }
      `}</style>
    </div>
  );
};

export default CategorySections;