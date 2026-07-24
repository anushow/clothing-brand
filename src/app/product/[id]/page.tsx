'use client';

import Image from 'next/image';
import { useState, use } from 'react';
import { notFound } from 'next/navigation';
import { getProductById, allProducts } from '@/lib/products';
import { useCart } from '@/context/CartContext';
import ProductCard from '@/components/product/ProductCard';

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default function ProductPage({ params }: ProductPageProps) {
  const { id } = use(params);
  const product = getProductById(id);
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] || '');
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || '');
  
  if (!product) {
    notFound();
  }
  
  const relatedProducts = allProducts
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);
  
  return (
    <div className="min-h-screen pt-20 sm:pt-24 pb-12 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 mb-12 sm:mb-16">
        {/* Product image */}
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-gray-100 dark:bg-gray-900 rounded-lg">
          <Image
            src={product.imageUrl}
            alt={product.title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        
        {/* Product info */}
        <div className="flex flex-col gap-5 sm:gap-6">
          <div>
            <p className="text-xs sm:text-sm text-gray-500 uppercase tracking-widest mb-2">
              {product.category}
            </p>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight mb-2">
              {product.title}
            </h1>
            <p className="text-xl sm:text-2xl font-bold">${product.price.toFixed(2)}</p>
          </div>
          
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
            {product.description}
          </p>
          
          {/* Size selector */}
          <div>
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-widest mb-3">
              Size
            </h3>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-3 sm:px-4 py-2 rounded-full border transition-colors text-sm ${
                    selectedSize === size
                      ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white'
                      : 'border-gray-300 dark:border-gray-700 hover:border-black dark:hover:border-white'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
          
          {/* Color selector */}
          <div>
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-widest mb-3">
              Color
            </h3>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`px-3 sm:px-4 py-2 rounded-full border transition-colors text-sm ${
                    selectedColor === color
                      ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white'
                      : 'border-gray-300 dark:border-gray-700 hover:border-black dark:hover:border-white'
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>
          
          {/* Add to cart button */}
          <button
            onClick={() => addToCart({
              id: product.id,
              title: product.title,
              price: product.price,
              imageUrl: product.imageUrl,
              size: selectedSize,
              color: selectedColor
            })}
            className="w-full py-3 sm:py-4 bg-foreground text-background font-bold uppercase tracking-widest rounded-full hover:opacity-90 transition-opacity"
          >
            Add to Cart — {selectedSize} / {selectedColor}
          </button>
        </div>
      </div>
      
      {/* Related products */}
      {relatedProducts.length > 0 && (
        <div>
          <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight mb-6 sm:mb-8">
            You Might Also Like
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {relatedProducts.map((p) => (
              <ProductCard
                key={p.id}
                id={p.id}
                title={p.title}
                price={p.price}
                imageUrl={p.imageUrl}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
