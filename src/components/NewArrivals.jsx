import React, { useState } from 'react';
import { ArrowRight, Send, Sparkles } from 'lucide-react';

const SHOP_WHATSAPP_NUMBER = "919080245745"; 

export default function NewArrivals({ products, setActivePage, onCourierOrder }) {
  const [cardSelectedSizes, setCardSelectedSizes] = useState({});
  const [cardSelectedColors, setCardSelectedColors] = useState({});

  const newArrivals = products.filter(
    (product) => product.isNewArrival && !product.isHidden
  ).slice(0, 8);

  const handleSizeSelect = (productId, size) => {
    setCardSelectedSizes((prev) => ({ ...prev, [productId]: size }));
  };

  const handleColorSelect = (productId, color) => {
    setCardSelectedColors((prev) => ({ ...prev, [productId]: color }));
  };

  const sendWhatsAppEnquiry = (product) => {
    const selectedSize = cardSelectedSizes[product.id] || (product.sizes?.length > 0 ? product.sizes[0] : 'N/A');
    const selectedColor = cardSelectedColors[product.id] || (product.colors && product.colors.length > 0 ? product.colors[0] : null);
    
    let message = `Hello NOOR MENS WEAR! I am interested in inquiring about the following product from your New Arrivals:
    
✨ *Product:* ${product.name}`;

    if (selectedColor) message += `\n🎨 *Style/Color:* ${selectedColor}`;

    message += `\n🏷️ *Category:* ${product.category}\n📏 *Selected Size:* ${selectedSize}\n\nPlease let me know if this is currently available in stock. Thank you!`;

    const encodedText = encodeURIComponent(message);
    window.open(`https://wa.me/${SHOP_WHATSAPP_NUMBER}?text=${encodedText}`, '_blank');
  };

  return (
    <section className="py-16 bg-[#101010] text-[#EFEDE8] min-h-screen">
      <div className="wrap">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-white/10 pb-8">
          <div className="mb-4 md:mb-0">
            <span className="lbl text-[#c19e3f] block mb-2">Just Drop</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight uppercase">
              New Arrivals
            </h2>
            <p className="text-white/60 text-xs sm:text-sm mt-2 font-light max-w-lg">
              Upgrade your wardrobe with our latest season additions. Handpicked premium quality outfits made in limited runs.
            </p>
          </div>
          
          <button
            onClick={() => {
              setActivePage('collections');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="btn-line text-xs uppercase tracking-widest text-[#c19e3f]"
          >
            <span>View All Collections &rarr;</span>
          </button>
        </div>

        {/* Catalog Grid */}
        {newArrivals.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {newArrivals.map((product) => {
              const selectedSize = cardSelectedSizes[product.id] || (product.sizes?.length > 0 ? product.sizes[0] : null);
              const selectedColor = cardSelectedColors[product.id] || (product.colors && product.colors.length > 0 ? product.colors[0] : null);

              return (
                <div 
                  key={product.id} 
                  className="bg-[#1A1A1A] border border-white/10 rounded-xl overflow-hidden flex flex-col h-full group"
                >
                  <div className="relative aspect-[3/4] bg-[#111111] overflow-hidden shrink-0">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-white/40">
                        <span className="text-xs uppercase tracking-wider">No image</span>
                      </div>
                    )}
                  </div>

                  <div className="p-4 flex flex-col flex-grow">
                    <span className="text-[10px] font-bold text-[#c19e3f] uppercase tracking-widest mb-1">
                      {product.category}
                    </span>
                    <h3 className="font-bold text-[#EFEDE8] text-sm sm:text-base line-clamp-1 mb-1">
                      {product.name}
                    </h3>
                    <p className="text-xs text-white/60 line-clamp-2 mb-3 leading-relaxed font-light">
                      {product.description || "Fresh arrival crafted from selected materials for maximum visual aesthetics."}
                    </p>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-white/60 mb-3 block">Contact Admin for Price</span>

                    {/* Color selection */}
                    {product.colors && product.colors.length > 0 && (
                      <div className="mb-3 border-t border-white/10 pt-2.5">
                        <span className="block text-[9px] font-bold text-white/50 uppercase tracking-wider mb-1">
                          Style:
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {product.colors.map((color) => {
                            const activeColor = cardSelectedColors[product.id] || product.colors[0];
                            return (
                              <button
                                key={color}
                                type="button"
                                onClick={() => handleColorSelect(product.id, color)}
                                className={`h-5 px-1.5 rounded text-[9px] font-semibold tracking-wide transition-all cursor-pointer ${
                                  activeColor === color
                                    ? 'bg-[#c19e3f] text-[#101010]'
                                    : 'bg-[#101010] text-[#EFEDE8] border border-white/10'
                                }`}
                              >
                                {color}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Size Selector */}
                    <div className="mb-4">
                      <span className="block text-[9px] font-bold text-white/50 uppercase tracking-wider mb-1">
                        Size:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {product.sizes && product.sizes.length > 0 ? (
                          product.sizes.map((size) => (
                            <button
                              key={size}
                              type="button"
                              onClick={() => handleSizeSelect(product.id, size)}
                              className={`h-5 min-w-[22px] px-1 rounded text-[9px] font-semibold transition-all cursor-pointer ${
                                selectedSize === size
                                  ? 'bg-[#c19e3f] text-[#101010]'
                                  : 'bg-[#101010] text-[#EFEDE8] border border-white/10'
                              }`}
                            >
                              {size}
                            </button>
                          ))
                        ) : (
                          <span className="text-[10px] text-white/40">Free Size</span>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-2 mt-auto pt-2">
                      <button
                        onClick={() => sendWhatsAppEnquiry(product)}
                        className="p-2.5 bg-[#101010] hover:bg-[#c19e3f] hover:text-[#101010] text-[#EFEDE8] border border-white/10 rounded-lg transition-all cursor-pointer flex items-center justify-center shrink-0"
                        title="Enquire on WhatsApp"
                      >
                        <Send size={14} />
                      </button>
                      <button
                        onClick={() => onCourierOrder(product, selectedSize, selectedColor)}
                        className="flex-grow flex items-center justify-center bg-[#c19e3f] hover:bg-[#d1b85e] text-[#101010] rounded-lg font-bold text-xs py-2.5 uppercase tracking-wider transition-all cursor-pointer"
                      >
                        <span>Courier Order</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 bg-[#1A1A1A] rounded-xl border border-white/10 max-w-xl mx-auto">
            <Sparkles className="mx-auto text-white/40 mb-3" size={40} />
            <h3 className="text-base font-bold text-[#EFEDE8] mb-1">New collections coming soon!</h3>
            <p className="text-white/60 text-xs max-w-xs mx-auto font-light">
              We are currently updating our arrivals catalog.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

