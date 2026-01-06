import React, { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import Background from './components/Background';
import ProductCard from './components/ProductCard';
import CartSidebar from './components/CartSidebar';
import { MOCK_PRODUCTS } from './constants';
import { Product, CartItem, Category } from './types';
import { Search, Filter } from 'lucide-react';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter(product => {
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            product.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen text-white relative selection:bg-purple-500 selection:text-white">
      <Background />
      
      <Navbar cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} />
      
      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cartItems={cart} 
        onRemoveItem={removeFromCart}
      />

      <main className="pt-32 pb-20 px-4 max-w-7xl mx-auto">
        
        {/* Hero Section */}
        <section className="text-center mb-24 relative z-10">
          <div className="inline-flex items-center gap-2 mb-6 px-5 py-2 rounded-full border border-purple-500/30 bg-purple-900/20 text-purple-200 text-sm font-medium backdrop-blur-md shadow-[0_0_15px_rgba(168,85,247,0.2)]">
            <span>🚀</span> 
            <span>The Future of Digital Assets</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight leading-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400">
              Upgrade Your 
            </span>
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 drop-shadow-[0_0_35px_rgba(168,85,247,0.5)]">
              Digital Reality
            </span>
          </h1>
          
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed opacity-90">
            Discover premium resources, AI models, and software tools curated for the next generation of creators.
          </p>
          
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center max-w-xl mx-auto">
            <div className="relative w-full group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
              <div className="relative flex items-center bg-black border border-white/10 rounded-2xl">
                <Search className="absolute left-4 text-gray-400 h-5 w-5" />
                <input 
                  type="text" 
                  placeholder="Search for assets..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-transparent focus:outline-none text-white placeholder-gray-500"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 justify-center mb-16 relative z-10">
          {['All', ...Object.values(Category)].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat as any)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedCategory === cat 
                  ? 'bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.4)] scale-105' 
                  : 'bg-white/5 text-gray-400 border border-white/5 hover:bg-white/10 hover:border-white/20 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
          {filteredProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAddToCart={addToCart} 
            />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            <Filter className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p className="text-xl">No products found matching your criteria.</p>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-black/50 backdrop-blur-sm py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Nebula Digital Store. All rights reserved.
          </p>
          <div className="flex justify-center gap-6 mt-4">
             <a href="#" className="text-gray-600 hover:text-purple-400 transition-colors">Terms</a>
             <a href="#" className="text-gray-600 hover:text-purple-400 transition-colors">Privacy</a>
             <a href="#" className="text-gray-600 hover:text-purple-400 transition-colors">License</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;