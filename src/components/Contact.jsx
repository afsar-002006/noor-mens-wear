import React, { useState } from 'react';
import { 
  MapPin, Phone, MessageSquare, Clock, Send, Globe, Share2, 
  Star, ShieldCheck, CheckCircle2, ChevronRight, Copy, CreditCard, 
  Store, Award, Flame, Truck
} from 'lucide-react';

const SHOP_PHONE_NUMBER = "9080245745";
const SHOP_WHATSAPP_NUMBER = "919080245745";

export default function Contact({ setActivePage }) {
  const [formData, setFormData] = useState({ name: '', phone: '', query: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);


  const galleryImages = [
    { src: "/assets/stripe-shirts-1.jpg", alt: "Stripe Shirts Collection" },
    { src: "/assets/viscose-shirts.jpg", alt: "Premium Viscose Prints" },
    { src: "/assets/polo-fit-pants.jpg", alt: "Lycra Polo Fit Pants" },
    { src: "/assets/mom-fit-jeans.jpg", alt: "Mom Fit Denim Jeans" },
    { src: "/assets/drop-shoulder-tee.jpg", alt: "Drop Shoulder T-shirt" }
  ];

  const handleCall = () => {
    window.open(`tel:${SHOP_PHONE_NUMBER}`, '_self');
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent("Hello Noor Men's Wear! I am visiting your store soon / have some enquiries. Can you help me?");
    window.open(`https://wa.me/${SHOP_WHATSAPP_NUMBER}?text=${text}`, '_blank');
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    alert("Store link copied to clipboard!");
  };

  const handleCopyAddress = () => {
    navigator.clipboard.writeText("Noor Men's Wear, R C Complex, MPS Salai, Steward Pet, Thiruttani, Tamil Nadu - 631209");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.phone) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: '', phone: '', query: '' });
      }, 4000);
    }
  };

  return (
    <section className="py-12 bg-slate-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Business Header Card - Justdial Style */}
        <div className="bg-white rounded-2xl border border-slate-200/85 p-6 shadow-sm mb-6 relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-250">
                  <ShieldCheck size={12} className="mr-1" /> Verified
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-805 border border-amber-250">
                  <Flame size={12} className="mr-1" /> Trending
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gold-100 text-gold-805 border border-gold-250">
                  Popular
                </span>
              </div>

              {/* Title & Location Tag */}
              <div className="flex items-center space-x-2">
                <h1 className="text-2xl sm:text-3xl font-bold font-display text-slate-900">
                  Noor Men's Wear
                </h1>
                <CheckCircle2 className="text-blue-500 shrink-0" size={24} fill="currentColor" />
              </div>
              <p className="text-slate-500 text-xs sm:text-sm mt-1">Men Readymade Garment Retailers in Tiruttani, Chennai</p>
              

            </div>

            {/* Quick Contact Box on Header */}
            <div className="flex flex-wrap gap-3">
              <button 
                onClick={handleCall}
                className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-bold text-sm transition-all shadow-sm cursor-pointer"
              >
                <Phone size={16} />
                <span>Call Now</span>
              </button>
              <button 
                onClick={handleWhatsApp}
                className="flex items-center space-x-2 bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-3 rounded-xl font-bold text-sm transition-all shadow-sm cursor-pointer"
              >
                <MessageSquare size={16} />
                <span>WhatsApp</span>
              </button>
            </div>
          </div>

          {/* Action Buttons Bar */}
          <div className="flex flex-wrap gap-4 border-t border-slate-100 mt-6 pt-4 text-slate-650 text-xs font-semibold">
            <button onClick={handleCall} className="flex items-center space-x-1.5 hover:text-blue-600 transition-colors cursor-pointer">
              <Phone size={14} className="text-slate-400" />
              <span>Call Us</span>
            </button>
            <span className="text-slate-200">|</span>
            <button onClick={handleWhatsApp} className="flex items-center space-x-1.5 hover:text-emerald-500 transition-colors cursor-pointer">
              <MessageSquare size={14} className="text-slate-400" />
              <span>WhatsApp Chat</span>
            </button>
            <span className="text-slate-200">|</span>
            <a 
              href="https://maps.app.goo.gl/bXT4VqZE8G7f1fEA8" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center space-x-1.5 hover:text-slate-900 transition-colors"
            >
              <MapPin size={14} className="text-slate-400" />
              <span>Directions</span>
            </a>
            <span className="text-slate-200">|</span>
            <button onClick={handleShare} className="flex items-center space-x-1.5 hover:text-slate-900 transition-colors cursor-pointer">
              <Share2 size={14} className="text-slate-400" />
              <span>Share</span>
            </button>

          </div>
        </div>

        {/* Courier Promotion Banner */}
        <div className="bg-gradient-to-r from-slate-950 to-slate-900 text-white rounded-2xl p-5 border border-slate-805 shadow-md mb-6 flex flex-col sm:flex-row items-center justify-between gap-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-44 h-44 bg-gold-550/15 rounded-full blur-2xl pointer-events-none"></div>
          <div className="flex items-center gap-3.5 relative z-10">
            <div className="p-3 bg-gold-500/10 text-gold-400 rounded-xl border border-gold-500/20 shrink-0">
              <Truck size={22} className="stroke-[1.75]" />
            </div>
            <div>
              <h4 className="font-display font-extrabold text-sm sm:text-base text-white">We Deliver by Courier Across India!</h4>
              <p className="text-[11px] sm:text-xs text-slate-400 font-light mt-0.5">Cannot visit our store in Tiruttani? Place your order online and get safe doorstep delivery.</p>
            </div>
          </div>
          <button
            onClick={() => {
              setActivePage('courier-order');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-5 py-2.5 bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-600 hover:to-amber-600 text-slate-950 font-bold text-xs rounded-xl transition-all duration-300 shadow-md cursor-pointer text-center relative z-10 shrink-0"
          >
            Place Courier Order
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Main listing details (Col span 8) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Gallery Section */}
            <div className="bg-white rounded-2xl border border-slate-200/85 p-6 shadow-sm">
              <h3 className="font-display font-bold text-slate-900 text-lg mb-4 flex items-center space-x-2">
                <Store size={18} className="text-gold-500" />
                <span>Photos & Catalog Showcase ({galleryImages.length})</span>
              </h3>
              
              <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-slate-200">
                {galleryImages.map((img, idx) => (
                  <div key={idx} className="flex-shrink-0 w-44 aspect-[4/3] rounded-xl overflow-hidden border border-slate-100 bg-slate-50 relative group shadow-sm hover:scale-[1.02] transition-all duration-300">
                    <img 
                      src={img.src} 
                      alt={img.alt} 
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-2.5">
                      <span className="text-[10px] text-white font-medium line-clamp-1">{img.alt}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Overview / Directory Card */}
            <div className="bg-white rounded-2xl border border-slate-200/85 p-6 shadow-sm space-y-8">
              
              {/* Address detail */}
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-slate-100 text-slate-700 rounded-xl">
                  <MapPin size={22} />
                </div>
                <div className="flex-grow">
                  <h4 className="font-display font-bold text-slate-900 text-base mb-1">Address</h4>
                  <p className="text-slate-650 text-sm leading-relaxed font-light font-sans">
                    Noor Men's Wear, R C Complex, MPS Salai, Steward Pet,<br />
                    Thiruttani, Tamil Nadu, India - 631209
                  </p>
                  <p className="text-xs text-gold-650 font-medium mt-1">(Opposite Government Hospital)</p>
                  <button 
                    onClick={handleCopyAddress}
                    className="flex items-center space-x-1.5 text-xs text-blue-600 hover:text-blue-700 font-semibold mt-2 cursor-pointer transition-colors"
                  >
                    <Copy size={12} />
                    <span>{copied ? "Copied!" : "Copy Address"}</span>
                  </button>
                </div>
              </div>

              {/* Timing detail */}
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-slate-100 text-slate-700 rounded-xl">
                  <Clock size={22} />
                </div>
                <div className="flex-grow">
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="font-display font-bold text-slate-900 text-base">Working Hours</h4>
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-1.5 py-0.5 rounded border border-emerald-200 uppercase tracking-wide">
                      Open Now
                    </span>
                  </div>
                  <div className="space-y-1.5 max-w-sm text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-light">Monday - Saturday</span>
                      <span className="text-slate-800 font-semibold">10:00 AM - 09:30 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 font-light">Sunday</span>
                      <span className="text-slate-800 font-semibold">11:00 AM - 08:30 PM</span>
                    </div>
                    <div className="flex justify-between text-[11px] text-amber-600 font-medium pt-1">
                      <span>Lunch Hours (Daily)</span>
                      <span>02:00 PM - 02:30 PM</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Payments detail */}
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-slate-100 text-slate-700 rounded-xl">
                  <CreditCard size={22} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-900 text-base mb-2">Modes of Payment</h4>
                  <div className="flex flex-wrap gap-2">
                    {["Cash", "UPI (GPay/PhonePe)", "Cards (Visa/Master)", "Paytm"].map((pay, i) => (
                      <span key={i} className="text-xs bg-slate-50 border border-slate-200 text-slate-600 px-3 py-1 rounded-full font-medium">
                        {pay}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Specialties / Services list */}
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-slate-100 text-slate-700 rounded-xl">
                  <Award size={22} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-900 text-base mb-2">Garment Specialties</h4>
                  <div className="flex flex-wrap gap-2">
                    {["Men Readymade Retailers", "Cotton Stripe Shirts", "Lycra Polo Fit Pants", "Viscose Printed Shirts", "H&M Mom Fit Jeans", "Tie-Dye Streetwear Tees"].map((spec, i) => (
                      <span key={i} className="text-xs bg-gold-50 border border-gold-150 text-gold-800 px-3 py-1 rounded-full font-medium flex items-center">
                        <ChevronRight size={10} className="mr-0.5 text-gold-500" /> {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </div>

            {/* Interactive Map Embed */}
            <div id="map" className="bg-white rounded-2xl border border-slate-200/85 p-5 shadow-sm min-h-[350px] flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <Globe size={18} className="text-slate-400" />
                  <h4 className="font-display font-bold text-slate-900 text-base">Location Map & Directions</h4>
                </div>
                <a 
                  href="https://maps.app.goo.gl/bXT4VqZE8G7f1fEA8" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xs bg-indigo-50 hover:bg-indigo-100 border border-indigo-150 text-indigo-700 px-3.5 py-1.5 rounded-lg font-bold transition-all flex items-center space-x-1"
                >
                  <span>Open in Maps</span>
                  <ChevronRight size={12} />
                </a>
              </div>
              <div className="w-full h-80 rounded-xl overflow-hidden bg-slate-50 relative flex-grow border border-slate-100">
                <iframe
                  title="Noor Men's Wear Google Maps Location"
                  src="https://maps.google.com/maps?q=13.1749233,79.6135674&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '300px' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="grayscale opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                ></iframe>
              </div>
            </div>



          </div>

          {/* Sticky Enquiry Form Card (Col span 4) */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-2xl border border-slate-200/85 p-6 shadow-sm sticky top-24 space-y-6">
              <div className="border-b border-slate-100 pb-3">
                <h3 className="font-display font-bold text-slate-900 text-lg">Send Enquiry</h3>
                <p className="text-xs text-slate-400 font-light mt-0.5">Need a custom order or have questions? Contact us.</p>
              </div>

              {isSubmitted ? (
                <div className="bg-emerald-50 border border-emerald-150 rounded-xl p-4 text-center space-y-2 text-emerald-800 animate-fade-in">
                  <CheckCircle2 className="mx-auto text-emerald-600" size={32} />
                  <h4 className="font-bold text-sm">Enquiry Sent!</h4>
                  <p className="text-xs font-light leading-relaxed">
                    Thank you! We will get in touch with you at the mobile number provided shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="user_name" className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wide">
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input 
                      type="text" 
                      id="user_name"
                      required
                      placeholder="e.g. John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full text-xs text-slate-800 border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="user_phone" className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wide">
                      Mobile Number <span className="text-red-500">*</span>
                    </label>
                    <input 
                      type="tel" 
                      id="user_phone"
                      required
                      pattern="[0-9]{10}"
                      placeholder="10-digit mobile number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full text-xs text-slate-800 border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="user_query" className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wide">
                      Enquiry Message
                    </label>
                    <textarea 
                      id="user_query"
                      rows="4"
                      placeholder="Specify your clothes requirement or sizing query..."
                      value={formData.query}
                      onChange={(e) => setFormData({ ...formData, query: e.target.value })}
                      className="w-full text-xs text-slate-800 border border-slate-200 rounded-xl px-4 py-3 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all resize-none"
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="w-full flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm py-4 rounded-xl transition-all shadow-md shadow-blue-500/10 cursor-pointer"
                  >
                    <Send size={14} />
                    <span>Send Enquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
