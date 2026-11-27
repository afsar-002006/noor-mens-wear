import React from 'react';

export default function Footer({ setActivePage }) {
  const handleLinkClick = (id) => {
    setActivePage(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="sable-footer">
      <div className="wrap">
        <div className="cols">
          <div>
            <div className="mk">NOOR</div>
            <address>
              R C Complex, MPS Salai<br />
              Tiruttani, Tamil Nadu - 631209<br /><br />
              +91 90802 45745<br />
              info@noormenswear.com
            </address>
          </div>

          <div>
            <h4>Shop</h4>
            <button className="f-link" onClick={() => handleLinkClick('collections')}>Outerwear</button>
            <button className="f-link" onClick={() => handleLinkClick('collections')}>Shirts & Knitwear</button>
            <button className="f-link" onClick={() => handleLinkClick('collections')}>Tailoring & Jeans</button>
            <button className="f-link" onClick={() => handleLinkClick('branded')}>Branded Sale</button>
          </div>

          <div>
            <h4>Help</h4>
            <button className="f-link" onClick={() => handleLinkClick('courier-order')}>Order by Courier</button>
            <button className="f-link" onClick={() => handleLinkClick('contact')}>Store Location</button>
            <button className="f-link" onClick={() => handleLinkClick('contact')}>WhatsApp Support</button>
            <button className="f-link" onClick={() => handleLinkClick('contact')}>Repairs & Tailoring</button>
          </div>

          <div>
            <h4>Studio</h4>
            <button className="f-link" onClick={() => handleLinkClick('home')}>Our Cloth</button>
            <button className="f-link" onClick={() => handleLinkClick('new-arrivals')}>New In</button>
            <button className="f-link" onClick={() => handleLinkClick('admin')}>Admin Portal</button>
          </div>
        </div>

        <div className="legal">
          <span>© {new Date().getFullYear()} NOOR MENS WEAR LTD · Tiruttani Flagship</span>
          <span>Prices include GST · Express Shipping across India</span>
        </div>
      </div>
    </footer>
  );
}

