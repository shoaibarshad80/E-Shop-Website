import React, { createContext, useContext, useState, useCallback } from 'react';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cartItems,  setCartItems] = useState([]);
  const [wishlist,   setWishlist]  = useState([]);
  const [toastQueue, setToastQueue]= useState([]);

  const showToast = (msg, type = 'success') => {
    const id = Date.now();
    setToastQueue(q => [...q, { id, msg, type }]);
    setTimeout(() => setToastQueue(q => q.filter(t => t.id !== id)), 2800);
  };

  const addToCart = useCallback((product, qty = 1, size = null) => {
    setCartItems(prev => {
      const key = `${product.id}-${size}`;
      const existing = prev.find(i => i.key === key);
      if (existing) {
        showToast(`Qty updated — ${product.name.slice(0, 22)}…`);
        return prev.map(i => i.key === key ? { ...i, qty: i.qty + qty } : i);
      }
      showToast('Added to cart! 🎉');
      return [...prev, { ...product, qty, size, key }];
    });
  }, []);

  const removeFromCart = useCallback(key => setCartItems(p => p.filter(i => i.key !== key)), []);
  const updateQty      = useCallback((key, qty) => { if (qty < 1) return; setCartItems(p => p.map(i => i.key === key ? {...i, qty} : i)); }, []);
  const clearCart      = () => setCartItems([]);
  const toggleWishlist = useCallback(id => setWishlist(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]), []);

  const cartCount = cartItems.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cartItems.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQty, clearCart, wishlist, toggleWishlist, cartCount, cartTotal }}>
      {children}

      {/* Toast stack */}
      <div style={{ position:'fixed', bottom:'24px', right:'24px', zIndex:9999, display:'flex', flexDirection:'column', gap:'8px', pointerEvents:'none' }}>
        {toastQueue.map(t => (
          <div key={t.id} style={{
            background: t.type === 'success' ? 'linear-gradient(135deg,#0d6efd,#0a58ca)' : '#dc3545',
            color:'#fff', padding:'12px 20px', borderRadius:'12px',
            boxShadow:'0 8px 24px rgba(13,110,253,0.35)', fontSize:'14px', fontWeight:500,
            animation:'toastIn 0.35s cubic-bezier(0.175,0.885,0.32,1.275)',
            display:'flex', alignItems:'center', gap:'10px', minWidth:'220px',
          }}>
            <span style={{ fontSize:'18px' }}>🛒</span> {t.msg}
          </div>
        ))}
      </div>
      <style>{`@keyframes toastIn { from { opacity:0; transform:translateX(60px) scale(0.9); } to { opacity:1; transform:translateX(0) scale(1); } }`}</style>
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);

/* ═══════════════════════════════════════════════════
   PRODUCT CATALOGUE  — single source of truth
═══════════════════════════════════════════════════ */
export const ALL_PRODUCTS = [
  // ── SMARTPHONES ──
  { id:1,  name:'Apple iPhone 15 Pro Max 256GB, Natural Titanium',price:1199.00,oldPrice:1399.00,rating:4.9,orders:1820,img:'Iphone.png',   category:'Smartphones',      brand:'Apple',   feature:'Metallic',      shipping:'Free Shipping', sizes:['128GB','256GB','512GB','1TB'],        colors:['Natural Titanium','Black Titanium','White Titanium','Blue Titanium'],   desc:'Titanium design. The most powerful iPhone ever. A17 Pro chip with 6-core GPU, 48MP Fusion camera with 5x optical zoom, Dynamic Island, and Action button. Up to 29 hours video playback.' },
  { id:2,  name:'Samsung Galaxy S24 Ultra 512GB, Titanium Black',  price:1099.00,oldPrice:1299.00,rating:4.7,orders:1340,img:'Mobile.png',  category:'Smartphones',      brand:'Samsung', feature:'Metallic',      shipping:'Free Shipping', sizes:['256GB','512GB','1TB'],                colors:['Titanium Black','Titanium Gray','Titanium Violet','Titanium Yellow'],   desc:'200MP ProVisual Engine, built-in S Pen, 100x Space Zoom, Snapdragon 8 Gen 3, and a 5000mAh battery with 45W fast charging. The ultimate Android experience.' },
  { id:3,  name:'Apple iPhone 14 Pro 256GB, Deep Purple',          price:899.00, oldPrice:1099.00,rating:4.8,orders:2100,img:'Iphone.png',  category:'Smartphones',      brand:'Apple',   feature:'Metallic',      shipping:'Free Shipping', sizes:['128GB','256GB','512GB'],              colors:['Deep Purple','Gold','Silver','Space Black'],                            desc:'Dynamic Island, Always-On display, 48MP Main camera, A16 Bionic chip, and Crash Detection. iPhone 14 Pro redefines the smartphone experience.' },
  { id:4,  name:'Samsung Galaxy S22 Ultra 5G, Phantom Black',      price:749.00, oldPrice:999.00, rating:4.5,orders: 980,img:'Mobile.png',  category:'Smartphones',      brand:'Samsung', feature:'Metallic',      shipping:'Free Shipping', sizes:['128GB','256GB','512GB'],              colors:['Phantom Black','White','Burgundy','Green'],                             desc:'Built-in S Pen, 108MP camera, Nightography, 5000mAh battery. The ultimate note-taking and creativity powerhouse.' },
  { id:5,  name:'Google Pixel 8 Pro 256GB, Obsidian',              price:799.00, oldPrice: 999.00,rating:4.6,orders: 640,img:'Mobile.png',  category:'Smartphones',      brand:'Google',  feature:'Metallic',      shipping:'Free Shipping', sizes:['128GB','256GB','1TB'],                colors:['Obsidian','Porcelain','Bay'],                                           desc:'Google AI supercharged. Temperature sensor, 50MP main camera with Super Res Zoom, Tensor G3 chip, and 7 years of software updates promised.' },
  { id:6,  name:'Pocco X6 Pro 5G 256GB, Yellow Edition',           price:329.00, oldPrice: 449.00,rating:4.2,orders: 430,img:'Mobile.png',  category:'Smartphones',      brand:'Pocco',   feature:'Plastic cover', shipping:'$2.99 Shipping',sizes:['128GB','256GB'],                     colors:['Yellow','Black','Grey'],                                                desc:'Dimensity 8300-Ultra, 64MP triple camera, 120Hz 1.5K AMOLED display, 67W turbocharger. Flagship experience at mid-range price.' },
  { id:7,  name:'Huawei P60 Pro 256GB, Pearl White',               price:849.00, oldPrice:1049.00,rating:4.4,orders: 310,img:'Mobile.png',  category:'Smartphones',      brand:'Huawei',  feature:'Metallic',      shipping:'Free Shipping', sizes:['256GB','512GB'],                     colors:['Pearl White','Rococo Pearl','Jungle Green'],                            desc:'Variable aperture f/1.4-f/4.0, Kirin 9200S, XMAGE photography system. Breathtaking portrait and low-light photography capabilities.' },
  // ── ELECTRONICS ──
  { id:8,  name:'Canon EOS R6 Mark II Mirrorless Camera',          price:2499.00,oldPrice:2799.00,rating:4.8,orders: 280,img:'camera.png', category:'Electronics',      brand:'Canon',   feature:'Metallic',      shipping:'Free Shipping', sizes:['Body Only','Kit 24-105mm'],          colors:['Black'],                                                               desc:'40fps continuous shooting, 6K oversampled 4K video, in-body 5-axis image stabilization, Dual Pixel CMOS AF II with Eye AF. Professional performance in a compact body.' },
  { id:9,  name:'Sony A7 IV Full-Frame Mirrorless, Body Only',     price:2499.00,oldPrice:2899.00,rating:4.9,orders: 195,img:'camera.png', category:'Electronics',      brand:'Sony',    feature:'Metallic',      shipping:'Free Shipping', sizes:['Body Only','Kit 28-70mm'],          colors:['Black'],                                                               desc:'33MP BSI-CMOS sensor, 4K 60p video, 759-point phase-detection AF, 10fps burst. Versatile full-frame for hybrid photographers and videographers.' },
  { id:10, name:'Dell XPS 15 OLED, Intel i9 32GB 1TB',             price:1799.00,oldPrice:2199.00,rating:4.7,orders: 320,img:'Laptop.png', category:'Electronics',      brand:'Dell',    feature:'Large Memory',  shipping:'Free Shipping', sizes:['16GB/512GB','32GB/1TB','64GB/2TB'],  colors:['Platinum Silver','Frost White'],                                        desc:'3.5K OLED InfinityEdge display, 13th Gen Intel Core i9, NVIDIA RTX 4060, 86Wh battery. The premium content creation laptop.' },
  { id:11, name:'MacBook Pro 16" M3 Pro, Space Black',             price:2499.00,oldPrice:2899.00,rating:4.9,orders: 512,img:'Laptop.png', category:'Electronics',      brand:'Apple',   feature:'Metallic',      shipping:'Free Shipping', sizes:['18GB/512GB','36GB/1TB'],            colors:['Space Black','Silver'],                                                desc:'M3 Pro chip with 12-core CPU and 18-core GPU, Liquid Retina XDR display, up to 22 hours battery, advanced camera system. For serious professionals.' },
  { id:12, name:'Samsung Galaxy Tab S9 Ultra 12GB/256GB',          price:999.00, oldPrice:1199.00,rating:4.5,orders: 445,img:'Tablet.png', category:'Electronics',      brand:'Samsung', feature:'Large Memory',  shipping:'Free Shipping', sizes:['256GB','512GB'],                     colors:['Graphite','Beige'],                                                    desc:'14.6" Dynamic AMOLED 2X display, Snapdragon 8 Gen 2, S Pen included, IP68 water resistance, DeX mode support. The ultimate Android tablet.' },
  { id:13, name:'Lenovo ThinkPad X1 Extreme Gen 5, 32GB',          price:1899.00,oldPrice:2299.00,rating:4.6,orders: 178,img:'Laptop.png', category:'Electronics',      brand:'Lenovo',  feature:'Large Memory',  shipping:'$4.99 Shipping',sizes:['16GB/512GB','32GB/1TB'],            colors:['Black'],                                                               desc:'16" 4K OLED display, Intel Core i9-12900H, NVIDIA GeForce RTX 3070 Ti, 90Wh battery. Built for creators and power users.' },
  // ── COMPUTER & TECH ──
  { id:14, name:'Apple MacBook Air 15" M2, Midnight',              price:1299.00,oldPrice:1499.00,rating:4.8,orders: 890,img:'Laptop.png', category:'Computer and tech',brand:'Apple',   feature:'Metallic',      shipping:'Free Shipping', sizes:['8GB/256GB','8GB/512GB','16GB/512GB'],colors:['Midnight','Starlight','Space Gray','Silver'],                          desc:'Fanless M2 chip, 15.3" Liquid Retina display, 18-hour battery, 1080p FaceTime HD camera. The perfect balance of power and portability.' },
  { id:15, name:'GoPro HERO12 Black 5.3K Action Camera',           price:399.00, oldPrice: 499.00,rating:4.6,orders: 780,img:'camera.png', category:'Computer and tech',brand:'Canon',   feature:'Metallic',      shipping:'Free Shipping', sizes:['Standard','Creator Edition'],       colors:['Black'],                                                               desc:'5.3K60 video, HyperSmooth 6.0 stabilization, HDR video, 27MP photos, waterproof to 33ft. Enduro battery for extended cold-weather shoots.' },
  { id:16, name:'Raspberry Pi 5 8GB + Starter Kit',                price:129.00, oldPrice: 179.00,rating:4.5,orders: 340,img:'Laptop.png', category:'Computer and tech',brand:'Dell',    feature:'8GB Ram',       shipping:'Free Shipping', sizes:['4GB Kit','8GB Kit'],                colors:['Green'],                                                               desc:'2.4GHz quad-core ARM Cortex-A76, PCIe 2.0, dual 4K HDMI output, dedicated camera and display interfaces. The most powerful Raspberry Pi ever.' },
  // ── WEARABLES ──
  { id:17, name:'Apple Watch Series 9 GPS+LTE 45mm, Midnight',     price:499.00, oldPrice: 599.00,rating:4.8,orders:1200,img:'Watch.png',  category:'Wearables',        brand:'Apple',   feature:'Metallic',      shipping:'Free Shipping', sizes:['41mm','45mm'],                      colors:['Midnight','Starlight','Silver','Red'],                                  desc:'S9 chip with double tap gesture, 2000 nits Always-On Retina display, precision Finding, on-device Siri, carbon neutral. Your healthiest watch yet.' },
  { id:18, name:'Samsung Galaxy Watch 6 Classic 47mm',             price:349.00, oldPrice: 429.00,rating:4.5,orders: 670,img:'Watch.png',  category:'Wearables',        brand:'Samsung', feature:'Metallic',      shipping:'Free Shipping', sizes:['43mm','47mm'],                      colors:['Black','Silver'],                                                      desc:'Rotating bezel, Advanced Sleep Coaching, BioActive Sensor 3-in-1, GPX route import, Wear OS with Galaxy Watch UI. Premium smartwatch experience.' },
  { id:19, name:'Garmin Fenix 7X Pro Solar Multisport GPS',        price:899.00, oldPrice:1099.00,rating:4.7,orders: 290,img:'Watch.png',  category:'Wearables',        brand:'Garmin',  feature:'Metallic',      shipping:'Free Shipping', sizes:['One Size'],                         colors:['Carbon Gray','Sapphire Solar','Silver'],                                desc:'Solar charging, LED flashlight, multiband GPS, up to 37 days battery, advanced training metrics, topographic maps. Built for the serious athlete.' },
  { id:20, name:'Fitbit Charge 6 Advanced Fitness Tracker',        price:159.00, oldPrice: 199.00,rating:4.2,orders: 920,img:'Watch.png',  category:'Wearables',        brand:'Fitbit',  feature:'Plastic cover', shipping:'Free Shipping', sizes:['One Size'],                         colors:['Obsidian','Porcelain','Coral'],                                         desc:'Built-in GPS, heart rate, SpO2, skin temperature, EDA sensor for stress management, 6-month Fitbit Premium trial. Your best daily health companion.' },
  // ── AUDIO ──
  { id:21, name:'Sony WH-1000XM5 Wireless Noise Cancelling',       price:348.00, oldPrice: 449.00,rating:4.8,orders:2100,img:'Headphone.png',category:'Audio',          brand:'Sony',    feature:'Metallic',      shipping:'Free Shipping', sizes:['One Size'],                         colors:['Black','Platinum Silver'],                                             desc:'Industry-leading noise cancellation with 8 microphones and 2 processors. 30-hour battery, crystal-clear hands-free calls, multipoint connection.' },
  { id:22, name:'Apple AirPods Pro 2nd Gen USB-C, White',          price:249.00, oldPrice: 299.00,rating:4.8,orders:3400,img:'Headphone.png',category:'Audio',          brand:'Apple',   feature:'Metallic',      shipping:'Free Shipping', sizes:['One Size'],                         colors:['White'],                                                               desc:'2x Active Noise Cancellation, Adaptive Audio, Personalized Spatial Audio, H2 chip, Conversation Awareness, USB-C MagSafe charging case.' },
  { id:23, name:'Bose QuietComfort Ultra Headphones',              price:429.00, oldPrice: 529.00,rating:4.7,orders: 560,img:'Headphone.png',category:'Audio',          brand:'Bose',    feature:'Metallic',      shipping:'Free Shipping', sizes:['One Size'],                         colors:['Black','White Smoke','Sandstone'],                                      desc:'World-class noise cancellation with Bose Immersive Audio, up to 24 hours with ANC on, CustomTune technology for personalized performance.' },
  { id:24, name:'Logitech G Pro X 2 Lightspeed Gaming Headset',    price:249.00, oldPrice: 329.00,rating:4.6,orders: 480,img:'head phne.png',category:'Audio',          brand:'Logitech',feature:'Plastic cover', shipping:'Free Shipping', sizes:['One Size'],                         colors:['Black','White'],                                                       desc:'50mm PRO-G 2 drivers, LIGHTSPEED wireless 2.4GHz, Blue VO!CE AI-powered mic, 50 hours battery. Tournament-proven performance.' },
  // ── MOBILE ACCESSORY ──
  { id:25, name:'Apple MagSafe 15W Wireless Charger',              price: 39.00, oldPrice:  49.00,rating:4.5,orders:4200,img:'Mobile.png', category:'Mobile accessory', brand:'Apple',   feature:'Metallic',      shipping:'Free Shipping', sizes:['1m Cable','2m Cable'],              colors:['White'],                                                               desc:'Perfectly aligned magnets enable faster wireless charging up to 15W for iPhone 12 and later. Attach and charge — like magic.' },
  { id:26, name:'Samsung 45W USB-C Super Fast Charger 2.0',        price: 29.99, oldPrice:  44.99,rating:4.4,orders:3100,img:'Mobile.png', category:'Mobile accessory', brand:'Samsung', feature:'Plastic cover', shipping:'Free Shipping', sizes:['45W','65W'],                        colors:['Black','White'],                                                       desc:'Super Fast Charging 2.0 technology, USB-C to USB-C cable included, compact design, wide compatibility with USB-C devices.' },
  { id:27, name:'Anker 24K MagSafe Power Bank, Wireless',          price: 89.99, oldPrice: 119.99,rating:4.6,orders:1800,img:'Mobile.png', category:'Mobile accessory', brand:'Anker',   feature:'Metallic',      shipping:'Free Shipping', sizes:['10000mAh','20000mAh'],              colors:['Black','White'],                                                       desc:'MagSafe compatible 15W wireless charging, 20W wired USB-C, 24,000mAh capacity, foldable kickstand, airline-safe. Never run out of power.' },
  // ── CLOTHES & WEAR ──
  { id:28, name:"Men's Premium Wool Overcoat, Camel Brown",        price:149.00, oldPrice: 219.00,rating:4.3,orders: 380,img:'Coat.png',   category:'Clothes and wear', brand:'Zara',    feature:'Plastic cover', shipping:'$3.99 Shipping',sizes:['XS','S','M','L','XL','XXL'],        colors:['Camel Brown','Charcoal','Navy','Olive'],                                desc:'80% wool blend, notched lapel, single-breasted with button closure, two side pockets, fully lined. Italian-crafted fabric for the modern gentleman.' },
  { id:29, name:"Men's Premium Cotton T-Shirt 5-Pack",             price: 39.99, oldPrice:  59.99,rating:4.2,orders:1450,img:'Bshirt.png', category:'Clothes and wear', brand:'H&M',    feature:'Plastic cover', shipping:'Free Shipping', sizes:['XS','S','M','L','XL','XXL','3XL'],  colors:['White Pack','Black Pack','Mixed Colors'],                               desc:'180 GSM Pima cotton, pre-shrunk, reinforced seams. Tagless for comfort. Classic crew neck regular fit. Machine washable at 40°C.' },
  { id:30, name:"Men's Slim Fit Dark Wash Jeans",                  price: 59.99, oldPrice:  89.99,rating:4.1,orders: 820,img:'KAcha.png',  category:'Clothes and wear', brand:'Levis',   feature:'Plastic cover', shipping:'Free Shipping', sizes:['28x30','30x30','30x32','32x30','32x32','34x32','36x32'], colors:['Dark Indigo','Medium Blue','Black'],  desc:"Levi's 511 slim fit, flex-stretch denim, 5-pocket styling. Comfortable from morning to night. The go-to everyday jeans for the modern man." },
  { id:31, name:'Leather Bifold Wallet with RFID Blocking',        price: 34.99, oldPrice:  54.99,rating:4.4,orders: 960,img:'Diary.png',  category:'Clothes and wear', brand:'Gucci',   feature:'Metallic',      shipping:'Free Shipping', sizes:['One Size'],                         colors:['Dark Brown','Black','Cognac'],                                          desc:'Full-grain vegetable-tanned leather, RFID-blocking technology, 6 card slots, 2 cash compartments, ultra-slim 8mm profile.' },
  { id:32, name:'Canvas Backpack 30L, Laptop Compartment',         price: 64.99, oldPrice:  89.99,rating:4.3,orders: 640,img:'Bbag.png',   category:'Clothes and wear', brand:'Gucci',   feature:'Metallic',      shipping:'Free Shipping', sizes:['20L','30L','40L'],                  colors:['Olive','Navy','Black','Tan'],                                           desc:'600D ripstop nylon, padded 15.6" laptop sleeve, USB charging port, ergonomic shoulder straps. TSA-friendly design for frequent travelers.' },
  // ── HOME INTERIORS ──
  { id:33, name:'Modular Sectional Sofa, Premium Fabric',          price:1299.00,oldPrice:1699.00,rating:4.4,orders: 195,img:'Sofa.png',   category:'Home interiors',   brand:'IKEA',    feature:'Large Memory',  shipping:'$19.99 Shipping',sizes:['2-Seater','3-Seater','L-Shape','U-Shape'], colors:['Light Grey','Dark Grey','Beige','Forest Green'],           desc:'High-resilience foam cushions, solid pine frame, stain-resistant fabric, tool-free modular assembly. Designed to last a lifetime.' },
  { id:34, name:'Philips Hue White & Color Ambiance Starter Kit',  price:199.00, oldPrice: 249.00,rating:4.6,orders: 880,img:'lamp.png',   category:'Home interiors',   brand:'Philips', feature:'Metallic',      shipping:'Free Shipping', sizes:['Starter Kit','Extension Pack'],     colors:['White'],                                                               desc:'16 million colors, Zigbee hub included, voice control with Alexa/Google, schedule and routines, compatible with Apple HomeKit.' },
  { id:35, name:'De\'Longhi Magnifica Evo Espresso Machine',       price:649.00, oldPrice: 849.00,rating:4.7,orders: 430,img:'coffe.png',  category:'Home interiors',   brand:'DeLonghi',feature:'Metallic',      shipping:'Free Shipping', sizes:['Standard','With Milk Frother'],    colors:['Black','Silver'],                                                      desc:'Bean-to-cup, built-in grinder with 13 settings, automatic milk frother, MyLatteArt function, up to 2 cups simultaneously. Barista quality at home.' },
  { id:36, name:'KitchenAid Artisan Stand Mixer 4.8L, Ice Blue',   price:449.00, oldPrice: 579.00,rating:4.8,orders: 560,img:'Katel.png',  category:'Home interiors',   brand:'Philips', feature:'Metallic',      shipping:'Free Shipping', sizes:['3.3L','4.8L','6.9L'],              colors:['Ice Blue','Empire Red','Onyx Black','Almond Cream'],                    desc:'10-speed motor, 59 touchpoints around the bowl, tilt-head design, compatible with 10+ optional attachments. Iconic design, professional results.' },
];
export default useCart;