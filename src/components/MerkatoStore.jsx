import React, { useState } from 'react';
import { 
  ShoppingBag, 
  ShoppingCart, 
  Search, 
  Filter, 
  Star, 
  TrendingUp, 
  Zap, 
  CheckCircle2, 
  Plus, 
  Minus, 
  Trash2, 
  Sparkles,
  ArrowRight,
  Package,
  Award,
  DollarSign
} from 'lucide-react';

export default function MerkatoStore({ items, setItems, heroImage }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [croMode, setCroMode] = useState(true); // Marketing Conversion Rate Optimization Toggle
  const [cart, setCart] = useState([]);
  const [orderCompleted, setOrderCompleted] = useState(false);

  // Cart operations
  const addToCart = (product) => {
    const existing = cart.find(i => i.id === product.id);
    if (existing) {
      setCart(cart.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const updateCartQty = (id, delta) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQty = item.qty + delta;
        return newQty > 0 ? { ...item, qty: newQty } : item;
      }
      return item;
    }));
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(i => i.id !== id));
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;

    // Deduct stock and increment sales count
    const updatedItems = items.map(p => {
      const cartItem = cart.find(c => c.id === p.id);
      if (cartItem) {
        return {
          ...p,
          stock: Math.max(0, p.stock - cartItem.qty),
          salesCount: p.salesCount + cartItem.qty
        };
      }
      return p;
    });

    setItems(updatedItems);
    setCart([]);
    setOrderCompleted(true);
    setTimeout(() => setOrderCompleted(false), 4000);
  };

  const cartTotalETB = cart.reduce((acc, i) => acc + (i.priceETB * i.qty), 0);
  const cartTotalUSD = cart.reduce((acc, i) => acc + (i.priceUSD * i.qty), 0);

  const filteredProducts = items.filter(p => {
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Merkato Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-slate-900 text-white border border-amber-800/30 shadow-xl">
        {heroImage && (
          <img 
            src={heroImage} 
            alt="Merkato Marketplace" 
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-overlay"
          />
        )}
        <div className="relative z-10 p-6 md:p-8 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase">
                <ShoppingBag className="w-3.5 h-3.5 text-amber-400" /> Digital Merkato E-Commerce Hub
              </div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-100">
                Merkato Store & CRO Simulator
              </h2>
              <p className="text-slate-300 text-sm md:text-base max-w-2xl">
                Inspired by Addis Ababa's vibrant Merkato. Demonstrating how marketing management principles and UI copy optimization directly drive sales conversions.
              </p>
            </div>

            {/* CRO Mode Toggle */}
            <div className="bg-slate-800/90 backdrop-blur border border-amber-500/40 rounded-2xl p-4 space-y-2 self-start md:self-auto min-w-[240px]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5 uppercase">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" /> CRO Optimization Mode
                </span>
                <button
                  onClick={() => setCroMode(!croMode)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                    croMode ? 'bg-amber-500' : 'bg-slate-600'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      croMode ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
              <p className="text-[11px] text-slate-300">
                {croMode 
                  ? '⚡ ACTIVE: High-converting headlines, social proof, & urgency triggers enabled.' 
                  : '⚪ OFF: Standard un-optimized layout.'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {orderCompleted && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-4 rounded-xl flex items-center justify-between animate-in fade-in">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" /> Order processed successfully! Inventory levels and sales counters updated.
          </div>
        </div>
      )}

      {/* Main Grid: Products on Left, Cart/Analytics on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Products Section (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          {/* Controls Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search Merkato items..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-800 dark:text-slate-200"
              />
            </div>

            <div className="flex items-center gap-1.5">
              {['All', 'Local Goods', 'Tech Services', 'Marketing Packages'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-lg transition ${
                    selectedCategory === cat
                      ? 'bg-amber-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Product Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredProducts.map(product => {
              const inStock = product.stock > 0;
              return (
                <div 
                  key={product.id}
                  className={`bg-white dark:bg-slate-900 rounded-xl border transition flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-md ${
                    croMode ? 'border-amber-400/40 dark:border-amber-500/30 ring-1 ring-amber-400/20' : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div>
                    {/* Image Header */}
                    <div className="relative h-44 overflow-hidden bg-slate-100 dark:bg-slate-800">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                      {croMode && product.badge && (
                        <span className="absolute top-2 left-2 bg-amber-500 text-slate-950 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider shadow">
                          {product.badge}
                        </span>
                      )}

                      {croMode && (
                        <span className="absolute bottom-2 right-2 bg-slate-950/80 backdrop-blur text-emerald-400 text-[10px] font-mono px-2 py-0.5 rounded flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" /> +{product.conversionRate}% Conv. Rate
                        </span>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-4 space-y-2">
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="font-semibold text-amber-600 dark:text-amber-400">{product.category}</span>
                        <div className="flex items-center gap-1 text-amber-500 font-bold">
                          <Star className="w-3.5 h-3.5 fill-amber-400" /> {product.rating} ({product.salesCount} sold)
                        </div>
                      </div>

                      <h4 className="font-bold text-slate-900 dark:text-slate-100 text-base leading-snug">
                        {product.name}
                      </h4>

                      {/* CRO Description vs Standard Description */}
                      <p className={`text-xs ${croMode ? 'text-slate-700 dark:text-slate-200 font-medium bg-amber-500/10 p-2.5 rounded-lg border border-amber-500/20' : 'text-slate-500 dark:text-slate-400'}`}>
                        {croMode ? `🔥 ${product.optimizedCopy}` : product.standardCopy}
                      </p>

                      {/* Stock Warning in CRO Mode */}
                      {croMode && (
                        <div className="text-[11px] text-amber-600 dark:text-amber-400 font-medium flex items-center gap-1">
                          <Zap className="w-3 h-3" />
                          {product.stock <= 10 
                            ? `Only ${product.stock} left in stock - High demand!` 
                            : `${product.stock} available for immediate delivery.`}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Price & Add To Cart Footer */}
                  <div className="p-4 pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <div>
                      <span className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                        ETB {product.priceETB.toLocaleString()}
                      </span>
                      <span className="text-xs text-slate-400 block font-mono">
                        ~ ${product.priceUSD.toFixed(2)} USD
                      </span>
                    </div>

                    <button
                      onClick={() => addToCart(product)}
                      disabled={!inStock}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                        !inStock
                          ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                          : croMode
                          ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-md shadow-amber-500/20'
                          : 'bg-slate-900 hover:bg-slate-800 text-white'
                      }`}
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      {inStock ? 'Add to Cart' : 'Sold Out'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Cart & Conversion Analytics Sidebar (4 cols) */}
        <div className="lg:col-span-4 space-y-5">
          {/* Cart Card */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base flex items-center gap-2">
                <ShoppingCart className="w-4 h-4 text-amber-500" /> Shopping Cart ({cart.reduce((a, b) => a + b.qty, 0)})
              </h3>
            </div>

            {cart.length === 0 ? (
              <div className="py-8 text-center text-slate-400 text-xs">
                Your cart is empty. Click "Add to Cart" on items to simulate purchase.
              </div>
            ) : (
              <div className="space-y-3">
                <div className="max-h-56 overflow-y-auto space-y-2 pr-1">
                  {cart.map(item => (
                    <div key={item.id} className="bg-slate-50 dark:bg-slate-950 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 text-xs">
                      <div className="truncate flex-1">
                        <p className="font-bold text-slate-800 dark:text-slate-200 truncate">{item.name}</p>
                        <p className="text-slate-500">ETB {item.priceETB.toLocaleString()}</p>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => updateCartQty(item.id, -1)}
                          className="p-1 hover:bg-slate-200 dark:hover:bg-slate-800 rounded"
                        >
                          <Minus className="w-3 h-3 text-slate-500" />
                        </button>
                        <span className="font-bold text-slate-800 dark:text-slate-200 w-4 text-center">{item.qty}</span>
                        <button
                          onClick={() => updateCartQty(item.id, 1)}
                          className="p-1 hover:bg-slate-200 dark:hover:bg-slate-800 rounded"
                        >
                          <Plus className="w-3 h-3 text-slate-500" />
                        </button>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-1 hover:bg-rose-100 text-rose-500 rounded ml-1"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Total */}
                <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Subtotal (USD):</span>
                    <span className="font-mono font-bold">${cartTotalUSD.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-slate-900 dark:text-slate-100">
                    <span>Total (ETB):</span>
                    <span className="text-amber-600 dark:text-amber-400">ETB {cartTotalETB.toLocaleString()}</span>
                  </div>

                  <button
                    onClick={handleCheckout}
                    className="w-full py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl shadow-md shadow-amber-500/20 transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    Complete Checkout <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Marketing Conversion Insights */}
          <div className="bg-slate-900 text-white rounded-2xl p-5 border border-slate-800 shadow-sm space-y-3 text-xs">
            <h4 className="font-bold text-amber-300 flex items-center gap-1.5 text-sm">
              <Award className="w-4 h-4 text-amber-400" /> Marketing Management Insights
            </h4>
            <p className="text-slate-300 leading-relaxed">
              Zemed's degree from <strong>Selale University (2023)</strong> and 1 year of sales experience prove that user interfaces are most effective when copywriting, visual hierarchy, and sales psychology align.
            </p>
            <div className="p-2.5 bg-slate-800/80 rounded-lg border border-slate-700/80 space-y-1 text-slate-300">
              <div className="flex justify-between">
                <span>CRO Copy Uplift:</span>
                <span className="font-bold text-emerald-400">+28% Avg Conversion</span>
              </div>
              <div className="flex justify-between">
                <span>React Component Speed:</span>
                <span className="font-bold text-sky-400">&lt; 100ms render</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
