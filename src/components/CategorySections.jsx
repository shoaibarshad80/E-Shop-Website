import React from 'react';
import { Link } from 'react-router-dom';

const CategorySections = () => {
  const getAssetPath = (fileName) =>
    new URL(`../assets/${fileName}`, import.meta.url).href;

  const Section = ({ title, bgColor, bgImage, products }) => (
    <div className="border rounded bg-white mb-3">
      <div className="row g-0">

        {/* LEFT PANEL */}
        <div
          className="col-lg-2 p-3 position-relative"
          style={{ background: bgColor, minHeight: "220px" }}
        >
          <h6 className="fw-bold mb-3">{title}</h6>
          <button className="btn btn-light btn-sm"><Link to="/listing" className="text-decoration-none text-dark">Source now</Link></button>

          <img
            src={getAssetPath(bgImage)}
            className="position-absolute bottom-0 end-0 w-100 h-100"
            style={{ objectFit: "cover", opacity: 0.5 }}
          />
        </div>

        {/* PRODUCTS */}
        <div className="col-lg-10">
          <div className="row g-0">
            {products.map((p, i) => (
              <Link to="/listing" key={i} className="text-decoration-none col-6 col-lg-3 border p-2 position-relative product-cell d-block">
                <small className="fw-semibold text-dark">{p.name}</small>
                <div className="text-muted" style={{ fontSize: "11px" }}>
                  From <br /> USD {p.price}
                </div>
                <img
                  src={getAssetPath(p.img)}
                  className="prod-img"
                />
              </Link>
            ))}
          </div>
        </div>

      </div>

      <style>{`
        .product-cell { height: 120px; }
        .prod-img {
          position: absolute;
          right: 10px;
          bottom: 10px;
          width: 55px;
          height: 55px;
          object-fit: contain;
        }
      `}</style>
    </div>
  );

  return (
    <div className="container my-4  cursor-pointer fade-in-up" style={{ animationDelay: '0.2s' }}>

      <Section
        title="Home and outdoor"
        bgColor="#F8F1E5"
        bgImage="Home Outdpr.png"
        products={[
          { name: "Soft chairs", price: 19, img: "Sofa.png" },
          { name: "Sofa & chair", price: 19, img: "Sofa.png" },
          { name: "Kitchen dishes", price: 19, img: "93.png" },
          { name: "Smart watches", price: 19, img: "Watch.png" },
          { name: "Kitchen mixer", price: 100, img: "juscer.png" },
          { name: "Blenders", price: 39, img: "Katel.png" },
          { name: "Home appliance", price: 19, img: "7.png" },
          { name: "Coffee maker", price: 10, img: "coffe.png" },
        ]}
      />

      <Section
        title="Consumer electronics and gadgets"
        bgColor="#E3EDF6"
        bgImage="Costomer gargets.png"
        products={[
          { name: "Smart watches", price: 19, img: "Watch.png" },
          { name: "Cameras", price: 89, img: "camera.png" },
          { name: "Headphones", price: 10, img: "Headphone.png" },
          { name: "Gaming set", price: 35, img: "head phne.png" },
          { name: "Laptops & PC", price: 340, img: "Laptop.png" },
          { name: "Smartphones", price: 19, img: "Iphone.png" },
          { name: "Electric kettle", price: 240, img: "Katel.png" },
          { name: "Smart TV", price: 400, img: "Mobile.png" },
        ]}
      />
       <style>{`
        .fade-in-up { animation: fadeInUp 0.6s ease-out forwards; opacity: 0; }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Hover Effects */
        .deal-hover { transition: background-color 0.3s ease; }
        .deal-hover:hover { background-color: #f8f9fa; }
        
        /* Image Zoom on Hover */
        .deal-img { transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
        .deal-hover:hover .deal-img { transform: scale(1.15); }

        /* Hide scrollbar but keep it scrollable on small screens */
        .deals-scroll::-webkit-scrollbar { height: 6px; }
        .deals-scroll::-webkit-scrollbar-track { background: #f1f1f1; }
        .deals-scroll::-webkit-scrollbar-thumb { background: #c1c1c1; border-radius: 4px; }
        .deals-scroll::-webkit-scrollbar-thumb:hover { background: #a8a8a8; }
      `}</style>

    </div>
  );
};

export default CategorySections;