import React, { useState, useMemo } from 'react';
import { Search, ShoppingBag, Send, AlertCircle, Sparkles } from 'lucide-react';
import { categories as initialCategories, allSizes } from '../data/initialProducts';

const SHOP_WHATSAPP_NUMBER = "919080245745"; 

export default function Collections({ products, categories: supabaseCategories = [], onCourierOrder }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSizeFilter, setSelectedSizeFilter] = useState('All');
  
  const [cardSelectedSizes, setCardSelectedSizes] = useState({});
  const [cardSelectedColors, setCardSelectedColors] = useState({});

  const dynamicCategories = useMemo(() => {
    if (supabaseCategories && supabaseCategories.length > 0) {
      return supabaseCategories;
    }
    const fromProducts = products.filter(p => !p.isHidden).map(p => p.category).filter(Boolean);
    return [...new Set([...initialCategories, ...fromProducts])];
  }, [supabaseCategories, products]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      if (product.isHidden) return false;
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            (product.description && product.description.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesSize = selectedSizeFilter === 'All' || (product.sizes && product.sizes.includes(selectedSizeFilter));
      return matchesCategory && matchesSearch && matchesSize;
    });
  }, [products, selectedCategory, searchQuery, selectedSizeFilter]);

  const handleSizeSelect = (productId, size) => {
    setCardSelectedSizes((prev) => ({ ...prev, [productId]: size }));
  };

  const handleColorSelect = (productId, color) => {
    setCardSelectedColors((prev) => ({ ...prev, [productId]: color }));
  };

  const sendWhatsAppEnquiry = (product) => {
    const selectedSize = cardSelectedSizes[product.id] || (product.sizes?.length > 0 ? product.sizes[0] : 'N/A');
    const selectedColor = cardSelectedColors[product.id] || (product.colors && product.colors.length > 0 ? product.colors[0] : null);
    
    let message = `Hello NOOR MENS WEAR! I am interested in inquiring about the following product:
    
🛍️ *Product:* ${product.name}`;

    if (selectedColor) message += `\n🎨 *Style/Color:* ${selectedColor}`;

    message += `\n🏷️ *Category:* ${product.category}\n📏 *Size:* ${selectedSize}\n\nPlease let me know if this is currently available in stock. Thank you!`;

    const encodedText = encodeURIComponent(message);
    window.open(`https://wa.me/${SHOP_WHATSAPP_NUMBER}?text=${encodedText}`, '_blank');
  };

  return (
    <section className="py-12 bg-[#EFEDE8] min-h-screen text-[#101010]">
      <div className="wrap">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <div className="lbl text-xs text-[#8A8781] mb-2">Noor Mens Wear</div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight uppercase mb-3">
            Our Collections
          </h2>
          <p className="text-[#8A8781] text-xs sm:text-sm font-light leading-relaxed">
            Browse our curated menswear releases. Select your fit and order via Courier, or chat directly on WhatsApp.
          </p>
        </div>

        {/* Filter controls container */}
        <div className="bg-[#E4E1DC] rounded-xl border border-black/10 p-4 sm:p-6 mb-10 space-y-6">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Box */}
            <div className="relative w-full md:max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8A8781]" size={18} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products (e.g. overshirt, denim)..."
                className="w-full bg-[#EFEDE8] border border-black/15 focus:border-[#101010] rounded-lg py-3 pl-12 pr-4 text-xs sm:text-sm text-[#101010] placeholder-[#8A8781] outline-none"
              />
            </div>

            {/* Size Filter Dropdown */}
            <div className="flex items-center space-x-3 w-full md:w-auto justify-between md:justify-end">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#8A8781] shrink-0">Filter Size:</span>
              <select
                value={selectedSizeFilter}
                onChange={(e) => setSelectedSizeFilter(e.target.value)}
                className="bg-[#EFEDE8] border border-black/15 focus:border-[#101010] rounded-lg px-4 py-3 text-xs sm:text-sm text-[#101010] outline-none cursor-pointer min-w-[130px]"
              >
                <option value="All">All Sizes</option>
                {allSizes.map((size) => (
                  <option key={size} value={size}>{size}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Categories Wrap Bar (No Horizontal Swiping on Mobile) */}
          <div className="border-t border-black/10 pt-4">
            <span className="block text-[10px] font-bold text-[#8A8781] uppercase tracking-widest mb-3">
              Categories
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory('All')}
                className={`px-4 py-2.5 rounded-lg font-semibold text-xs uppercase tracking-wider transition-all cursor-pointer ${
                  selectedCategory === 'All'
                    ? 'bg-[#101010] text-[#EFEDE8]'
                    : 'bg-[#EFEDE8] text-[#101010] hover:bg-black/10'
                }`}
              >
                All Products
              </button>
              {dynamicCategories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2.5 rounded-lg font-semibold text-xs uppercase tracking-wider transition-all cursor-pointer ${
                    selectedCategory === category
                      ? 'bg-[#101010] text-[#EFEDE8]'
                      : 'bg-[#EFEDE8] text-[#101010] hover:bg-black/10'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Products Grid (1 col on mobile for easy viewing & tapping, 2-4 cols on larger screens) */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
            {filteredProducts.map((product) => {
              const selectedSize = cardSelectedSizes[product.id] || (product.sizes?.length > 0 ? product.sizes[0] : null);
              const selectedColor = cardSelectedColors[product.id] || (product.colors && product.colors.length > 0 ? product.colors[0] : null);

              return (
                <div 
                  key={product.id} 
                  className="bg-[#E4E1DC] border border-black/10 rounded-xl overflow-hidden flex flex-col h-full relative group"
                >
                  {product.isNewArrival && (
                    <div className="absolute top-2.5 left-2.5 z-10 flex items-center space-x-1 bg-[#c19e3f] text-[#101010] text-[9px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded shadow">
                      <Sparkles size={10} className="fill-[#101010]" />
                      <span>New</span>
                    </div>
                  )}

                  <div className="relative aspect-[3/4] bg-[#DCD9D3] overflow-hidden shrink-0">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-[#8A8781]">
                        <ShoppingBag size={32} />
                        <span className="text-[10px] uppercase tracking-wider mt-1">No image</span>
                      </div>
                    )}
                  </div>

                  <div className="p-4 flex flex-col flex-grow">
                    <span className="text-[10px] font-bold text-[#8A8781] uppercase tracking-widest mb-1">
                      {product.category}
                    </span>
                    <h3 className="font-bold text-[#101010] text-sm sm:text-base line-clamp-1 mb-1" title={product.name}>
                      {product.name}
                    </h3>
                    <p className="text-xs text-[#5A574F] line-clamp-2 mb-3 leading-relaxed font-light">
                      {product.description || "Premium styling and high-grade fabrics."}
                    </p>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8A8781] mb-3 block">Contact Admin for Price</span>

                    {/* Color selection */}
                    {product.colors && product.colors.length > 0 && (
                      <div className="mb-3 border-t border-black/10 pt-2.5">
                        <span className="block text-[9px] font-bold text-[#8A8781] uppercase tracking-wider mb-1">
                          Style:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {product.colors.map((color) => {
                            const activeColor = cardSelectedColors[product.id] || product.colors[0];
                            return (
                              <button
                                key={color}
                                type="button"
                                onClick={() => handleColorSelect(product.id, color)}
                                className={`min-h-[32px] px-2.5 rounded-md text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                                  activeColor === color
                                    ? 'bg-[#101010] text-[#EFEDE8]'
                                    : 'bg-[#EFEDE8] text-[#101010] border border-black/10'
                                }`}
                              >
                                {color}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Sizes Selection */}
                    <div className="mb-4">
                      <span className="block text-[10px] font-bold text-[#8A8781] uppercase tracking-wider mb-1.5">
                        Size:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {product.sizes && product.sizes.length > 0 ? (
                          product.sizes.map((size) => (
                            <button
                              key={size}
                              type="button"
                              onClick={() => handleSizeSelect(product.id, size)}
                              className={`min-h-[34px] min-w-[36px] px-2.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                                selectedSize === size
                                  ? 'bg-[#101010] text-[#EFEDE8]'
                                  : 'bg-[#EFEDE8] text-[#101010] border border-black/10'
                              }`}
                            >
                              {size}
                            </button>
                          ))
                        ) : (
                          <span className="text-xs text-[#8A8781]">Free Size</span>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-2 mt-auto pt-2">
                      <button
                        onClick={() => sendWhatsAppEnquiry(product)}
                        className="px-3.5 py-3 bg-[#EFEDE8] hover:bg-[#101010] hover:text-[#EFEDE8] text-[#101010] border border-black/15 rounded-lg transition-all cursor-pointer flex items-center justify-center shrink-0"
                        title="Enquire on WhatsApp"
                      >
                        <Send size={16} />
                      </button>
                      <button
                        onClick={() => onCourierOrder(product, selectedSize, selectedColor)}
                        className="flex-grow flex items-center justify-center bg-[#101010] hover:bg-[#2E2E2E] text-[#EFEDE8] rounded-lg font-bold text-xs py-3 uppercase tracking-wider transition-all cursor-pointer"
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
          <div className="text-center py-16 bg-[#E4E1DC] rounded-xl border border-black/10 max-w-xl mx-auto">
            <AlertCircle className="mx-auto text-[#8A8781] mb-3" size={40} />
            <h3 className="text-base font-bold text-[#101010] mb-1">No products found</h3>
            <p className="text-[#8A8781] text-xs max-w-xs mx-auto font-light">
              We couldn't find any products matching your search.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

