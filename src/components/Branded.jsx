import React, { useState } from 'react';
import { Send, Check, ShieldCheck, Tag, HelpCircle, ArrowRight } from 'lucide-react';

const SHOP_WHATSAPP_NUMBER = "919080245745";

export default function Branded({ onCourierOrder }) {
  // Product 1: Techno Sport Track Pants State
  const [pantsColor, setPantsColor] = useState('Black');
  const [pantsSize, setPantsSize] = useState('L');

  // Product 2: Techno Sport Polo Shirts State
  const [poloColor, setPoloColor] = useState('Blue Stone');
  const [poloSize, setPoloSize] = useState('L');

  // Track Pants Colors and images mapping
  const trackPantsData = {
    'Black': {
      image: '/assets/techno-track-black.jpg',
      class: 'bg-black border-slate-700'
    },
    'Olive Green': {
      image: '/assets/techno-track-olive.png',
      class: 'bg-emerald-800 border-emerald-950'
    },
    'Khaki': {
      image: '/assets/techno-track-khaki.png',
      class: 'bg-amber-100 border-amber-300'
    },
    'All Colors': {
      image: '/assets/techno-track-hangers.png',
      class: 'bg-gradient-to-r from-red-500 via-green-500 to-blue-500 border-slate-400'
    }
  };

  const trackPantsSizes = ['M', 'L', 'XL', 'XXL'];

  // Polo Shirts Colors
  const poloColors = [
    'Blue Stone',
    'Trekking Green',
    'Dusty Pink',
    'Oyster Gray',
    'Black',
    'Chilli Flakes'
  ];

  const poloSizes = ['M', 'L', 'XL', '2XL'];

  const sendWhatsAppEnquiry = (productName, code, selectedColor, selectedSize, price) => {
    const message = `Hello Noor Men's Wear! I am interested in inquiring about the official branded item:
    
⚡ *Product:* ${productName} (${code})
🎨 *Selected Style/Color:* ${selectedColor}
📏 *Selected Size:* ${selectedSize}
💰 *Price:* ₹${price}

Please let me know if this is currently available in stock. Thank you!`;

    const encodedText = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${SHOP_WHATSAPP_NUMBER}?text=${encodedText}`;
    window.open(whatsappUrl, '_blank');
  };

  // Prefill track pants order
  const handlePantsCourierOrder = () => {
    const product = {
      id: 101, // Synthetic ID
      name: `Techno Sport Stretch Track Pants (P896)`,
      price: 799,
      category: "Pants",
      sizes: trackPantsSizes,
      colors: Object.keys(trackPantsData),
      image: trackPantsData[pantsColor].image,
      description: "Authorized Techno Sport Activewear 4-Way stretch track pants."
    };
    onCourierOrder(product, pantsSize, pantsColor);
  };

  // Prefill polo shirt order
  const handlePoloCourierOrder = () => {
    const product = {
      id: 102, // Synthetic ID
      name: `Techno Sport Solid Pique Polo T-Shirt (P901)`,
      price: 569,
      category: "T-Shirts",
      sizes: poloSizes,
      colors: poloColors,
      image: "/assets/techno-polo.png",
      description: "Authorized Techno Sport Activewear pique collared polo shirt."
    };
    onCourierOrder(product, poloSize, poloColor);
  };

  return (
    <section className="py-12 sm:py-16 bg-slate-900 text-slate-100 min-h-screen relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[350px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Page Title & Partner Brand Intro */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] sm:text-xs font-semibold rounded-full uppercase tracking-wider mb-3">
            <ShieldCheck size={14} className="text-indigo-400" />
            <span>Authorized Retail Partner</span>
          </div>
          <h2 className="text-3xl sm:text-6xl font-black tracking-tight font-display text-white mb-4 sm:mb-6">
            TECHNO <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-gold-400">SPORT</span>
          </h2>
          <p className="text-slate-405 text-xs sm:text-lg font-light leading-relaxed max-w-2xl mx-auto">
            Experience high-performance, moisture-wicking activewear engineered for extreme comfort. Techno Sport brings you advanced active-dry fabric tech built for workouts, runs, and premium casual styling.
          </p>
        </div>

        {/* Product Cards Grid */}
        <div className="space-y-10 sm:space-y-16">

          {/* PRODUCT 1: TECHNO SPORT P896 TRACK PANTS */}
          <div className="bg-slate-950 rounded-3xl border border-slate-800/80 shadow-2xl p-4 sm:p-6 lg:p-10 transition-all duration-300 hover:border-indigo-500/20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
              
              {/* Product Visual Container */}
              <div className="lg:col-span-5 flex flex-col space-y-3">
                <div className="aspect-[3/4] rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden relative group">
                  <img 
                    src={trackPantsData[pantsColor].image} 
                    alt={`Techno Sport Track Pants - ${pantsColor}`} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                  />
                  <div className="absolute top-4 left-4 bg-slate-950/80 border border-slate-800 text-[10px] uppercase font-bold text-slate-300 px-3 py-1 rounded-full backdrop-blur-sm">
                    Model P896
                  </div>
                </div>
                {/* Thumbnails row to quick select color */}
                <div className="grid grid-cols-4 gap-2">
                  {Object.keys(trackPantsData).map((colorName) => (
                    <button
                      key={colorName}
                      onClick={() => setPantsColor(colorName)}
                      className={`aspect-[3/4] rounded-lg overflow-hidden border transition-all cursor-pointer ${
                        pantsColor === colorName 
                          ? 'border-indigo-400 ring-2 ring-indigo-400/20' 
                          : 'border-slate-800 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={trackPantsData[colorName].image} alt={colorName} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Product Spec Container */}
              <div className="lg:col-span-7 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1.5">
                    <Tag size={13} />
                    <span>Track Pants & Trousers</span>
                  </div>
                  <h3 className="text-xl sm:text-4xl font-extrabold font-display text-white mb-3 sm:mb-4 leading-tight">
                    Techno Sport Premium Stretchable Track Pants
                  </h3>
                  
                  {/* Price */}
                  <div className="flex items-baseline space-x-2.5 mb-4 sm:mb-6">
                    <span className="text-2xl sm:text-3xl font-black text-white font-display">₹799</span>
                    <span className="text-xs sm:text-sm text-slate-500 line-through">MRP ₹999</span>
                    <span className="text-[10px] sm:text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded font-semibold">Save 20%</span>
                  </div>

                  <p className="text-slate-400 text-xs sm:text-sm font-light leading-relaxed mb-4 sm:mb-6">
                    Stay active, comfortable, and trendy. These Techno Sport track pants are engineered with premium high-stretch knit fabric, dual zipper pockets, custom drawstring waistband, and signature ventilation. Perfect for jogging, gym, sport matches, or lounging.
                  </p>

                  {/* Highlights checklist */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 mb-6 sm:mb-8">
                    {[
                      "4-Way Ultra Stretch Comfort",
                      "Quick-Dry Moisture Management",
                      "Breathable Anti-Odor Technology",
                      "Deep Zipper Safety Pockets"
                    ].map((feat, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-xs text-slate-350">
                        <Check size={14} className="text-indigo-400 flex-shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Colors selector */}
                  <div className="mb-5">
                    <span className="block text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5">
                      Select Color Style: <strong className="text-white">{pantsColor}</strong>
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {Object.keys(trackPantsData).map((colorName) => (
                        <button
                          key={colorName}
                          onClick={() => setPantsColor(colorName)}
                          className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl border text-[10px] sm:text-xs transition-all cursor-pointer ${
                            pantsColor === colorName 
                              ? 'bg-indigo-650/15 border-indigo-400 text-white font-semibold' 
                              : 'bg-slate-900 border-slate-800 text-slate-450 hover:text-white'
                          }`}
                        >
                          <span className={`w-3 h-3 rounded-full border ${trackPantsData[colorName].class}`}></span>
                          <span>{colorName}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Sizes selector */}
                  <div className="mb-6 sm:mb-8">
                    <span className="block text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5">
                      Select Size: <strong className="text-white">{pantsSize}</strong>
                    </span>
                    <div className="flex gap-2 sm:gap-3">
                      {trackPantsSizes.map((sz) => (
                        <button
                          key={sz}
                          onClick={() => setPantsSize(sz)}
                          className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center font-bold text-xs sm:text-sm border transition-all cursor-pointer ${
                            pantsSize === sz 
                              ? 'bg-white text-slate-950 border-white shadow-md' 
                              : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* CTA Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    onClick={handlePantsCourierOrder}
                    className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-indigo-500 to-purple-650 hover:from-indigo-600 hover:to-purple-750 text-white font-extrabold text-xs sm:text-sm rounded-xl transition-all duration-300 shadow-md cursor-pointer text-center"
                  >
                    Order by Courier
                  </button>
                  <button
                    onClick={() => sendWhatsAppEnquiry("Techno Sport Stretchable Track Pants", "P896", pantsColor, pantsSize, 799)}
                    className="w-full sm:w-auto px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-slate-350 border border-slate-800 hover:text-white font-bold text-xs sm:text-sm rounded-xl transition-all duration-305 cursor-pointer flex items-center justify-center gap-1.5 group"
                  >
                    <span>WhatsApp Enquiry</span>
                    <Send size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* PRODUCT 2: TECHNO SPORT P901 POLO T-SHIRTS */}
          <div className="bg-slate-950 rounded-3xl border border-slate-800/80 shadow-2xl p-4 sm:p-6 lg:p-10 transition-all duration-300 hover:border-purple-500/20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
              
              {/* Product Visual Container */}
              <div className="lg:col-span-5">
                <div className="aspect-[3/4] rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden relative group">
                  <img 
                    src="/assets/techno-polo.png" 
                    alt="Techno Sport Polo Shirts Catalog" 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                  />
                  <div className="absolute top-4 left-4 bg-slate-950/80 border border-slate-800 text-[10px] uppercase font-bold text-slate-300 px-3 py-1 rounded-full backdrop-blur-sm">
                    Model P901
                  </div>
                </div>
              </div>

              {/* Product Spec Container */}
              <div className="lg:col-span-7 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center space-x-2 text-purple-400 text-xs font-bold uppercase tracking-wider mb-1.5">
                    <Tag size={13} />
                    <span>Collared Polo Shirts</span>
                  </div>
                  <h3 className="text-xl sm:text-4xl font-extrabold font-display text-white mb-3 sm:mb-4 leading-tight">
                    Techno Sport Solid Pique Polo T-Shirts
                  </h3>
                  
                  {/* Price */}
                  <div className="flex items-baseline space-x-2.5 mb-4 sm:mb-6">
                    <span className="text-2xl sm:text-3xl font-black text-white font-display">₹569</span>
                    <span className="text-xs sm:text-sm text-slate-500 line-through">MRP ₹699</span>
                    <span className="text-[10px] sm:text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded font-semibold">Save 18%</span>
                  </div>

                  <p className="text-slate-400 text-xs sm:text-sm font-light leading-relaxed mb-4 sm:mb-6">
                    Designed for active everyday life. The Techno Sport Solid Pique Polo Shirt features a neat structured collar, slim-fit silhouette, lightweight premium blend, and anti-shrink, color-retentive finish. Perfect for sports club wear, weekend casual pairings, and daily utility.
                  </p>

                  {/* Highlights checklist */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 mb-6 sm:mb-8">
                    {[
                      "Premium Pique Weave",
                      "Breathable Dry-Fit Utility",
                      "Anti-Shrink & Color-Lock",
                      "Sporty Slim Fit Profile"
                    ].map((feat, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-xs text-slate-350">
                        <Check size={14} className="text-purple-400 flex-shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Colors selector */}
                  <div className="mb-5">
                    <span className="block text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5">
                      Select Color Style: <strong className="text-white">{poloColor}</strong>
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {poloColors.map((colorName) => (
                        <button
                          key={colorName}
                          onClick={() => setPoloColor(colorName)}
                          className={`px-3 py-1.5 rounded-xl border text-[10px] sm:text-xs transition-all cursor-pointer ${
                            poloColor === colorName 
                              ? 'bg-purple-650/15 border-purple-400 text-white font-semibold' 
                              : 'bg-slate-900 border-slate-800 text-slate-450 hover:text-white'
                          }`}
                        >
                          {colorName}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Sizes selector */}
                  <div className="mb-6 sm:mb-8">
                    <span className="block text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5">
                      Select Size: <strong className="text-white">{poloSize}</strong>
                    </span>
                    <div className="flex gap-2 sm:gap-3">
                      {poloSizes.map((sz) => (
                        <button
                          key={sz}
                          onClick={() => setPoloSize(sz)}
                          className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center font-bold text-xs sm:text-sm border transition-all cursor-pointer ${
                            poloSize === sz 
                              ? 'bg-white text-slate-950 border-white shadow-md' 
                              : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* CTA Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    onClick={handlePoloCourierOrder}
                    className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-purple-500 to-pink-650 hover:from-purple-600 hover:to-pink-750 text-white font-extrabold text-xs sm:text-sm rounded-xl transition-all duration-300 shadow-md cursor-pointer text-center"
                  >
                    Order by Courier
                  </button>
                  <button
                    onClick={() => sendWhatsAppEnquiry("Techno Sport Solid Pique Polo T-Shirt", "P901", poloColor, poloSize, 569)}
                    className="w-full sm:w-auto px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-slate-350 border border-slate-800 hover:text-white font-bold text-xs sm:text-sm rounded-xl transition-all duration-305 cursor-pointer flex items-center justify-center gap-1.5 group"
                  >
                    <span>WhatsApp Enquiry</span>
                    <Send size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Techno Sport Fabric Tech Highlights Info Section */}
        <div className="mt-16 sm:mt-20 border-t border-slate-800/80 pt-12 sm:pt-16">
          <div className="text-center mb-8 sm:mb-10">
            <h4 className="text-lg sm:text-2xl font-bold font-display text-white">Techno Sport Advanced Dry Fabric Tech</h4>
            <p className="text-slate-450 text-[10px] sm:text-sm mt-1.5 max-w-md mx-auto leading-relaxed">
              Engineered with micro-ventilated polyester and nylon fabric blends that perform under heat.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            <div className="bg-slate-950/60 p-5 sm:p-6 rounded-2xl border border-slate-800/50 text-center hover:border-slate-850 transition-all duration-300">
              <span className="text-indigo-400 text-xs font-bold uppercase tracking-wider block mb-1.5">Moisture Wicking</span>
              <p className="text-slate-405 text-xs font-light leading-relaxed">
                Sweat-wicking micro-weave structure shifts sweat rapidly away from skin surface to outer fabric layers for immediate dry-out.
              </p>
            </div>
            <div className="bg-slate-950/60 p-5 sm:p-6 rounded-2xl border border-slate-800/50 text-center hover:border-slate-850 transition-all duration-300">
              <span className="text-purple-400 text-xs font-bold uppercase tracking-wider block mb-1.5">Stretch & Flex</span>
              <p className="text-slate-405 text-xs font-light leading-relaxed">
                4-way elastane weaves allow unrestrained leg and arm flexing during sports, jogging, gym exercises, or everyday motion.
              </p>
            </div>
            <div className="bg-slate-950/60 p-5 sm:p-6 rounded-2xl border border-slate-800/50 text-center hover:border-slate-850 transition-all duration-300">
              <span className="text-gold-400 text-xs font-bold uppercase tracking-wider block mb-1.5">Cool Comfort</span>
              <p className="text-slate-405 text-xs font-light leading-relaxed">
                Lightweight composition creates breathing channels for regular fresh air intake, keeping body temperatures optimized.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
