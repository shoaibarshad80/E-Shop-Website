import React, { useState } from 'react';
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram, FaYoutube } from 'react-icons/fa';
import { MdEmail, MdKeyboardArrowUp } from 'react-icons/md';

const Footer = () => {
  const [email,      setEmail]      = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = () => {
    if (email.trim()) { setSubscribed(true); setEmail(''); }
  };

  const footerLinks = {
    'About':       ['About Us', 'Find store', 'Categories', 'Blogs'],
    'Partnership': ['About Us', 'Find store', 'Categories', 'Blogs'],
    'Information': ['Help Center', 'Money Refund', 'Shipping', 'Contact us'],
    'For users':   ['Login', 'Register', 'Settings', 'My Orders'],
  };

  const socials = [FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram, FaYoutube];

  return (
    <footer style={{ background: '#ffffff', borderTop: '1px solid #e8eaed' }}>

      {/* ── Newsletter strip ── */}
      <div style={{ background: '#f5f7fa', borderBottom: '1px solid #e8eaed' }}>
        <div className="footer-container">
          {subscribed ? (
            <div style={{ textAlign: 'center', padding: '32px 0' }}>
              <span style={{ color: '#198754', fontWeight: 700, fontSize: '16px' }}>✓ Thank you for subscribing!</span>
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '36px 0' }}>
              <h5 style={{ fontWeight: 700, fontSize: '17px', color: '#1c1c1e', margin: '0 0 6px' }}>
                Subscribe on our newsletter
              </h5>
              <p style={{ fontSize: '13px', color: '#8b96a5', margin: '0 0 20px' }}>
                Get daily news on upcoming offers from many suppliers all over the world
              </p>
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <div className="nl-group" style={{ maxWidth: '420px', width: '100%' }}>
                  <span className="nl-icon"><MdEmail size={17} color="#bbb" /></span>
                  <input
                    type="email"
                    className="nl-input"
                    placeholder="Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleSubscribe()}
                  />
                  <button className="nl-btn" onClick={handleSubscribe}>Subscribe</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Main footer body ── */}
      <div className="footer-container" style={{ padding: '44px 40px 40px' }}>
        <div style={{ display: 'flex', gap: '0', flexWrap: 'wrap' }}>

          {/* ── Brand column ── */}
          <div style={{ flex: '0 0 260px', paddingRight: '40px', marginBottom: '24px' }}>

            {/* Logo: blue bag icon + E-Shop text */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <div style={{
            
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                {/* Shopping bag icon inline SVG — matches the screenshot */}
                
              </div>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQzTqf4PP114GWttWIg40iuC5fec3-4dA11w&s"
                   alt="Logo" style={{ width:'38px' }} className="me-2 rounded-1"/>
              <span style={{ fontSize: '21px', fontWeight: 800, color: '#0d6efd', letterSpacing: '-0.4px' }}>
                E-Shop
              </span>
            </div>

            <p style={{ fontSize: '13px', color: '#8b96a5', lineHeight: '1.75', margin: '0 0 20px', maxWidth: '200px' }}>
              Best information about the company goes here but now lorem ipsum is
            </p>

            {/* Social icons row — small grey circles exactly like the image */}
            <div style={{ display: 'flex', gap: '8px' }}>
              {socials.map((Icon, i) => (
                <a key={i} href="#" style={{
                  width: '32px', height: '32px', borderRadius: '50%',
                  background: '#e8edf2', color: '#8b96a5',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  textDecoration: 'none', transition: 'all 0.2s ease', flexShrink: 0,
                }}
                  onMouseEnter={e => { e.currentTarget.style.background='#0d6efd'; e.currentTarget.style.color='white'; e.currentTarget.style.transform='translateY(-2px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background='#e8edf2'; e.currentTarget.style.color='#8b96a5'; e.currentTarget.style.transform='translateY(0)'; }}
                >
                  <Icon size={13} />
                </a>
              ))}
            </div>
          </div>

          {/* ── Link columns ── */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} style={{ flex: '1 1 130px', minWidth: '120px', marginBottom: '24px' }}>
              <h6 style={{ fontWeight: 700, fontSize: '15px', color: '#1c1c1e', margin: '0 0 18px' }}>
                {title}
              </h6>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {links.map(link => (
                  <li key={link} style={{ marginBottom: '11px' }}>
                    <a href="#" style={{ fontSize: '13px', color: '#8b96a5', textDecoration: 'none', transition: 'color 0.18s', display: 'block' }}
                      onMouseEnter={e => e.currentTarget.style.color='#0d6efd'}
                      onMouseLeave={e => e.currentTarget.style.color='#8b96a5'}>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* ── Get app column ── */}
          <div style={{ flex: '0 0 160px', marginBottom: '24px' }}>
            <h6 style={{ fontWeight: 700, fontSize: '15px', color: '#1c1c1e', margin: '0 0 18px' }}>
              Get app
            </h6>
            {/* App Store — black badge stacked on top */}
            <a href="#" style={{ display: 'block', marginBottom: '10px', transition: 'opacity 0.2s, transform 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.opacity='0.85'; e.currentTarget.style.transform='translateY(-1px)'; }}
              onMouseLeave={e => { e.currentTarget.style.opacity='1'; e.currentTarget.style.transform='translateY(0)'; }}>
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
                alt="App Store"
                style={{ height: '38px', width: 'auto', display: 'block' }}
              />
            </a>
            {/* Google Play — black badge below */}
            <a href="#" style={{ display: 'block', transition: 'opacity 0.2s, transform 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.opacity='0.85'; e.currentTarget.style.transform='translateY(-1px)'; }}
              onMouseLeave={e => { e.currentTarget.style.opacity='1'; e.currentTarget.style.transform='translateY(0)'; }}>
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                alt="Google Play"
                style={{ height: '38px', width: 'auto', display: 'block' }}
              />
            </a>
          </div>

        </div>
      </div>

      {/* ── Bottom copyright bar ── */}
      <div style={{ background: '#f5f7fa', borderTop: '1px solid #e8eaed' }}>
        <div className="footer-container" style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '14px 40px',
        }}>
          <span style={{ fontSize: '13px', color: '#8b96a5' }}>© 2023 Ecommerce.</span>
          <button style={{
            background: 'none', border: 'none', fontSize: '13px', color: '#1c1c1e',
            fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '2px',
            padding: '4px 8px', borderRadius: '6px', transition: 'background 0.15s',
          }}
            onMouseEnter={e => e.currentTarget.style.background='#e8edf2'}
            onMouseLeave={e => e.currentTarget.style.background='none'}>
            English <MdKeyboardArrowUp size={16} />
          </button>
        </div>
      </div>

      <style>{`
        .footer-container {
          width: 100%;
          max-width: 100%;
          padding-left: 40px;
          padding-right: 40px;
          box-sizing: border-box;
        }
        .nl-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 32px;
          padding: 36px 0;
          flex-wrap: wrap;
        }
        .nl-text { flex: 1; min-width: 200px; }
        .nl-form { flex: 0 0 420px; max-width: 100%; }
        .nl-group {
          display: flex;
          align-items: center;
          border: 1.5px solid #e0e6ef;
          border-radius: 8px;
          overflow: hidden;
          background: white;
          transition: border-color 0.2s;
        }
        .nl-group:focus-within { border-color: #0d6efd; }
        .nl-icon { padding: 0 12px; background: white; display: flex; align-items: center; }
        .nl-input {
          flex: 1; border: none; outline: none; font-size: 14px;
          padding: 11px 8px; background: white; color: #333;
        }
        .nl-btn {
          background: #0d6efd; color: white; font-weight: 600; font-size: 14px;
          padding: 11px 24px; border: none; cursor: pointer; white-space: nowrap;
          transition: background 0.2s;
        }
        .nl-btn:hover { background: #0a58ca; }
        @media (max-width: 767px) {
          .nl-row { flex-direction: column; align-items: stretch; }
          .nl-form { flex: 1 1 100%; }
          .footer-container { padding-left: 20px !important; padding-right: 20px !important; }
        }
      `}</style>
    </footer>
  );
};

export default Footer;