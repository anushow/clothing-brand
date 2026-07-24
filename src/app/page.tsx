import Hero from "@/components/home/Hero";
import ProductCard from "@/components/product/ProductCard";
import { allProducts } from "@/lib/products";

export default function Home() {
  const newArrivals = allProducts.slice(0, 10);
  
  return (
    <div className="flex flex-col w-full">
      <Hero />
      
      <section id="shop" className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 max-w-7xl mx-auto w-full">
        <div className="flex flex-col gap-2 mb-8 sm:mb-12 text-center md:text-left">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight uppercase">
            New Arrivals
          </h2>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
            Fresh drops from the wealth4life collection.
          </p>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6 lg:gap-8">
          {newArrivals.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              title={product.title}
              price={product.price}
              imageUrl={product.imageUrl}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
