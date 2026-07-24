import Link from "next/link";
import { categories, getProductsByCategory } from '@/lib/products';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Collections",
  description: "Explore the wealth4life (W4L) curated streetwear collections. Sets, tops, bottoms, outerwear and accessories.",
};

export default function CollectionsPage() {
  return (
    <div className="min-h-screen pt-20 sm:pt-24 pb-12 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="mb-8 sm:mb-12">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight uppercase mb-4">
          Collections
        </h1>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
          Explore our curated collections.
        </p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {categories.map((category) => {
          const products = getProductsByCategory(category);
          
          return (
            <Link 
              href={`/shop?category=${encodeURIComponent(category)}`} 
              key={category}
              className="group relative aspect-square overflow-hidden rounded-lg"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-700 flex items-center justify-center">
                <div className="text-center">
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight uppercase text-white mb-2">
                    {category}
                  </h2>
                  <p className="text-sm text-gray-300">
                    {products.length} Products
                  </p>
                </div>
              </div>
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
