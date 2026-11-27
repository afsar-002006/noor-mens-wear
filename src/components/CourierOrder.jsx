import React, { useState, useEffect } from 'react';
import { Truck, Trash2, Plus, Send, CheckCircle2, MapPin, CreditCard, ShoppingBag, Info } from 'lucide-react';

const SHOP_WHATSAPP_NUMBER = "919080245745"; 

export default function CourierOrder({ products, prefilledItem, setPrefilledItem }) {
  // Shipping details state
  const [shippingInfo, setShippingInfo] = useState({
    fullName: '',
    phone: '',
    altPhone: '',
    doorNo: '',
    street: '',
    landmark: '',
    city: '',
    pincode: '',
    state: 'Tamil Nadu'
  });

  // Items added to the order
  const [orderItems, setOrderItems] = useState([]);

  // Catalog item selector state
  const [selectedProductId, setSelectedProductId] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);

  // Load prefilled item if passed from Collections or New Arrivals
  useEffect(() => {
    if (prefilledItem && prefilledItem.product) {
      const prod = prefilledItem.product;
      const newItem = {
        uniqueId: Date.now() + Math.random().toString(36).substr(2, 9),
        productId: prod.id,
        name: prod.name,
        image: prod.image,
        price: prod.price || 999, // default fallback
        category: prod.category,
        size: prefilledItem.size || (prod.sizes && prod.sizes.length > 0 ? prod.sizes[0] : 'Universal'),
        color: prefilledItem.color || (prod.colors && prod.colors.length > 0 ? prod.colors[0] : ''),
        quantity: prefilledItem.quantity || 1
      };
      
      setOrderItems(prev => {
        // Avoid duplicate items with exact same size/color
        const exists = prev.find(item => 
          item.productId === newItem.productId && 
          item.size === newItem.size && 
          item.color === newItem.color
        );
        if (exists) {
          return prev.map(item => 
            item.productId === newItem.productId && 
            item.size === newItem.size && 
            item.color === newItem.color
              ? { ...item, quantity: item.quantity + newItem.quantity }
              : item
          );
        }
        return [...prev, newItem];
      });

      // Clear the prefilled state so it doesn't add it again on re-render
      if (setPrefilledItem) {
        setPrefilledItem(null);
      }
    }
  }, [prefilledItem, setPrefilledItem]);

  // Selected product details for dynamic dropdowns
  const currentProduct = products.find(p => p.id === parseInt(selectedProductId));

  // Update sizes/colors when selected product changes
  useEffect(() => {
    if (currentProduct) {
      setSelectedSize(currentProduct.sizes && currentProduct.sizes.length > 0 ? currentProduct.sizes[0] : 'Universal');
      setSelectedColor(currentProduct.colors && currentProduct.colors.length > 0 ? currentProduct.colors[0] : '');
    } else {
      setSelectedSize('');
      setSelectedColor('');
    }
  }, [selectedProductId, currentProduct]);

  // Handle adding custom item to order
  const handleAddItem = (e) => {
    e.preventDefault();
    if (!selectedProductId) return;

    const prod = products.find(p => p.id === parseInt(selectedProductId));
    if (!prod) return;

    const newItem = {
      uniqueId: Date.now() + Math.random().toString(36).substr(2, 9),
      productId: prod.id,
      name: prod.name,
      image: prod.image,
      price: prod.price || 999,
      category: prod.category,
      size: selectedSize || 'Universal',
      color: selectedColor || '',
      quantity: quantity
    };

    setOrderItems(prev => {
      const exists = prev.find(item => 
        item.productId === newItem.productId && 
        item.size === newItem.size && 
        item.color === newItem.color
      );
      if (exists) {
        return prev.map(item => 
          item.productId === newItem.productId && 
          item.size === newItem.size && 
          item.color === newItem.color
            ? { ...item, quantity: item.quantity + newItem.quantity }
            : item
        );
      }
      return [...prev, newItem];
    });

    // Reset selector states (keep product selected, reset qty)
    setQuantity(1);
  };

  // Remove item from order list
  const handleRemoveItem = (uniqueId) => {
    setOrderItems(prev => prev.filter(item => item.uniqueId !== uniqueId));
  };

  // Financial calculations
  const itemsSubtotal = orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shippingFee = itemsSubtotal >= 999 || itemsSubtotal === 0 ? 0 : 60;
  const orderTotal = itemsSubtotal + shippingFee;

  // Compile and send order on WhatsApp
  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (orderItems.length === 0) {
      alert("Please add at least one clothing item to your courier order.");
      return;
    }

    // Build the WhatsApp message template
    let message = `🚀 *NEW COURIER ORDER - NOOR MEN'S WEAR* 🚀\n\n`;
    message += `👤 *CUSTOMER DETAILS:*\n`;
    message += `• Name: ${shippingInfo.fullName}\n`;
    message += `• Mobile: ${shippingInfo.phone}\n`;
    if (shippingInfo.altPhone) {
      message += `• Alt Mobile: ${shippingInfo.altPhone}\n`;
    }
    
    message += `\n📦 *SHIPPING ADDRESS:*\n`;
    message += `• Address: ${shippingInfo.doorNo}, ${shippingInfo.street}\n`;
    if (shippingInfo.landmark) {
      message += `• Landmark: ${shippingInfo.landmark}\n`;
    }
    message += `• City/Town: ${shippingInfo.city}\n`;
    message += `• Pincode: ${shippingInfo.pincode}\n`;
    message += `• State: ${shippingInfo.state}\n`;

    message += `\n🛍️ *ORDERED ITEMS:*\n`;
    orderItems.forEach((item, index) => {
      message += `${index + 1}. *${item.name}*\n`;
      message += `   Size: ${item.size} ${item.color ? `| Style: ${item.color}` : ''}\n`;
      message += `   Qty: ${item.quantity} x ₹${item.price} = ₹${item.price * item.quantity}\n`;
    });

    message += `\n💵 *PAYMENT SUMMARY:*\n`;
    message += `• Items Subtotal: ₹${itemsSubtotal}\n`;
    message += `• Shipping Fee: ${shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}\n`;
    message += `• *GRAND TOTAL: ₹${orderTotal}*\n\n`;
    
    message += `💬 _Please verify stock availability and share your UPI details (GPay/PhonePe) for payment. Thank you!_`;

    const encodedText = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${SHOP_WHATSAPP_NUMBER}?text=${encodedText}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="bg-slate-50 py-8 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner header */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 md:p-8 border border-slate-800 shadow-xl mb-8 relative overflow-hidden">
          <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-64 h-64 bg-gold-550/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-gold-500/10 text-gold-450 border border-gold-500/20 uppercase mb-3">
                <Truck size={14} />
                <span>All India Home Delivery</span>
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold font-display tracking-tight text-white mb-2">
                Order by Courier
              </h1>
              <p className="text-slate-350 text-xs sm:text-sm font-light max-w-xl leading-relaxed">
                Add products from our catalog, enter your shipping details, and place your order directly via WhatsApp. We ship daily across Tamil Nadu and all of India.
              </p>
            </div>
            
            {/* Delivery Terms Tag */}
            <div className="bg-slate-950/80 border border-slate-800/80 px-5 py-4 rounded-2xl shrink-0 text-center md:text-right min-w-[200px]">
              <div className="text-xs text-slate-400">Shipping Policy</div>
              <div className="text-gold-400 font-extrabold text-sm mt-1">FREE Delivery &gt; ₹999</div>
              <div className="text-slate-500 text-[10px] mt-0.5">Below ₹999: Flat ₹60 shipping</div>
              <div className="text-emerald-400 font-bold text-xs mt-1.5 flex items-center justify-center md:justify-end gap-1">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
                <span>Ships within 24 hours</span>
              </div>
            </div>
          </div>
        </div>

        {/* Step-by-Step Checkout Flow */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Form Side - Address and Catalog selector (Col span 7) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* STEP 1: SHIPPING ADDRESS */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-sm">
              <h3 className="font-display font-extrabold text-slate-900 text-lg mb-4 flex items-center gap-2 border-b border-slate-100 pb-3">
                <span className="w-6 h-6 bg-slate-900 text-white rounded-full flex items-center justify-center font-serif text-xs font-bold shrink-0">1</span>
                <span>Shipping Address</span>
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Full Name <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={shippingInfo.fullName}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, fullName: e.target.value })}
                    className="w-full text-xs text-slate-805 border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold-500 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">WhatsApp Number <span className="text-red-500">*</span></label>
                  <input
                    type="tel"
                    required
                    pattern="[0-9]{10}"
                    placeholder="10-digit mobile number"
                    value={shippingInfo.phone}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, phone: e.target.value })}
                    className="w-full text-xs text-slate-805 border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold-500 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Alternate Contact (Optional)</label>
                  <input
                    type="tel"
                    placeholder="Secondary phone number"
                    value={shippingInfo.altPhone}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, altPhone: e.target.value })}
                    className="w-full text-xs text-slate-805 border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold-500 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Door No / House Name <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. No: 4A, Green Meadows"
                    value={shippingInfo.doorNo}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, doorNo: e.target.value })}
                    className="w-full text-xs text-slate-805 border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold-500 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Street / Area Name <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Kamaraj Street, Gandhi Nagar"
                    value={shippingInfo.street}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, street: e.target.value })}
                    className="w-full text-xs text-slate-805 border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold-500 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Landmark (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. Near Government School"
                    value={shippingInfo.landmark}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, landmark: e.target.value })}
                    className="w-full text-xs text-slate-805 border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold-500 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">City / Town <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Thiruttani"
                    value={shippingInfo.city}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                    className="w-full text-xs text-slate-805 border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold-500 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Pincode <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    pattern="[0-9]{6}"
                    placeholder="6-digit pincode"
                    value={shippingInfo.pincode}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, pincode: e.target.value })}
                    className="w-full text-xs text-slate-805 border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold-500 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">State <span className="text-red-500">*</span></label>
                  <select
                    value={shippingInfo.state}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, state: e.target.value })}
                    className="w-full text-xs text-slate-805 border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold-500 transition-all cursor-pointer"
                  >
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="Andhra Pradesh">Andhra Pradesh</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Kerala">Kerala</option>
                    <option value="Puducherry">Puducherry</option>
                    <option value="Telangana">Telangana</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Other State">Other State</option>
                  </select>
                </div>
              </div>
            </div>

            {/* STEP 2: ADD CLOTHES TO ORDER */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-sm">
              <h3 className="font-display font-extrabold text-slate-900 text-lg mb-4 flex items-center gap-2 border-b border-slate-100 pb-3">
                <span className="w-6 h-6 bg-slate-900 text-white rounded-full flex items-center justify-center font-serif text-xs font-bold shrink-0">2</span>
                <span>Select Clothes & Add</span>
              </h3>

              <form onSubmit={handleAddItem} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Choose Product <span className="text-red-500">*</span></label>
                  <select
                    required
                    value={selectedProductId}
                    onChange={(e) => setSelectedProductId(e.target.value)}
                    className="w-full text-xs text-slate-850 border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold-500 transition-all cursor-pointer font-medium"
                  >
                    <option value="">-- Choose from our Catalog --</option>
                    {products.filter(p => !p.isHidden).map((prod) => (
                      <option key={prod.id} value={prod.id}>
                        [{prod.category}] {prod.name} - ₹{prod.price || 999}
                      </option>
                    ))}
                  </select>
                </div>

                {currentProduct && (
                  <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex gap-4 items-center animate-fade-in shrink-0">
                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-white border border-slate-200/50 shrink-0">
                      {currentProduct.image ? (
                        <img src={currentProduct.image} alt={currentProduct.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full bg-slate-100 flex items-center justify-center text-slate-350"><ShoppingBag size={20} /></div>
                      )}
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-slate-900 text-xs sm:text-sm">{currentProduct.name}</h4>
                      <span className="text-[10px] text-gold-605 font-bold uppercase tracking-wider block mt-0.5">{currentProduct.category}</span>
                      <span className="text-xs font-extrabold text-slate-905 block mt-1">Price: ₹{currentProduct.price || 999}</span>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-3 gap-4">
                  {/* Sizing dropdown */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Select Size</label>
                    <select
                      value={selectedSize}
                      disabled={!selectedProductId}
                      onChange={(e) => setSelectedSize(e.target.value)}
                      className="w-full text-xs text-slate-855 border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold-500 transition-all cursor-pointer disabled:opacity-50"
                    >
                      {currentProduct && currentProduct.sizes && currentProduct.sizes.length > 0 ? (
                        currentProduct.sizes.map((sz) => (
                          <option key={sz} value={sz}>{sz}</option>
                        ))
                      ) : (
                        <option value="Universal">Universal</option>
                      )}
                    </select>
                  </div>

                  {/* Color/Style dropdown */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Select Style</label>
                    <select
                      value={selectedColor}
                      disabled={!selectedProductId || !currentProduct?.colors || currentProduct.colors.length === 0}
                      onChange={(e) => setSelectedColor(e.target.value)}
                      className="w-full text-xs text-slate-855 border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold-500 transition-all cursor-pointer disabled:opacity-50"
                    >
                      {currentProduct && currentProduct.colors && currentProduct.colors.length > 0 ? (
                        currentProduct.colors.map((color) => (
                          <option key={color} value={color}>{color}</option>
                        ))
                      ) : (
                        <option value="">No Custom Styles</option>
                      )}
                    </select>
                  </div>

                  {/* Quantity selector */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Quantity</label>
                    <select
                      value={quantity}
                      disabled={!selectedProductId}
                      onChange={(e) => setQuantity(parseInt(e.target.value))}
                      className="w-full text-xs text-slate-855 border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold-500 transition-all cursor-pointer disabled:opacity-50"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((qty) => (
                        <option key={qty} value={qty}>{qty}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={!selectedProductId}
                  className="w-full flex items-center justify-center space-x-2 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 disabled:cursor-not-allowed text-white py-3.5 px-4 rounded-xl font-bold text-sm transition-all duration-200 cursor-pointer"
                >
                  <Plus size={16} />
                  <span>Add to Courier Order</span>
                </button>
              </form>
            </div>

          </div>

          {/* Cart Side - Order Summary and Checkout (Col span 5) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* STEP 3: ORDER SUMMARY */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-sm">
              <h3 className="font-display font-extrabold text-slate-900 text-lg mb-4 flex items-center gap-2 border-b border-slate-100 pb-3">
                <span className="w-6 h-6 bg-slate-900 text-white rounded-full flex items-center justify-center font-serif text-xs font-bold shrink-0">3</span>
                <span>Order Summary</span>
              </h3>

              {orderItems.length > 0 ? (
                <div className="space-y-4">
                  {/* Items List */}
                  <div className="divide-y divide-slate-100 max-h-[300px] overflow-y-auto pr-1">
                    {orderItems.map((item) => (
                      <div key={item.uniqueId} className="py-3 flex gap-3 items-center justify-between first:pt-0 last:pb-0">
                        <div className="flex gap-2.5 items-center">
                          <div className="w-11 h-11 bg-slate-100 border border-slate-200/50 rounded-lg overflow-hidden shrink-0">
                            {item.image ? (
                              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-slate-350"><ShoppingBag size={16} /></div>
                            )}
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-slate-850 line-clamp-1">{item.name}</h4>
                            <span className="text-[10px] text-slate-450 block mt-0.5">
                              Size: <strong className="text-slate-700">{item.size}</strong> {item.color ? `| Style: ${item.color}` : ''}
                            </span>
                            <span className="text-[10px] text-slate-500 font-semibold block mt-0.5">
                              Qty: {item.quantity} x ₹{item.price}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="text-xs font-bold text-slate-900 shrink-0">₹{item.price * item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveItem(item.uniqueId)}
                            className="text-slate-400 hover:text-red-500 transition-colors p-1"
                            title="Remove item"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Financial Breakdown */}
                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 text-xs space-y-2.5">
                    <div className="flex justify-between text-slate-600">
                      <span>Items Subtotal:</span>
                      <span className="font-semibold text-slate-900">₹{itemsSubtotal}</span>
                    </div>
                    <div className="flex justify-between text-slate-600 items-center">
                      <span className="flex items-center gap-1">
                        Shipping Charge:
                        {shippingFee === 0 && itemsSubtotal > 0 && (
                          <span className="bg-emerald-100 text-emerald-800 text-[9px] px-1.5 py-0.5 rounded font-black uppercase">FREE</span>
                        )}
                      </span>
                      <span className="font-semibold text-slate-900">
                        {shippingFee === 0 ? '₹0' : `₹${shippingFee}`}
                      </span>
                    </div>
                    {shippingFee > 0 && (
                      <div className="text-[10px] text-indigo-600 font-medium flex items-start gap-1 bg-indigo-50/50 p-2 rounded-lg border border-indigo-100/30">
                        <Info size={12} className="shrink-0 mt-0.5 text-indigo-500" />
                        <span>Add ₹{999 - itemsSubtotal} more of products to unlock <strong>FREE Courier Delivery</strong>!</span>
                      </div>
                    )}
                    <div className="border-t border-slate-200/80 pt-2.5 flex justify-between text-sm text-slate-900 font-extrabold">
                      <span>Total Amount:</span>
                      <span className="text-gold-600">₹{orderTotal}</span>
                    </div>
                  </div>

                  {/* Process Guidelines info */}
                  <div className="bg-slate-950 text-white rounded-2xl p-4 border border-slate-850 space-y-3.5">
                    <h4 className="text-[11px] font-bold text-gold-450 uppercase tracking-widest flex items-center gap-1.5 border-b border-white/10 pb-2">
                      <CreditCard size={12} />
                      <span>How to Pay & Receive Order:</span>
                    </h4>
                    
                    <div className="relative border-l border-slate-800 pl-4 space-y-3 text-[10px] sm:text-xs">
                      {/* Step Indicator 1 */}
                      <div className="relative">
                        <span className="absolute -left-[21px] top-0 w-3 h-3 bg-indigo-500 border border-slate-950 rounded-full flex items-center justify-center"></span>
                        <div className="font-bold text-white">1. Submit Order on WhatsApp</div>
                        <div className="text-slate-400 font-light mt-0.5">Click the order button below to send this address and selection template directly to us.</div>
                      </div>

                      {/* Step Indicator 2 */}
                      <div className="relative">
                        <span className="absolute -left-[21px] top-0 w-3 h-3 bg-amber-500 border border-slate-950 rounded-full flex items-center justify-center"></span>
                        <div className="font-bold text-white">2. Stock Check & UPI ID Details</div>
                        <div className="text-slate-400 font-light mt-0.5">We check physical stock instantly and send our GPay/PhonePe business number.</div>
                      </div>

                      {/* Step Indicator 3 */}
                      <div className="relative">
                        <span className="absolute -left-[21px] top-0 w-3 h-3 bg-emerald-500 border border-slate-950 rounded-full flex items-center justify-center"></span>
                        <div className="font-bold text-white">3. Pay & Get Courier Dispatch</div>
                        <div className="text-slate-400 font-light mt-0.5">Once paid, we pack and hand over to Professional/DTDC courier. Senders receive tracking details in 24 hours.</div>
                      </div>
                    </div>
                  </div>

                  {/* Submit checkout Form */}
                  <form onSubmit={handlePlaceOrder}>
                    <button
                      type="submit"
                      disabled={!shippingInfo.fullName || !shippingInfo.phone || !shippingInfo.doorNo || !shippingInfo.street || !shippingInfo.city || !shippingInfo.pincode}
                      className="w-full flex items-center justify-center space-x-2 bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed text-white py-4 px-4 rounded-2xl font-extrabold text-sm transition-all duration-300 shadow-lg shadow-emerald-500/10 cursor-pointer group"
                    >
                      <Send size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      <span>Confirm & Order via WhatsApp</span>
                    </button>
                    
                    {(!shippingInfo.fullName || !shippingInfo.phone || !shippingInfo.doorNo || !shippingInfo.street || !shippingInfo.city || !shippingInfo.pincode) && (
                      <span className="block text-[10px] text-center text-red-500 mt-2 font-medium">
                        * Please fill in all required shipping address fields to enable order placement.
                      </span>
                    )}
                  </form>
                </div>
              ) : (
                <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-2xl">
                  <ShoppingBag className="mx-auto text-slate-350 mb-3" size={36} />
                  <h4 className="text-xs font-bold text-slate-700">Order list is empty</h4>
                  <p className="text-[11px] text-slate-400 max-w-xs mx-auto mt-1 font-light">
                    Select a product from the list on the left (or browse collections), set size and quantity, then add it to list to get started.
                  </p>
                </div>
              )}

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
