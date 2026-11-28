import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Collections from './components/Collections';
import NewArrivals from './components/NewArrivals';
import Branded from './components/Branded';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CourierOrder from './components/CourierOrder';
import { initialProducts, categories as initialCategories } from './data/initialProducts';
import { supabase } from './lib/supabase';
import './App.css';

export default function App() {
  const [activePage, setActivePage]                 = useState('home');
  const [products, setProducts]                     = useState([]);
  const [categories, setCategories]                 = useState([]);
  const [prefilledOrderItem, setPrefilledOrderItem] = useState(null);
  const [bagCount, setBagCount]                     = useState(0);
  const [loadingProducts, setLoadingProducts]       = useState(true);

  // ─── Load products & categories from Supabase ──────────────────────────────
  useEffect(() => {
    loadCatalog();

    // Refresh when user switches back to tab
    const onFocus = () => loadCatalog();
    window.addEventListener('focus', onFocus);

    // Real-time subscription: re-fetch whenever products or categories change
    const channel = supabase
      .channel('catalog-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'products' }, () => {
        loadCatalog();
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'categories' }, () => {
        loadCatalog();
      })
      .subscribe();

    return () => {
      window.removeEventListener('focus', onFocus);
      supabase.removeChannel(channel);
    };
  }, []);

  const loadCatalog = async () => {
    try {
      const [prodRes, catRes] = await Promise.all([
        supabase
          .from('products')
          .select(`
            id,
            name,
            description,
            price,
            discount_price,
            category:categories(name),
            sizes,
            colors,
            status,
            is_featured,
            stock_quantity,
            product_images(url, is_primary, sort_order)
          `)
          .eq('status', 'active')
          .order('created_at', { ascending: false }),
        supabase
          .from('categories')
          .select('id, name')
          .eq('is_active', true)
          .order('sort_order', { ascending: true })
          .order('name', { ascending: true }),
      ]);

      if (prodRes.error) throw prodRes.error;

      if (catRes.data && catRes.data.length > 0) {
        setCategories(catRes.data.map(c => c.name));
      } else {
        setCategories(initialCategories);
      }

      if (prodRes.data && prodRes.data.length > 0) {
        const mapped = prodRes.data.map(p => ({
          id:           p.id,
          name:         p.name,
          price:        Number(p.price),
          category:     p.category?.name || 'Uncategorized',
          sizes:        p.sizes  || [],
          colors:       p.colors || [],
          description:  p.description || '',
          isNewArrival: p.is_featured || false,
          isHidden:     p.status !== 'active',
          image: (() => {
            const imgs = p.product_images || [];
            const primary = imgs.find(i => i.is_primary);
            const first   = imgs.sort((a, b) => a.sort_order - b.sort_order)[0];
            return (primary || first)?.url || null;
          })(),
        }));
        setProducts(mapped);
      } else {
        setProducts(initialProducts);
      }
    } catch (err) {
      console.error('Supabase fetch failed, falling back to initial data:', err);
      setProducts(initialProducts);
      setCategories(initialCategories);
    } finally {
      setLoadingProducts(false);
    }
  };

  // ─── Courier order handler ──────────────────────────────────────────────────
  const handleDirectCourierOrder = (product, selectedSize, selectedColor) => {
    setPrefilledOrderItem({ product, size: selectedSize, color: selectedColor, quantity: 1 });
    setBagCount((prev) => prev + 1);
    setActivePage('courier-order');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ─── Route renderer ────────────────────────────────────────────────────────
  const renderContent = () => {
    if (loadingProducts) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="w-8 h-8 border-2 border-[#c19e3f] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-sm text-[#555]">Loading collection...</p>
          </div>
        </div>
      );
    }

    switch (activePage) {
      case 'home':
        return <Home setActivePage={setActivePage} products={products} onCourierOrder={handleDirectCourierOrder} />;
      case 'collections':
        return <Collections products={products} categories={categories} onCourierOrder={handleDirectCourierOrder} />;
      case 'new-arrivals':
        return <NewArrivals products={products} setActivePage={setActivePage} onCourierOrder={handleDirectCourierOrder} />;
      case 'branded':
        return <Branded onCourierOrder={handleDirectCourierOrder} />;
      case 'contact':
        return <Contact setActivePage={setActivePage} />;
      case 'courier-order':
        return (
          <CourierOrder
            products={products}
            prefilledItem={prefilledOrderItem}
            setPrefilledItem={setPrefilledOrderItem}
          />
        );
      default:
        return <Home setActivePage={setActivePage} products={products} onCourierOrder={handleDirectCourierOrder} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#EFEDE8] text-[#101010] selection:bg-[#c19e3f] selection:text-[#101010]">
      <Navbar activePage={activePage} setActivePage={setActivePage} bagCount={bagCount} />
      <main className="flex-grow">
        {renderContent()}
      </main>
      <Footer setActivePage={setActivePage} />
    </div>
  );
}
