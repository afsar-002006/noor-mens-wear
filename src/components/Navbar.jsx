import React, { useState } from 'react';

export default function Navbar({ activePage, setActivePage, bagCount = 0 }) {
  const [logoClicks, setLogoClicks] = useState(0);
  const [clickTimeout, setClickTimeout] = useState(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleNavClick = (id) => {
    setActivePage(id);
    setIsMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogoClick = () => {
    handleNavClick('home');
    setLogoClicks((prev) => {
      const nextCount = prev + 1;
      if (nextCount >= 5) {
        setActivePage('admin');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return 0;
      }
      if (clickTimeout) clearTimeout(clickTimeout);
      const timeout = setTimeout(() => {
        setLogoClicks(0);
      }, 2000);
      setClickTimeout(timeout);
      return nextCount;
    });
  };

  return (
    <>
      {/* ── Marquee Announcement Bar ──────────────────────────── */}
      <div className="ann" aria-label="Store Announcement">
        <div className="row">
          <div className="tk">
            <span>3 Shirts for ₹999 Only! (M, L, XL)</span><i>/</i>
            <span>Complimentary shipping over ₹1500</span><i>/</i>
            <span>Custom Group Shirts & Bulk Orders</span><i>/</i>
            <span>Made in limited runs</span><i>/</i>
            <span>30 day returns</span><i>/</i>
          </div>
          <div className="tk" aria-hidden="true">
            <span>3 Shirts for ₹999 Only! (M, L, XL)</span><i>/</i>
            <span>Complimentary shipping over ₹1500</span><i>/</i>
            <span>Custom Group Shirts & Bulk Orders</span><i>/</i>
            <span>Made in limited runs</span><i>/</i>
            <span>30 day returns</span><i>/</i>
          </div>
        </div>
      </div>

      {/* ── Sticky Luxury Nav ──────────────────────────────────── */}
      <nav className="sable-nav">
        <div className="wrap bar">
          <ul>
            <li>
              <button 
                onClick={() => handleNavClick('collections')}
                className={activePage === 'collections' ? 'active' : ''}
              >
                Collections
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavClick('new-arrivals')}
                className={activePage === 'new-arrivals' ? 'active' : ''}
              >
                New In
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavClick('branded')}
                className={activePage === 'branded' ? 'active' : ''}
              >
                Branded
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavClick('courier-order')}
                className={activePage === 'courier-order' ? 'active' : ''}
              >
                Courier Order
              </button>
            </li>
          </ul>

          <div className="mk flex items-center space-x-2 cursor-pointer justify-center" onClick={handleLogoClick} title="NOOR MENS WEAR">
            <div className="w-8 h-8 rounded-full overflow-hidden border border-black/20 shrink-0">
              <img src="/assets/logo.jpg" alt="Noor Logo" className="w-full h-full object-cover" />
            </div>
            <span>NOOR</span>
          </div>

          <div className="util">
            <span 
              className="hide-mob"
              onClick={() => handleNavClick('contact')}
            >
              Contact
            </span>
            <span 
              className="hide-mob"
              onClick={() => handleNavClick('admin')}
            >
              Admin
            </span>
            <button 
              onClick={() => handleNavClick('courier-order')}
              className="font-semibold text-xs tracking-widest uppercase cursor-pointer"
            >
              Bag (<b id="bagn">{bagCount}</b>)
            </button>
            
            {/* Mobile menu trigger */}
            <button 
              className="lg:hidden ml-2 font-bold text-xs uppercase tracking-widest text-slate-900 border border-slate-900/20 px-2 py-1 rounded"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
            >
              {isMobileOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>

        {/* Mobile menu slide down */}
        {isMobileOpen && (
          <div className="lg:hidden border-t border-slate-300/60 bg-[#EFEDE8] px-6 py-4 space-y-3 font-medium text-xs tracking-widest uppercase">
            <div>
              <button 
                onClick={() => handleNavClick('home')}
                className="w-full text-left py-2 border-b border-slate-300/40"
              >
                Home
              </button>
            </div>
            <div>
              <button 
                onClick={() => handleNavClick('collections')}
                className="w-full text-left py-2 border-b border-slate-300/40"
              >
                Collections
              </button>
            </div>
            <div>
              <button 
                onClick={() => handleNavClick('new-arrivals')}
                className="w-full text-left py-2 border-b border-slate-300/40"
              >
                New Arrivals
              </button>
            </div>
            <div>
              <button 
                onClick={() => handleNavClick('branded')}
                className="w-full text-left py-2 border-b border-slate-300/40"
              >
                Branded Items
              </button>
            </div>
            <div>
              <button 
                onClick={() => handleNavClick('courier-order')}
                className="w-full text-left py-2 border-b border-slate-300/40"
              >
                Courier Order
              </button>
            </div>
            <div>
              <button 
                onClick={() => handleNavClick('contact')}
                className="w-full text-left py-2 border-b border-slate-300/40"
              >
                Contact Us
              </button>
            </div>
            <div>
              <button 
                onClick={() => handleNavClick('admin')}
                className="w-full text-left py-2 text-gold-700 font-bold"
              >
                Admin Panel
              </button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}

