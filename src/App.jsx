import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Collections from './components/Collections';
import NewArrivals from './components/NewArrivals';
import Branded from './components/Branded';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';
import CourierOrder from './components/CourierOrder';
import { initialProducts } from './data/initialProducts';
import './App.css';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [products, setProducts] = useState([]);
  const [prefilledOrderItem, setPrefilledOrderItem] = useState(null);
  const [bagCount, setBagCount] = useState(0);

  // Initialize and load products from Local Storage
  useEffect(() => {
    const savedProducts = localStorage.getItem('noor_products_v4');
    if (savedProducts) {
      try {
        setProducts(JSON.parse(savedProducts));
      } catch (err) {
        console.error('Failed to parse local storage products, falling back to initial data', err);
        setProducts(initialProducts);
        localStorage.setItem('noor_products_v4', JSON.stringify(initialProducts));
      }
    } else {
      setProducts(initialProducts);
      localStorage.setItem('noor_products_v4', JSON.stringify(initialProducts));
    }
  }, []);

  // Secret access triggers (URL Hash #admin & keyboard shortcut Ctrl+Shift+A)
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#admin') {
        setActivePage('admin');
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    };

    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setActivePage('admin');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Callback to pre-fill item and redirect to Courier Checkout page
  const handleDirectCourierOrder = (product, selectedSize, selectedColor) => {
    setPrefilledOrderItem({
      product,
      size: selectedSize,
      color: selectedColor,
      quantity: 1
    });
    setBagCount((prev) => prev + 1);
    setActivePage('courier-order');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Renders the main content based on state routing
  const renderContent = () => {
    switch (activePage) {
      case 'home':
        return <Home setActivePage={setActivePage} products={products} onCourierOrder={handleDirectCourierOrder} />;
      case 'collections':
        return <Collections products={products} onCourierOrder={handleDirectCourierOrder} />;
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
      case 'admin':
        return (
          <AdminPanel 
            products={products} 
            setProducts={setProducts} 
            setActivePage={setActivePage} 
          />
        );
      default:
        return <Home setActivePage={setActivePage} products={products} onCourierOrder={handleDirectCourierOrder} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#EFEDE8] text-[#101010] selection:bg-[#c19e3f] selection:text-[#101010]">
      {/* Header and navigation with Marquee Ticker */}
      <Navbar activePage={activePage} setActivePage={setActivePage} bagCount={bagCount} />

      {/* Main body viewport */}
      <main className="flex-grow">
        {renderContent()}
      </main>

      {/* Footer across all pages */}
      <Footer setActivePage={setActivePage} />
    </div>
  );
}

