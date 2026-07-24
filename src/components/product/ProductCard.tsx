"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { useCart } from "@/context/CartContext";

export interface ProductCardProps {
  id: string;
  title: string;
  price: number;
  imageUrl: string;
}

export default function ProductCard({ id, title, price, imageUrl }: ProductCardProps) {
  const { addToCart } = useCart();
  const router = useRouter();
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    if (addedToCart) {
      const timer = setTimeout(() => setAddedToCart(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [addedToCart]);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart({ id, title, price, imageUrl });
    setAddedToCart(true);
  };

  const handleCardClick = () => {
    router.push(`/product/${id}`);
  };

  return (
    <div 
      onClick={handleCardClick} 
      className="group flex flex-col gap-4 cursor-pointer"
      role="link"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter') handleCardClick(); }}
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-gray-100 dark:bg-gray-900 rounded-lg">

        {/* Skeleton shimmer — visible until the image loads or if it errors */}
        {(!imgLoaded || imgError) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800 animate-pulse">
            <span className="text-3xl font-black tracking-tighter text-white/20 uppercase select-none">
              W4L
            </span>
            <span className="mt-2 text-xs text-white/10 uppercase tracking-widest">
              {imgError ? "Photo coming soon" : "Loading…"}
            </span>
          </div>
        )}

        {/* Actual product image */}
        {!imgError && (
          <Image
            src={imageUrl}
            alt={title}
            fill
            className={`object-cover transition-all duration-500 group-hover:scale-105 ${
              imgLoaded ? "opacity-100" : "opacity-0"
            }`}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgError(true)}
          />
        )}

        {/* Add to Cart overlay button */}
        <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
          <button
            className={`w-full py-2.5 sm:py-3 text-sm font-semibold rounded-full shadow-lg transition-all duration-200 ${
              addedToCart 
                ? "bg-green-600 text-white" 
                : "bg-white text-black hover:bg-gray-200"
            }`}
            onClick={handleAddToCart}
          >
            {addedToCart ? "Added!" : "Add to Cart"}
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="text-sm sm:text-base lg:text-lg font-medium tracking-tight line-clamp-2">{title}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">${price.toFixed(2)}</p>
      </div>
    </div>
  );
}
