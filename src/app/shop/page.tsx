'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard from '@/components/product/ProductCard';
import { allProducts, categories } from '@/lib/products';

function ShopContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(categoryParam);
  
  // Sync with URL param when it changes (e.g. coming from Collections page)
  useEffect(() => {
    setSelectedCategory(categoryParam);
  }, [categoryParam]);

  const filteredProducts = selectedCategory 
    ? allProducts.filter(p => p.category === selectedCategory)
    : allProducts;
  
  return (
    <div className="min-h-screen pt-20 sm:pt-24 pb-12 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="mb-8 sm:mb-12">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight uppercase mb-4">
          Shop All
        </h1>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
          Explore our full collection of streetwear essentials.
        </p>
      </div>
      
      {/* Category filters */}
      <div className="flex flex-wrap gap-2 sm:gap-3 mb-8 sm:mb-10">
        <button
          onClick={() => setSelectedCategory(null)}
          className={`px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
            !selectedCategory 
              ? 'bg-black text-white dark:bg-white dark:text-black' 
              : 'border border-gray-300 dark:border-gray-700 hover:border-black dark:hover:border-white'
          }`}
        >
          All
        </button>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
              selectedCategory === category 
                ? 'bg-black text-white dark:bg-white dark:text-black' 
                : 'border border-gray-300 dark:border-gray-700 hover:border-black dark:hover:border-white'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
      
      {/* Product grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            title={product.title}
            price={product.price}
            imageUrl={product.imageUrl}
          />
        ))}
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen pt-20 sm:pt-24 pb-12 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight uppercase mb-4">
            Shop All
          </h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
            Loading products...
          </p>
        </div>
      </div>
    }>
      <ShopContent />
    </Suspense>
  );
}
