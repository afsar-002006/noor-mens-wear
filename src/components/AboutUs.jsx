import React from 'react';
import { Award, Heart, ThumbsUp, ShieldCheck } from 'lucide-react';

export default function AboutUs() {
  const pillars = [
    {
      icon: <Award className="text-gold-500 w-8 h-8 shrink-0" />,
      title: "Premium Fabric Quality",
      description: "We source only the finest cotton, linen, and blends to ensure durability, exceptional drape, and all-day comfort."
    },
    {
      icon: <Heart className="text-gold-500 w-8 h-8 shrink-0" />,
      title: "Tailored to Fit",
      description: "Our apparel is selected for its superior stitching and modern slim/regular cuts to fit various body shapes beautifully."
    },
    {
      icon: <ShieldCheck className="text-gold-500 w-8 h-8 shrink-0" />,
      title: "Curated Styles",
      description: "We handpick every item in our store to reflect the latest seasonal trends as well as timeless wardrobe classics."
    },
    {
      icon: <ThumbsUp className="text-gold-500 w-8 h-8 shrink-0" />,
      title: "Honest Community Pricing",
      description: "As your local neighborhood men's wear shop, we deliver premium boutique styles without the heavy luxury price tags."
    }
  ];

  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-xs font-bold text-gold-600 uppercase tracking-widest block mb-2">Our Story</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
            About Noor Men's Wear
          </h2>
          <div className="w-12 h-1 bg-gold-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Story Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative">
            {/* Background design accents */}
            <div className="absolute -top-4 -left-4 w-72 h-72 bg-gold-200/40 rounded-3xl -z-10 blur-xl"></div>
            <div className="absolute -bottom-4 -right-4 w-72 h-72 bg-slate-100 rounded-3xl -z-10"></div>
            
            {/* Visual Image */}
            <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-100 bg-slate-50 aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3]">
              <img 
                src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&auto=format&fit=crop&q=80" 
                alt="Menswear boutique showcase" 
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="font-display font-bold text-slate-900 text-2xl sm:text-3xl leading-snug">
              Serving the Modern Gentleman with Distinction & Integrity
            </h3>
            <p className="text-slate-600 font-light leading-relaxed">
              Founded with the vision of making premium fashion accessible to our local community, <strong>Noor Men's Wear</strong> has grown into a trusted neighborhood destination. We combine fine craftsmanship aesthetics with everyday practicality.
            </p>
            <p className="text-slate-600 font-light leading-relaxed">
              We specialize in offering high-quality daily shirts, stretch denim jeans, breathable chinos, pants, and more. Our collections represent a seamless transition from office professionalism to casual weekend ease.
            </p>
            <div className="grid grid-cols-3 gap-2 pt-4 border-t border-slate-200">
              <div className="text-center py-1 border-r border-slate-200">
                <span className="block font-display font-extrabold text-2xl sm:text-3xl text-gold-600">10+</span>
                <span className="text-[8px] sm:text-[10px] uppercase font-bold text-slate-500 tracking-wider block">Years Service</span>
              </div>
              <div className="text-center py-1 border-r border-slate-200">
                <span className="block font-display font-extrabold text-2xl sm:text-3xl text-gold-600">5k+</span>
                <span className="text-[8px] sm:text-[10px] uppercase font-bold text-slate-500 tracking-wider block">Customers</span>
              </div>
              <div className="text-center py-1">
                <span className="block font-display font-extrabold text-2xl sm:text-3xl text-gold-600">100%</span>
                <span className="text-[8px] sm:text-[10px] uppercase font-bold text-slate-500 tracking-wider block">Quality Check</span>
              </div>
            </div>
          </div>
        </div>

        {/* Pillars / Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
          {pillars.map((pillar, index) => (
            <div 
              key={index}
              className="flex space-x-4 p-6 rounded-2xl border border-slate-100 bg-slate-50/60 hover:bg-slate-50 transition-colors"
            >
              <div className="p-3 bg-white rounded-xl shadow-sm border border-slate-100 h-fit">
                {pillar.icon}
              </div>
              <div>
                <h4 className="font-display font-bold text-slate-900 text-lg mb-1">{pillar.title}</h4>
                <p className="text-slate-500 text-sm font-light leading-relaxed">{pillar.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
