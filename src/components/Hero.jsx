import React, { useEffect } from 'react';

export default function Hero({ setActivePage }) {

  useEffect(() => {
    const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (RM) {
      document.querySelectorAll('.hv').forEach(e => e.classList.add('on'));
      return;
    }

    const order = ['h1', 'hm', 'h2', 'h3'];
    const timers = order.map((id, i) => 
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.classList.add('on');
      }, 120 + i * 140)
    );

    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const y = window.scrollY;
        if (y > window.innerHeight * 1.2) return;
        const model = document.getElementById('hm');
        const back = document.querySelector('#hero .word.back');
        if (model) model.style.transform = `translateY(${y * -0.06}px) scale(${1 + y * 0.00006})`;
        if (back) back.style.transform = `translateY(${y * 0.14}px)`;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      timers.forEach(t => clearTimeout(t));
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header id="hero">
      <div className="wrap" style={{ width: '100%' }}>
        <div className="tl hv" id="h1">
          <p>Fashion<br />that moves<br />with you.</p>
          <div className="rule"></div>
        </div>

        <div className="stage">
          <div className="word back" aria-hidden="true">
            <b id="wb">NOOR</b>
          </div>
          <img 
            className="model hv" 
            id="hm" 
            src="https://cdn.jsdelivr.net/gh/VanhDc/aura-assets@sable-v2/sable/img/model.png"
            alt="Model walking in luxury monochrome menswear"
          />
        </div>

        <div className="br hv" id="h2">
          <p>Autumn<br />collection<br />2026</p>
        </div>

        <div className="acts hv" id="h3">
          <button 
            className="btn btn-gold" 
            onClick={() => {
              setActivePage('collections');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <span>Shop the collection</span>
          </button>
          <button 
            className="btn-line"
            onClick={() => {
              setActivePage('new-arrivals');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            Explore new in
          </button>
        </div>
      </div>
    </header>
  );
}

