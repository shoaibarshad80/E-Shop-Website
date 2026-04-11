import React from 'react';

const SupplierForm = () => {
  const getAssetPath = (fileName) => {
    try { return new URL(`../assets/${fileName}`, import.meta.url).href; } 
    catch (e) { return ""; }
  };

  return (
    /* Wrapped in standard container to match widths */
    <div className="container mb-4 fade-in-up" style={{ animationDelay: '0.4s' }}>
      <div className="position-relative rounded overflow-hidden shadow-sm form-banner-hover" style={{
        backgroundImage: `linear-gradient(to right, rgba(44, 124, 241, 0.9), rgba(0, 161, 255, 0.7)), url("${getAssetPath('Mask group.png')}")`,
        backgroundColor: '#2C7CF1', backgroundSize: 'cover', backgroundPosition: 'center'
      }}>
        <div className="row p-4 p-md-5 align-items-center position-relative" style={{ zIndex: 2 }}>
          
          <div className="col-lg-7 text-white mb-4 mb-lg-0 pe-lg-5">
            <h2 className="fw-bold mb-3 display-6 lh-sm" style={{ maxWidth: '450px' }}>
              An easy way to send requests to all suppliers
            </h2>
            <p className="d-none d-md-block opacity-75" style={{ maxWidth: '400px' }}>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt.
            </p>
          </div>

          <div className="col-lg-5">
            <div className="card border-0 p-4 shadow form-card bg-white ms-lg-auto" style={{ maxWidth: '420px', borderRadius: '8px' }}>
              <h5 className="fw-bold mb-3 text-dark">Send quote to suppliers</h5>
              <input type="text" className="form-control mb-3 p-2 form-input-hover" placeholder="What item you need?" />
              <textarea className="form-control mb-3 p-2 form-input-hover" rows="2" placeholder="Type more details"></textarea>
              <div className="d-flex gap-2 mb-4">
                <input type="text" className="form-control p-2 form-input-hover" placeholder="Quantity" />
                <select className="form-select p-2 form-input-hover" style={{ width: '100px' }}>
                  <option>Pcs</option>
                  <option>Kg</option>
                </select>
              </div>
              <button className="btn btn-primary w-100 fw-medium p-2 btn-send shadow-sm">
                Send inquiry
              </button>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        .fade-in-up { animation: fadeInUp 0.6s ease-out forwards; opacity: 0; }
        
        .form-banner-hover { transition: box-shadow 0.3s ease; }
        .form-banner-hover:hover { box-shadow: 0 8px 25px rgba(13, 110, 253, 0.2) !important; }
        
        .form-card { transition: transform 0.3s ease, box-shadow 0.3s ease; }
        .form-card:hover { transform: translateY(-4px); box-shadow: 0 10px 30px rgba(0,0,0,0.15) !important; }

        .form-input-hover { transition: border-color 0.2s, box-shadow 0.2s; }
        .form-input-hover:focus { border-color: #0d6efd; box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.25); }

        .btn-send { background-color: #1266f1; border: none; transition: all 0.2s ease; }
        .btn-send:hover { background-color: #0b5ed7; transform: translateY(-2px); box-shadow: 0 4px 10px rgba(18, 102, 241, 0.4) !important; }
      `}</style>
    </div>
  );
};

export default SupplierForm;