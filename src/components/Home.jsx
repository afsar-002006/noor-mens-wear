import React, { useState, useEffect } from 'react';
import Hero from './Hero';
import { ArrowRight, Sparkles, MessageSquare, Phone, Gift, Users, CheckCircle2, Send, Heart } from 'lucide-react';
import { categories } from '../data/initialProducts';

export default function Home({ setActivePage, products, onCourierOrder }) {
  const [favorites, setFavorites] = useState({});
  const [subscribed, setSubscribed] = useState(false);
  const [emailInput, setEmailInput] = useState('');

  // 1. Scroll reveals & lookbook scrub effect
  useEffect(() => {
    const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const elements = document.querySelectorAll('.rv');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    elements.forEach((el, i) => {
      if (!RM) el.style.transitionDelay = (i % 4) * 70 + 'ms';
      else el.classList.add('in');
      io.observe(el);
    });

    let ticking = false;
    const handleScroll = () => {
      if (ticking || RM) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        
        const prog = document.getElementById('prog');
        const h = document.documentElement.scrollHeight - window.innerHeight;
        if (prog) {
          prog.style.transform = `scaleX(${h > 0 ? window.scrollY / h : 0})`;
        }

        const seasonImg = document.getElementById('seasonImg');
        if (seasonImg && seasonImg.parentElement) {
          const r = seasonImg.parentElement.getBoundingClientRect();
          if (r.bottom > 0 && r.top < window.innerHeight) {
            seasonImg.style.transform = `scale(1.12) translateY(${(r.top / window.innerHeight) * -26}px)`;
          }
        }

        const scrubs = document.querySelectorAll('[data-scrub]');
        scrubs.forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.bottom >= 0 && r.top <= window.innerHeight) {
            const p = Math.max(0, Math.min(1, 1 - (r.top - window.innerHeight * 0.25) / (window.innerHeight * 0.6)));
            el.style.setProperty('--p', p.toFixed(3));
          }
        });
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // 2. Count-up effect for Atelier stats
  useEffect(() => {
    const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nums = document.querySelectorAll('#atelier .acount b');
    if (!nums.length) return;

    if (RM) {
      nums.forEach(n => n.textContent = n.dataset.to);
      return;
    }

    const run = (n) => {
      const to = +n.dataset.to;
      const t0 = performance.now();
      const D = 1200;
      const step = (now) => {
        const p = Math.min(1, (now - t0) / D);
        const e = 1 - Math.pow(1 - p, 3);
        n.textContent = Math.round(to * e);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          run(e.target);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });

    nums.forEach(n => io.observe(n));

    return () => io.disconnect();
  }, []);

  const toggleFav = (id) => {
    setFavorites(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSignup = (e) => {
    e.preventDefault();
    if (!emailInput) return;
    setSubscribed(true);
    setEmailInput('');
  };

  const spotlightProducts = products.filter(p => p.isNewArrival && !p.isHidden).slice(0, 4);
  const displayProducts = products.filter(p => !p.isHidden).slice(0, 8);

  const categoryImages = {
    "Shirts": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&auto=format&fit=crop&q=80",
    "T-Shirts": "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=400&auto=format&fit=crop&q=80",
    "Jeans": "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&auto=format&fit=crop&q=80",
    "Pants": "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&auto=format&fit=crop&q=80"
  };

  return (
    <div className="bg-[#EFEDE8] text-[#101010]">
      {/* 1 · HERO STAGE COMPONENT */}
      <Hero setActivePage={setActivePage} />

      {/* 2 · WELCOME INTRO BLOCK WITH LOGO */}
      <section className="py-16 bg-[#E4E1DC] border-t border-b border-black/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center rv">
          <div className="w-20 h-20 bg-[#101010] rounded-full flex items-center justify-center overflow-hidden border-2 border-[#c19e3f] shadow-lg mx-auto mb-6 hover:scale-105 transition-transform duration-300">
            <img 
              src="/assets/logo.jpg" 
              alt="Noor Men's Wear Logo" 
              className="w-full h-full object-cover" 
            />
          </div>

          <div className="lbl text-[#c19e3f] mb-3">Welcome to Noor Men's Wear</div>
          
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#101010] tracking-tight uppercase mb-6 leading-tight">
            Crafting Elegance for the <span className="text-[#c19e3f]">Modern Gentleman</span>
          </h2>
          
          <p className="text-[#5A574F] text-base sm:text-lg font-light leading-relaxed mb-8 max-w-2xl mx-auto">
            Step inside a world of curated style, high-grade fabrics, and sharp silhouettes. Noor Men's Wear is your neighborhood's premier men's boutique in Tiruttani, dedicated to bringing you the best in daily essentials, sharp business wear, and bespoke group outfits.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => {
                setActivePage('collections');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="btn btn-gold"
            >
              <span>View Collections</span>
            </button>
            <button
              onClick={() => {
                setActivePage('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="btn-line"
            >
              Find Our Store
            </button>
          </div>
        </div>
      </section>

      {/* 3 · SPECIAL PROMOTIONS & COMBO DEALS */}
      <section className="py-16 bg-[#101010] text-[#EFEDE8]">
        <div className="wrap">
          <div className="text-center mb-12 rv">
            <span className="lbl text-[#c19e3f] block mb-2">Exclusive Deals & Custom Fitting</span>
            <h3 className="text-3xl sm:text-4xl font-extrabold uppercase">Special Promotions</h3>
            <p className="text-white/60 text-xs sm:text-sm max-w-md mx-auto mt-2 font-light">
              Explore our special combo packages and premium group custom outfits made for your special occasions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {/* Combo Offer Card */}
            <div className="rv bg-[#1A1A1A] border border-white/10 rounded-2xl p-8 shadow-xl relative overflow-hidden flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-28 h-28 overflow-hidden pointer-events-none">
                <div className="absolute top-4 -right-10 w-36 bg-[#c19e3f] text-[#101010] text-[9px] font-black text-center py-1 uppercase tracking-widest rotate-45">
                  Mega Deal
                </div>
              </div>
              
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="bg-[#c19e3f]/20 text-[#c19e3f] border border-[#c19e3f]/40 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    Limited Package
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-[#c19e3f]/10 border border-[#c19e3f]/30 flex items-center justify-center text-[#c19e3f]">
                    <Gift size={20} />
                  </div>
                </div>

                <h4 className="text-2xl sm:text-3xl font-extrabold mb-4 uppercase leading-tight text-white">
                  3 Shirts for <span className="text-[#c19e3f]">₹999 Only!</span>
                </h4>
                
                <p className="text-white/70 text-sm font-light leading-relaxed mb-6">
                  Elevate your daily wardrobe with high-quality casual & formal shirts. Mix and match any 3 shirts from our catalog for a special package discount.
                </p>

                <ul className="space-y-2.5 mb-8 text-xs text-white/80">
                  {[
                    "Premium cotton & light summer linen fabrics",
                    "Choose from solids, checks, stripes & patterns",
                    "Offer valid for sizes: M, L, XL",
                    "Complimentary custom fitting adjustments at store"
                  ].map((feature, idx) => (
                    <li key={idx} className="flex items-center">
                      <CheckCircle2 size={14} className="text-[#c19e3f] mr-2 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => {
                  setActivePage('collections');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="btn btn-gold w-full sm:w-auto self-start"
              >
                <span>Shop Combo Deal &rarr;</span>
              </button>
            </div>

            {/* Custom Group Shirts Card */}
            <div className="rv bg-[#1A1A1A] border border-white/10 rounded-2xl p-8 shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    Bespoke Tailoring
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                    <Users size={20} />
                  </div>
                </div>

                <h4 className="text-2xl sm:text-3xl font-extrabold mb-4 uppercase leading-tight text-white">
                  Custom Group & Bulk Orders
                </h4>
                
                <p className="text-white/70 text-sm font-light leading-relaxed mb-8">
                  Make your celebrations memorable with uniform family outfits. We stitch customized group shirts matching your theme for weddings, festivals, reunions & corporate events.
                </p>
              </div>

              <button
                onClick={() => {
                  setActivePage('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="btn w-full sm:w-auto self-start bg-indigo-600 text-white hover:bg-indigo-700"
              >
                <span>Enquire Now &rarr;</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4 · CATEGORIES STRIP */}
      <section id="cats">
        <div className="wrap row">
          <button 
            className="rv cat-card"
            onClick={() => {
              setActivePage('collections');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <div className="ph">
              <img src="https://cdn.jsdelivr.net/gh/VanhDc/aura-assets@sable-v2/sable/img/cat-men.webp" alt="Outerwear" loading="lazy" />
            </div>
            <div>
              <h3>Outerwear</h3>
              <p>Coats and overshirts cut with room to move.</p>
              <span className="go">Shop outerwear <i>&rarr;</i></span>
            </div>
          </button>

          <button 
            className="rv cat-card"
            onClick={() => {
              setActivePage('collections');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <div className="ph">
              <img src="https://cdn.jsdelivr.net/gh/VanhDc/aura-assets@sable-v2/sable/img/cat-women.webp" alt="Knitwear & Shirts" loading="lazy" />
            </div>
            <div>
              <h3>Shirts & Knitwear</h3>
              <p>Heavy gauge cottons & viscose, worn soft by the season.</p>
              <span className="go">Shop shirts <i>&rarr;</i></span>
            </div>
          </button>

          <button 
            className="rv cat-card"
            onClick={() => {
              setActivePage('collections');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <div className="ph">
              <img src="https://cdn.jsdelivr.net/gh/VanhDc/aura-assets@sable-v2/sable/img/cat-tailoring.webp" alt="Tailoring" loading="lazy" />
            </div>
            <div>
              <h3>Tailoring & Jeans</h3>
              <p>Banana fit denims and structured Lycra polo fit pants.</p>
              <span className="go">Shop tailoring <i>&rarr;</i></span>
            </div>
          </button>
        </div>
      </section>

      {/* 5 · WARDROBE DEPARTMENTS */}
      <section className="py-16 bg-[#DCD9D3] border-b border-black/10">
        <div className="wrap">
          <div className="text-center mb-10 rv">
            <span className="lbl text-[#54514C] block mb-1">Browse Categories</span>
            <h3 className="text-2xl sm:text-4xl font-extrabold uppercase">Shop by Wardrobe Department</h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <div 
                key={cat}
                onClick={() => {
                  setActivePage('collections');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="rv group cursor-pointer bg-[#E4E1DC] rounded-xl p-3 border border-black/10 hover:border-black/30 transition-all shadow-sm"
              >
                <div className="aspect-[4/3] rounded-lg overflow-hidden bg-slate-200 relative mb-3">
                  <img 
                    src={categoryImages[cat] || "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=300"}
                    alt={cat} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="flex items-center justify-between px-1">
                  <span className="font-bold uppercase text-xs sm:text-sm text-[#101010]">
                    {cat}
                  </span>
                  <ArrowRight size={14} className="text-[#8A8781] group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6 · FRESH ARRIVALS SPOTLIGHT */}
      {spotlightProducts.length > 0 && (
        <section className="py-16 bg-[#EFEDE8]">
          <div className="wrap">
            <div className="flex items-end justify-between mb-8 rv">
              <div>
                <span className="lbl text-[#c19e3f] block mb-1">Spotlight</span>
                <h3 className="text-2xl sm:text-3xl font-extrabold uppercase flex items-center gap-2">
                  <Sparkles size={20} className="text-[#c19e3f]" />
                  <span>Fresh Arrivals Spotlight</span>
                </h3>
              </div>
              <button
                onClick={() => {
                  setActivePage('new-arrivals');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="btn-line text-xs uppercase tracking-wider"
              >
                View All &rarr;
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {spotlightProducts.map((product) => (
                <div 
                  key={product.id}
                  onClick={() => onCourierOrder(product, product.sizes?.[0] || 'M', product.colors?.[0] || '')}
                  className="rv bg-[#E4E1DC] rounded-xl border border-black/10 p-3 hover:border-black/30 transition-all cursor-pointer group"
                >
                  <div className="aspect-[3/4] rounded-lg bg-[#DCD9D3] overflow-hidden relative mb-3">
                    {product.image ? (
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#8A8781] text-xs">No Image</div>
                    )}
                  </div>
                  <div className="px-1">
                    <span className="text-[9px] font-bold text-[#c19e3f] uppercase tracking-widest block mb-0.5">{product.category}</span>
                    <h4 className="font-bold text-[#101010] text-xs line-clamp-1">{product.name}</h4>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8A8781] mt-1 block">Contact Admin for Price</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7 · SEASON SPLIT */}
      <section id="season">
        <div className="grid">
          <div className="copy">
            <div className="kick lbl rv">New season drop</div>
            <h2 className="rv">New<br />vibes</h2>
            <p className="rv">
              Sixteen pieces, one palette, cut from the same three premium cloths. 
              Everything in the Noor drop works seamlessly with everything else in it.
            </p>
            <button 
              className="btn btn-gold rv"
              onClick={() => {
                setActivePage('collections');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <span>Explore the collection</span>
            </button>
          </div>
          <div className="shot">
            <img 
              id="seasonImg" 
              src="https://cdn.jsdelivr.net/gh/VanhDc/aura-assets@sable-v2/sable/img/season.webp"
              alt="Model in an open collar shirt" 
              loading="lazy" 
            />
          </div>
        </div>
      </section>

      {/* 8 · SERVICE ROW */}
      <section id="svc">
        <div className="wrap row">
          <div className="rv">
            <h4>Fast Courier Dispatch</h4>
            <p>Dispatched within 24 hours via express tracking across India.</p>
          </div>
          <div className="rv">
            <h4>Hassle-Free Returns</h4>
            <p>30 days easy exchange policy, door pickup available.</p>
          </div>
          <div className="rv">
            <h4>Made To Last</h4>
            <p>Hand-inspected fabrics with reinforced seams and precision stitching.</p>
          </div>
          <div className="rv">
            <h4>Direct WhatsApp Ordering</h4>
            <p>Instant order booking & customer support via WhatsApp.</p>
          </div>
        </div>
      </section>

      {/* 9 · BEST OF NOOR PRODUCT GRID */}
      <section id="shop">
        <div className="wrap">
          <div className="hd">
            <h2 className="rv">Best of Noor</h2>
            <button 
              className="btn-line rv"
              onClick={() => {
                setActivePage('collections');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              View all collections
            </button>
          </div>

          <div className="grid">
            {displayProducts.map((p) => (
              <article className="card rv" key={p.id}>
                <div className="ph">
                  <img 
                    src={p.image || "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600"} 
                    alt={p.name} 
                    loading="lazy" 
                  />
                  <button 
                    className="fav" 
                    aria-pressed={favorites[p.id] ? "true" : "false"}
                    aria-label={`Save ${p.name}`}
                    onClick={() => toggleFav(p.id)}
                  >
                    <svg viewBox="0 0 24 24">
                      <path d="M12 20.5 3.8 12.6a5 5 0 0 1 7.1-7l1.1 1.1 1.1-1.1a5 5 0 0 1 7.1 7Z" />
                    </svg>
                  </button>
                  <button 
                    className="add"
                    onClick={() => onCourierOrder(p, p.sizes?.[0] || 'M', p.colors?.[0] || '')}
                  >
                    Order via Courier
                  </button>
                </div>
                <div className="meta">
                  <div>
                    <div className="nm">{p.name}</div>
                    <div className="ct">{p.category}</div>
                  </div>
                  <div className="pr text-[11px] uppercase tracking-wider text-[#8A8781]">Contact Admin for Price</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10 · LOOKBOOK EDITORIAL MASONRY */}
      <section id="look">
        <div className="wrap">
          <div className="lhd">
            <div>
              <div className="lbl rv" style={{ marginBottom: '14px', color: 'var(--mid)' }}>Lookbook</div>
              <h2 className="rv">Autumn<br />2026</h2>
            </div>
            <p className="rv">
              Captured in high-contrast editorial lighting. 
              No retouches, no artificial starching — pure cloth character in motion.
            </p>
          </div>

          <div className="lgrid">
            <figure className="lg-a rv" data-scrub data-speed="0.06">
              <div className="ph">
                <img 
                  src="https://cdn.jsdelivr.net/gh/VanhDc/aura-assets@sable-v2/sable/img/look1.webp" 
                  alt="Overcoat & Wide Trouser Look" 
                  loading="lazy" 
                />
              </div>
              <figcaption><span>01</span> Overshirt, Wide trouser</figcaption>
            </figure>

            <figure className="lg-b rv" data-scrub data-speed="0.13">
              <div className="ph">
                <img 
                  src="https://cdn.jsdelivr.net/gh/VanhDc/aura-assets@sable-v2/sable/img/look2.webp" 
                  alt="Cable crew & overshirt look" 
                  loading="lazy" 
                />
              </div>
              <figcaption><span>02</span> Viscose Pattern, Lycra Fit</figcaption>
            </figure>

            <figure className="lg-c rv" data-scrub data-speed="0.03">
              <div className="ph">
                <img 
                  src="https://cdn.jsdelivr.net/gh/VanhDc/aura-assets@sable-v2/sable/img/season.webp" 
                  alt="Portrait open collar" 
                  loading="lazy" 
                />
              </div>
              <figcaption><span>03</span> Open collar, worn relaxed</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 11 · CLOTH SHOWCASE */}
      <section id="cloth">
        <div className="cgrid">
          <div className="ccopy">
            <div className="lbl rv" style={{ marginBottom: '16px', color: 'var(--mid)' }}>The cloth</div>
            <h2 className="rv">Three cloths,<br />all season.</h2>
            <p className="rv">
              We source high-grade combed cottons, Japanese dry cottons, and high-stretch Lycra blends. 
              Built to hold their structure season after season.
            </p>
            <dl className="rv">
              <div><dt>Melton Wool & Heavy Cotton</dt><dd>620 gsm · Premium Mill</dd></div>
              <div><dt>Dry Cotton Linen</dt><dd>340 gsm · Breathable Weave</dd></div>
              <div><dt>Lycra Stretch</dt><dd>7 Gauge · Ultra-Durable Fit</dd></div>
            </dl>
          </div>

          <figure className="cshot rv vband" data-speed="0.05">
            <video 
              src="https://cdn.jsdelivr.net/gh/VanhDc/aura-assets@sable-v2/sable/img/cloth.mp4" 
              poster="https://cdn.jsdelivr.net/gh/VanhDc/aura-assets@sable-v2/sable/img/cloth.webp" 
              muted 
              loop 
              playsInline 
              autoPlay
              aria-label="Macro of charcoal melton wool moving in a draught"
            />
          </figure>
        </div>
      </section>

      {/* 12 · ATELIER / STUDIO */}
      <section id="atelier">
        <div className="agrid">
          <figure className="ashot rv">
            <img 
              src="https://cdn.jsdelivr.net/gh/VanhDc/aura-assets@sable-v2/sable/img/atelier.webp" 
              alt="Tailor hands sewing garment" 
              loading="lazy" 
            />
          </figure>
          <div className="acopy">
            <div className="lbl rv" style={{ marginBottom: '16px', color: 'rgba(239,237,232,.5)' }}>The Studio</div>
            <h2 className="rv">Eleven artisans,<br />one floor.</h2>
            <p className="rv">
              Every design is conceptualized and hand-finished by master tailors. 
              Limited small runs guarantee exclusivity and zero mass-market waste.
            </p>
            <div className="acount rv">
              <div><b data-to="11">0</b><span>Artisans</span></div>
              <div><b data-to="42">0</b><span>Styles a year</span></div>
              <div><b data-to="120">0</b><span>Units per run</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* 13 · CUSTOMER TESTIMONIAL & STORE LOCATION BANNER */}
      <section className="py-20 bg-[#101010] text-white text-center border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 rv">
          <span className="text-[#c19e3f] text-5xl font-serif block mb-2">“</span>
          <p className="text-xl sm:text-2xl font-light italic leading-relaxed text-white/90 mb-6">
            "Noor Men's Wear is hands-down the best boutique in our neighborhood. The shirts are premium quality and the service is extremely friendly. Whenever I need a smart casual or formal outfit, this is my first choice."
          </p>
          <span className="lbl text-[#c19e3f] block mb-8">- Local Resident, Tiruttani</span>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 border-t border-white/15 pt-6 max-w-md mx-auto text-xs text-white/70">
            <div className="flex items-center space-x-2">
              <Phone size={14} className="text-[#c19e3f]" />
              <span>+91 90802 45745</span>
            </div>
            <div className="hidden sm:block h-4 w-px bg-white/20"></div>
            <div className="flex items-center space-x-2">
              <MessageSquare size={14} className="text-emerald-400" />
              <span>WhatsApp Active</span>
            </div>
          </div>
        </div>
      </section>

      {/* 14 · NEWSLETTER SIGNUP */}
      <section id="signup">
        <div className="wrap">
          <h2 className="rv">First look, first run.</h2>
          <p className="rv">
            Runs are small and sell out quickly. Subscribe to receive private VIP previews before new archive drops go live.
          </p>
          <form className="rv" onSubmit={handleSignup}>
            <input 
              type="email" 
              required 
              placeholder="you@email.com" 
              aria-label="Email address"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
            />
            <button className="btn btn-gold" type="submit">
              <span>Join the list</span>
            </button>
          </form>
          <div className={`ok ${subscribed ? 'on' : ''}`} role="status">
            You are on the list. Look out for Thursday VIP access.
          </div>
        </div>
      </section>
    </div>
  );
}


