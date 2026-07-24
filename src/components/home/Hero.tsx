"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const heroSlides = [
  { src: "/images/hero-bg-v2.jpg", alt: "W4L Original Campaign" },
  { src: "/images/hero-slide-2.jpg", alt: "W4L Stadium Collection" },
  { src: "/images/hero-slide-3.jpg", alt: "W4L Street Lookbook" },
  { src: "/images/hero-slide-4.jpg", alt: "W4L Urban Collection" },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  }, []);

  // Auto-advance every 6 seconds
  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <>
      {/* ==================== MOBILE HERO (unchanged) ==================== */}
      <section className="relative w-full min-h-screen overflow-hidden flex items-center justify-center lg:hidden">
        {/* Background Slideshow */}
        <AnimatePresence mode="popLayout">
          <motion.div
            key={`mobile-${currentSlide}`}
            className="absolute inset-0 z-0"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.2, ease: "easeInOut" },
              scale: { duration: 8, ease: "linear" },
            }}
          >
            <Image
              src={heroSlides[currentSlide].src}
              alt={heroSlides[currentSlide].alt}
              fill
              priority={currentSlide === 0}
              className="object-cover object-center"
              sizes="100vw"
            />
          </motion.div>
        </AnimatePresence>

        {/* Gradient overlay */}
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/70 via-black/30 to-black/85" />

        {/* Mobile Hero Content */}
        <div className="relative z-10 flex flex-col items-center text-center px-4 sm:px-6 text-white">
          <motion.h1
            className="text-3xl sm:text-4xl font-black tracking-tighter uppercase mb-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            wealth4life <br /> <span className="text-red-500">W4L</span>
          </motion.h1>

          <motion.p
            className="text-base sm:text-lg font-light mb-8 max-w-md"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            Street culture. Raw energy. Built different.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
          >
            <Link
              href="/shop"
              className="inline-flex items-center justify-center px-6 py-3 sm:px-8 sm:py-4 text-sm font-bold uppercase tracking-widest bg-white text-black hover:bg-gray-200 transition-colors duration-300 rounded-full"
            >
              Shop Now
            </Link>
          </motion.div>
        </div>

        {/* Mobile Dot Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex items-center gap-3">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`rounded-full transition-all duration-500 ${
                index === currentSlide
                  ? "w-8 h-2.5 bg-white"
                  : "w-2.5 h-2.5 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </section>

      {/* ==================== DESKTOP HERO (editorial split layout) ==================== */}
      <section className="hidden lg:flex min-h-screen bg-black text-white overflow-hidden">
        {/* Left Side: Brand Text & CTA */}
        <div className="flex-1 flex flex-col justify-center px-12 xl:px-20 2xl:px-28 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <p className="text-sm font-medium tracking-[0.35em] uppercase text-gray-400 mb-6">
              The Official Collection
            </p>
            <h1 className="text-6xl xl:text-7xl 2xl:text-8xl font-black tracking-tighter uppercase leading-[0.9] mb-6">
              wealth
              <br />
              4life
              <br />
              <span className="text-red-500">W4L</span>
            </h1>
            <p className="text-lg xl:text-xl font-light text-gray-300 mb-10 max-w-md leading-relaxed">
              Street culture. Raw energy. Built different. — premium streetwear for those who refuse to blend in.
            </p>

            <div className="flex items-center gap-4 mb-12">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center px-8 py-4 text-sm font-bold uppercase tracking-widest bg-white text-black hover:bg-gray-200 transition-colors duration-300 rounded-full"
              >
                Shop Now
              </Link>
              <Link
                href="/collections"
                className="inline-flex items-center justify-center px-8 py-4 text-sm font-bold uppercase tracking-widest border border-white/30 text-white hover:border-white hover:bg-white/10 transition-all duration-300 rounded-full"
              >
                Collections
              </Link>
            </div>

            {/* Desktop Dot Indicators */}
            <div className="flex items-center gap-3">
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`rounded-full transition-all duration-500 ${
                    index === currentSlide
                      ? "w-10 h-2.5 bg-white"
                      : "w-2.5 h-2.5 bg-white/30 hover:bg-white/60"
                  }`}
                />
              ))}
              <span className="ml-3 text-xs text-gray-500 font-medium tracking-widest">
                {String(currentSlide + 1).padStart(2, "0")} / {String(heroSlides.length).padStart(2, "0")}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Portrait Image Showcase */}
        <div className="flex-1 relative flex items-center justify-center py-8 pr-8 xl:pr-12">
          {/* Ambient glow behind image */}
          <div className="absolute inset-0 bg-gradient-to-l from-red-900/10 via-transparent to-transparent pointer-events-none" />

          <div className="relative w-full max-w-[520px] 2xl:max-w-[580px] aspect-[3/4] rounded-sm overflow-hidden shadow-2xl shadow-black/50">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={`desktop-${currentSlide}`}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  opacity: { duration: 1, ease: "easeInOut" },
                  scale: { duration: 6, ease: "linear" },
                }}
              >
                <Image
                  src={heroSlides[currentSlide].src}
                  alt={heroSlides[currentSlide].alt}
                  fill
                  priority={currentSlide === 0}
                  className="object-cover object-top"
                  sizes="50vw"
                />
              </motion.div>
            </AnimatePresence>

            {/* Subtle bottom gradient on image */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/40 to-transparent z-[1]" />
          </div>
        </div>
      </section>
    </>
  );
}
