import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Eye, EyeOff, LogOut, ArrowLeft, Upload, Link, Check, AlertTriangle } from 'lucide-react';
import { categories, allSizes } from '../data/initialProducts';

export default function AdminPanel({ products, setProducts, setActivePage }) {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return sessionStorage.getItem('noor_admin_auth') === 'true';
  });
  
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [colorsInput, setColorsInput] = useState('');
  
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add'); // 'add' | 'edit'
  const [editingProductId, setEditingProductId] = useState(null);
  
  // Image input selection mode ('file' or 'url')
  const [imageMode, setImageMode] = useState('file');

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: 'Shirts',
    sizes: [],
    image: '',
    isNewArrival: false,
    isHidden: false,
    description: ''
  });

  const [formError, setFormError] = useState('');

  // Handle Admin Login
  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'noor@123') {
      setIsLoggedIn(true);
      sessionStorage.setItem('noor_admin_auth', 'true');
      setLoginError('');
    } else {
      setLoginError('Incorrect password! Please try again.');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    sessionStorage.removeItem('noor_admin_auth');
  };

  // Open Modal for Add
  const handleOpenAddModal = () => {
    setModalMode('add');
    setFormData({
      name: '',
      price: '',
      category: 'Shirts',
      sizes: [],
      colors: [],
      image: '',
      isNewArrival: false,
      isHidden: false,
      description: ''
    });
    setColorsInput('');
    setFormError('');
    setIsModalOpen(true);
  };

  // Open Modal for Edit
  const handleOpenEditModal = (product) => {
    setModalMode('edit');
    setEditingProductId(product.id);
    setFormData({
      name: product.name,
      price: product.price,
      category: product.category,
      sizes: product.sizes || [],
      colors: product.colors || [],
      image: product.image || '',
      isNewArrival: product.isNewArrival || false,
      isHidden: product.isHidden || false,
      description: product.description || ''
    });
    setColorsInput(product.colors ? product.colors.join(', ') : '');
    // Check if current image looks like base64 or URL to set the toggle
    if (product.image && product.image.startsWith('data:image')) {
      setImageMode('file');
    } else {
      setImageMode('url');
    }
    setFormError('');
    setIsModalOpen(true);
  };

  // Handle Form Inputs
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Handle Size checkbox toggle
  const handleSizeToggle = (size) => {
    setFormData((prev) => {
      const sizes = prev.sizes.includes(size)
        ? prev.sizes.filter((s) => s !== size)
        : [...prev.sizes, size];
      return { ...prev, sizes };
    });
  };

  // Handle image file upload to base64
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        setFormError('Image size exceeds 2MB. Please upload a smaller image.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({
          ...prev,
          image: reader.result
        }));
        setFormError('');
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle form submission
  const handleSaveProduct = (e) => {
    e.preventDefault();
    
    // Validations
    if (!formData.name.trim()) {
      setFormError('Product Name is required.');
      return;
    }
    if (!formData.price || isNaN(formData.price) || Number(formData.price) <= 0) {
      setFormError('Please enter a valid price greater than 0.');
      return;
    }
    
    const productPrice = parseFloat(formData.price);
    
    if (modalMode === 'add') {
      // Add Product
      const newProduct = {
        id: Date.now(), // Unique ID
        name: formData.name.trim(),
        price: productPrice,
        category: formData.category,
        sizes: formData.sizes,
        colors: formData.colors || [],
        image: formData.image,
        isNewArrival: formData.isNewArrival,
        isHidden: formData.isHidden,
        description: formData.description.trim()
      };
      
      const updatedProducts = [newProduct, ...products];
      setProducts(updatedProducts);
      localStorage.setItem('noor_products_v4', JSON.stringify(updatedProducts));
    } else {
      // Edit Product
      const updatedProducts = products.map((p) => {
        if (p.id === editingProductId) {
          return {
            ...p,
            name: formData.name.trim(),
            price: productPrice,
            category: formData.category,
            sizes: formData.sizes,
            colors: formData.colors || [],
            image: formData.image,
            isNewArrival: formData.isNewArrival,
            isHidden: formData.isHidden,
            description: formData.description.trim()
          };
        }
        return p;
      });
      setProducts(updatedProducts);
      localStorage.setItem('noor_products_v4', JSON.stringify(updatedProducts));
    }

    setIsModalOpen(false);
  };

  // Delete product
  const handleDeleteProduct = (productId, name) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      const updatedProducts = products.filter((p) => p.id !== productId);
      setProducts(updatedProducts);
      localStorage.setItem('noor_products_v4', JSON.stringify(updatedProducts));
    }
  };

  // Toggle Visibility directly from table
  const handleToggleVisibility = (product) => {
    const updatedProducts = products.map((p) => {
      if (p.id === product.id) {
        return { ...p, isHidden: !p.isHidden };
      }
      return p;
    });
    setProducts(updatedProducts);
    localStorage.setItem('noor_products_v4', JSON.stringify(updatedProducts));
  };

  // Toggle New Arrival directly from table
  const handleToggleNewArrival = (product) => {
    const updatedProducts = products.map((p) => {
      if (p.id === product.id) {
        return { ...p, isNewArrival: !p.isNewArrival };
      }
      return p;
    });
    setProducts(updatedProducts);
    localStorage.setItem('noor_products_v4', JSON.stringify(updatedProducts));
  };

  // RENDER: Login Page
  if (!isLoggedIn) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center bg-slate-50 px-4">
        <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-xl max-w-md w-full relative">
          <div className="text-center mb-8">
            <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-white mx-auto mb-4 font-bold text-xl">
              🔑
            </div>
            <h2 className="text-2xl font-bold font-display text-slate-900">Admin Portal Login</h2>
            <p className="text-slate-500 text-xs mt-1">Please enter the security password to manage catalog collections.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-xs font-semibold text-slate-550 uppercase tracking-wider mb-2">
                Store Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password..."
                className="w-full bg-slate-50 border border-slate-200 focus:border-red-500 focus:ring-1 focus:ring-red-500 rounded-xl py-3.5 px-4 text-sm text-slate-800 placeholder-slate-455 outline-none transition-colors"
              />
            </div>

            {loginError && (
              <div className="flex items-center space-x-2 bg-red-50 text-red-650 p-3 rounded-lg text-xs font-medium">
                <AlertTriangle size={14} className="shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-slate-900 hover:bg-slate-800 text-white py-3.5 px-4 rounded-xl font-semibold text-sm transition-all duration-300 shadow-md shadow-slate-950/10 cursor-pointer"
            >
              Verify & Unlock
            </button>
          </form>

          <button
            onClick={() => setActivePage('home')}
            className="w-full mt-4 flex items-center justify-center space-x-2 text-slate-450 hover:text-slate-600 text-xs font-medium py-2"
          >
            <ArrowLeft size={12} />
            <span>Return to Public Site</span>
          </button>
        </div>
      </div>
    );
  }

  // RENDER: Admin Catalog Workspace
  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Workspace Title bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 font-display">
              Catalog Management Panel
            </h1>
            <p className="text-slate-500 text-sm mt-1">
              Add new inventory products, adjust prices, highlight new arrivals, or delete items.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleOpenAddModal}
              className="flex items-center space-x-2 bg-slate-900 hover:bg-slate-800 text-white px-5 py-3 rounded-xl font-semibold text-sm transition-all duration-200 shadow-md cursor-pointer"
            >
              <Plus size={16} />
              <span>Add New Product</span>
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 px-5 py-3 rounded-xl font-semibold text-sm transition-all duration-200 cursor-pointer"
            >
              <LogOut size={16} />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Product List Table */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-100 text-left">
              <thead className="bg-slate-50/70">
                <tr>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Product Info</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Price</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Sizes</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">New Arrival</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white text-sm">
                {products.length > 0 ? (
                  products.map((product) => (
                    <tr key={product.id} className="hover:bg-slate-50/50 transition-colors">
                      {/* Image + Title */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-14 rounded-lg bg-slate-50 border border-slate-100 overflow-hidden shrink-0">
                            {product.image ? (
                              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-slate-350 text-xs">📷</div>
                            )}
                          </div>
                          <div>
                            <div className="font-semibold text-slate-900">{product.name}</div>
                            <div className="text-xs text-slate-400 max-w-[200px] truncate">{product.description || 'No description'}</div>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
                          {product.category}
                        </span>
                      </td>

                      {/* Price */}
                      <td className="px-6 py-4 whitespace-nowrap font-semibold text-slate-900 font-display">
                        ₹{product.price.toLocaleString('en-IN')}
                      </td>

                      {/* Sizes */}
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-1 max-w-[220px]">
                          {product.sizes && product.sizes.length > 0 ? (
                            product.sizes.map((s) => (
                              <span key={s} className="bg-slate-50 border border-slate-200 text-slate-600 text-[10px] font-bold px-1.5 py-0.5 rounded">
                                {s}
                              </span>
                            ))
                          ) : (
                            <span className="text-slate-405 text-xs">-</span>
                          )}
                        </div>
                      </td>

                      {/* New Arrival Toggle */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button
                          onClick={() => handleToggleNewArrival(product)}
                          className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                            product.isNewArrival
                              ? 'bg-amber-500/10 text-amber-600 border border-amber-500/25'
                              : 'bg-slate-100 text-slate-400 border border-transparent hover:border-slate-300'
                          }`}
                        >
                          {product.isNewArrival ? 'Yes' : 'No'}
                        </button>
                      </td>

                      {/* Visibility Status */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button
                          onClick={() => handleToggleVisibility(product)}
                          className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                            product.isHidden
                              ? 'bg-red-50 text-red-650 border border-red-200/50'
                              : 'bg-emerald-50 text-emerald-750 border border-emerald-200/50'
                          }`}
                        >
                          {product.isHidden ? (
                            <>
                              <EyeOff size={12} />
                              <span>Hidden</span>
                            </>
                          ) : (
                            <>
                              <Eye size={12} />
                              <span>Active</span>
                            </>
                          )}
                        </button>
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            onClick={() => handleOpenEditModal(product)}
                            className="p-2 text-slate-400 hover:text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                            title="Edit Product"
                          >
                            <Edit2 size={15} />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(product.id, product.name)}
                            className="p-2 text-slate-400 hover:text-red-600 bg-slate-50 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                            title="Delete Product"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>

                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="text-center py-12 text-slate-400 font-light">
                      No products exist in your inventory yet. Click "Add New Product" to populate the catalog.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* RENDER MODAL: Add / Edit Product Form */}
      {isModalOpen && (
        <div className="fixed inset-0 z-55 overflow-y-auto bg-slate-900/60 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 max-w-2xl w-full max-h-[90vh] overflow-y-auto flex flex-col">
            
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-150 flex items-center justify-between shrink-0">
              <h2 className="text-xl font-bold font-display text-slate-900">
                {modalMode === 'add' ? 'Add New Product Inventory' : 'Edit Product Information'}
              </h2>
              <button 
                onClick={() => setIsModalOpen(false)} 
                className="text-slate-400 hover:text-slate-655 font-bold p-1 rounded-lg text-lg"
              >
                ✕
              </button>
            </div>

            {/* Modal Body / Form */}
            <form onSubmit={handleSaveProduct} className="p-6 space-y-6 flex-grow overflow-y-auto">
              
              {/* Product Name */}
              <div>
                <label className="block text-xs font-semibold text-slate-550 uppercase tracking-wider mb-2">Product Title *</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g. Classic Linen Shirt..."
                  className="w-full bg-slate-50 border border-slate-200 focus:border-gold-555 rounded-xl py-3 px-4 text-sm text-slate-800 placeholder-slate-400 outline-none"
                />
              </div>

              {/* Price & Category row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-550 uppercase tracking-wider mb-2">Price (INR ₹) *</label>
                  <input
                    type="number"
                    name="price"
                    required
                    value={formData.price}
                    onChange={handleInputChange}
                    placeholder="e.g. 1499"
                    className="w-full bg-slate-50 border border-slate-200 focus:border-gold-555 rounded-xl py-3 px-4 text-sm text-slate-800 placeholder-slate-400 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-555 uppercase tracking-wider mb-2">Category *</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-gold-555 rounded-xl py-3 px-4 text-sm text-slate-800 outline-none cursor-pointer"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-semibold text-slate-555 uppercase tracking-wider mb-2">Product Description</label>
                <textarea
                  name="description"
                  rows="3"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Enter fabric specifications, styling advice, or details..."
                  className="w-full bg-slate-50 border border-slate-200 focus:border-gold-555 rounded-xl py-3 px-4 text-sm text-slate-800 placeholder-slate-400 outline-none resize-none"
                ></textarea>
              </div>

              {/* Sizes Available (Checkboxes) */}
              <div>
                <label className="block text-xs font-semibold text-slate-555 uppercase tracking-wider mb-2">Available Sizes</label>
                <div className="flex flex-wrap gap-2">
                  {allSizes.map((size) => {
                    const isChecked = formData.sizes.includes(size);
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => handleSizeToggle(size)}
                        className={`h-9 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center border ${
                          isChecked
                            ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                            : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Styles/Colors Input */}
              <div>
                <label className="block text-xs font-semibold text-slate-555 uppercase tracking-wider mb-2">
                  Product Styles/Colors (Comma-separated, optional)
                </label>
                <input
                  type="text"
                  name="colorsInput"
                  value={colorsInput}
                  onChange={(e) => {
                    setColorsInput(e.target.value);
                    const colorArr = e.target.value.split(',').map(s => s.trim()).filter(Boolean);
                    setFormData(prev => ({ ...prev, colors: colorArr }));
                  }}
                  placeholder="e.g. Teal Stripe, Grey Stripe"
                  className="w-full bg-slate-50 border border-slate-200 focus:border-gold-555 rounded-xl py-3 px-4 text-sm text-slate-800 placeholder-slate-400 outline-none"
                />
              </div>

              {/* Image Input Segment */}
              <div>
                <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-3">
                  <label className="block text-xs font-semibold text-slate-555 uppercase tracking-wider">Product Image</label>
                  <div className="flex space-x-2 text-xs">
                    <button
                      type="button"
                      onClick={() => { setImageMode('file'); setFormData(prev=>({...prev, image:''})) }}
                      className={`flex items-center space-x-1.5 px-2 py-1 rounded transition-colors ${imageMode === 'file' ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-100'}`}
                    >
                      <Upload size={12} />
                      <span>Upload Local</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => { setImageMode('url'); setFormData(prev=>({...prev, image:''})) }}
                      className={`flex items-center space-x-1.5 px-2 py-1 rounded transition-colors ${imageMode === 'url' ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-100'}`}
                    >
                      <Link size={12} />
                      <span>External URL</span>
                    </button>
                  </div>
                </div>

                {imageMode === 'file' ? (
                  <div className="flex items-center space-x-4">
                    <label className="flex-grow flex flex-col items-center justify-center border-2 border-dashed border-slate-250 hover:border-gold-500 bg-slate-50/50 hover:bg-slate-50 p-6 rounded-xl cursor-pointer transition-all">
                      <Upload className="text-slate-400 mb-2" size={24} />
                      <span className="text-xs text-slate-600 font-semibold">Click to select photo</span>
                      <span className="text-[10px] text-slate-400 mt-0.5">JPEG, PNG up to 2MB (Converted to Base64)</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                    {formData.image && (
                      <div className="w-20 h-24 rounded-lg bg-slate-50 border border-slate-100 overflow-hidden relative shrink-0">
                        <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => setFormData((prev) => ({ ...prev, image: '' }))}
                          className="absolute inset-0 bg-black/60 hover:bg-black/80 flex items-center justify-center text-white text-xs font-semibold opacity-0 hover:opacity-100 transition-opacity"
                        >
                          Clear
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex gap-4">
                    <input
                      type="url"
                      name="image"
                      value={formData.image.startsWith('data:image') ? '' : formData.image}
                      onChange={handleInputChange}
                      placeholder="Paste image URL (e.g. https://images.unsplash.com/...)"
                      className="flex-grow bg-slate-50 border border-slate-200 focus:border-gold-555 rounded-xl py-3 px-4 text-sm text-slate-800 placeholder-slate-400 outline-none"
                    />
                    {formData.image && !formData.image.startsWith('data:image') && (
                      <div className="w-12 h-12 rounded-lg bg-slate-50 border border-slate-100 overflow-hidden relative shrink-0">
                        <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Toggles: New Arrival / Hidden */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <label className="flex items-center space-x-3 bg-slate-50/60 p-4 rounded-xl border border-slate-150 cursor-pointer hover:bg-slate-50">
                  <input
                    type="checkbox"
                    name="isNewArrival"
                    checked={formData.isNewArrival}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-amber-500 border-slate-300 rounded focus:ring-amber-500"
                  />
                  <div>
                    <span className="block text-sm font-semibold text-slate-900">Mark as New Arrival</span>
                    <span className="block text-[10px] text-slate-450">Displays in front page slider/spotlight</span>
                  </div>
                </label>

                <label className="flex items-center space-x-3 bg-slate-50/60 p-4 rounded-xl border border-slate-150 cursor-pointer hover:bg-slate-55">
                  <input
                    type="checkbox"
                    name="isHidden"
                    checked={formData.isHidden}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-red-500 border-slate-300 rounded focus:ring-red-500"
                  />
                  <div>
                    <span className="block text-sm font-semibold text-slate-900">Hide Product from Catalog</span>
                    <span className="block text-[10px] text-slate-450">Instantly sets product to inactive/out of stock</span>
                  </div>
                </label>
              </div>

              {/* Form Validation Errors */}
              {formError && (
                <div className="flex items-center space-x-2 bg-red-50 text-red-650 p-3 rounded-lg text-xs font-medium">
                  <AlertTriangle size={14} className="shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {/* Modal footer / Actions */}
              <div className="flex items-center justify-end space-x-3 border-t border-slate-150 pt-6 mt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 px-5 py-3 rounded-xl font-semibold text-sm transition-all duration-200 cursor-pointer animate-fade-in"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-3 rounded-xl font-semibold text-sm transition-all duration-200 cursor-pointer flex items-center space-x-1.5 shadow-md shadow-slate-950/5"
                >
                  <Check size={16} />
                  <span>Save Inventory Changes</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </div>
  );
}
