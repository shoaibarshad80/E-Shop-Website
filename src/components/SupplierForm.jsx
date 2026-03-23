import React from 'react';

const SupplierForm = () => {
  // Using a fallback gradient but keeping your asset structure ready
  const getAssetPath = (fileName) => {
    try {
      return new URL(`../assets/${fileName}`, import.meta.url).href;
    } catch (e) {
      return ""; 
    }
  };

  return (
    <div className="mb-4 position-relative rounded overflow-hidden shadow-sm" style={{
      backgroundImage: `linear-gradient(to right, rgba(44, 124, 241, 0.9), rgba(0, 161, 255, 0.7)), url("${getAssetPath('Mask group.png')}")`,
      backgroundColor: '#2C7CF1',
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    }}>
      <div className="row p-4 p-md-5 align-items-center">
        
        {/* Left Side Text */}
        <div className="col-lg-7 text-white mb-4 mb-lg-0 pe-lg-5">
          <h2 className="fw-bold mb-3 display-6 lh-sm" style={{ maxWidth: '450px' }}>
            An easy way to send requests to all suppliers
          </h2>
          <p className="d-none d-md-block opacity-75" style={{ maxWidth: '400px' }}>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt.
          </p>
        </div>

        {/* Right Side Form Card */}
        <div className="col-lg-5">
          <div className="card border-0 p-4 shadow bg-white ms-lg-auto" style={{ maxWidth: '420px', borderRadius: '8px' }}>
            <h5 className="fw-bold mb-3 text-dark">Send quote to suppliers</h5>
            
            <input type="text" className="form-control mb-3 p-2" placeholder="What item you need?" />
            <textarea className="form-control mb-3 p-2" rows="2" placeholder="Type more details"></textarea>
            
            <div className="d-flex gap-2 mb-4">
              <input type="text" className="form-control p-2" placeholder="Quantity" />
              <select className="form-select p-2" style={{ width: '100px' }}>
                <option>Pcs</option>
                <option>Kg</option>
              </select>
            </div>
            
            <button className="btn btn-primary w-100 fw-medium p-2" style={{ backgroundColor: '#1266f1', border: 'none' }}>
              Send inquiry
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SupplierForm;