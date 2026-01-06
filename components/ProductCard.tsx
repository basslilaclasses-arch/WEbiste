import React, { useState } from 'react';
import { Product } from '../types';
import { ShoppingBag, Star, Zap } from 'lucide-react';
import { generateProductInsight } from '../services/geminiService';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const [insight, setInsight] = useState<string>('');
  const [loadingInsight, setLoadingInsight] = useState(false);

  const handleAiInsight = async () => {
    if (insight) return; // Already loaded
    setLoadingInsight(true);
    const text = await generateProductInsight(product.name, product.description);
    setInsight(text);
    setLoadingInsight(false);
  };

  return (
    <div className="group relative rounded-2xl bg-white/[0.03] border border-white/10 hover:border-purple-500/50 hover:bg-white/[0.06] transition-all duration-300 flex flex-col overflow-hidden backdrop-blur-sm">
      
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" 
        />
        <div className="absolute top-3 right-3 z-20 bg-black/60 backdrop-blur-md px-2 py-1 rounded-md text-xs font-medium text-purple-300 border border-purple-500/30">
          {product.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors">
            {product.name}
          </h3>
          <div className="flex items-center gap-1 text-yellow-400">
            <Star className="w-3 h-3 fill-current" />
            <span className="text-xs">{product.rating}</span>
          </div>
        </div>
        
        <p className="text-sm text-gray-400 mb-4 line-clamp-2">
          {product.description}
        </p>

        {/* AI Insight Section */}
        <div className="min-h-[20px] mb-4">
          {!insight && !loadingInsight && (
             <button 
               onClick={handleAiInsight}
               className="text-xs flex items-center gap-1 text-purple-400 hover:text-purple-300 transition-colors"
             >
               <Zap className="w-3 h-3" />
               Reveal AI Insight
             </button>
          )}
          {loadingInsight && (
            <span className="text-xs text-gray-500 animate-pulse">Consulting Neural Net...</span>
          )}
          {insight && (
            <p className="text-xs text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-blue-300 italic border-l-2 border-purple-500 pl-2">
              "{insight}"
            </p>
          )}
        </div>

        <div className="mt-auto flex items-center justify-between">
          <span className="text-xl font-bold text-white">
            ${product.price.toFixed(2)}
          </span>
          <button 
            onClick={() => onAddToCart(product)}
            className="flex items-center gap-2 bg-white/10 hover:bg-purple-600 hover:text-white text-white/90 px-4 py-2 rounded-lg transition-all duration-300 text-sm font-medium border border-white/5"
          >
            <ShoppingBag className="w-4 h-4" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;