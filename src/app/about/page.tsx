'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="flex flex-col-reverse lg:flex-row gap-12 lg:gap-20 items-center">
        
        {/* Left Column: Typography & Content */}
        <motion.div 
          className="flex-1 space-y-8 w-full"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
        >
          <div>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter uppercase mb-2">
              Built <br />
              <span className="text-red-600">Different.</span>
            </h1>
            <p className="text-lg sm:text-xl font-medium text-gray-500 tracking-widest uppercase">
              The Wealth4Life (W4L) Story
            </p>
          </div>
          
          <div className="space-y-6 text-gray-800 dark:text-gray-200 text-base sm:text-lg font-light leading-relaxed">
            <p>
              Founded with a passion for street culture and raw energy, <strong className="font-bold">wealth4life</strong> isn't just about what you wear—it's about how you carry yourself. We design for the bold, the driven, and those who refuse to blend in.
            </p>
            <p>
              Every piece in our collection is crafted with obsessive attention to detail, premium materials, and a fit that speaks volumes before you even say a word.
            </p>
          </div>
          
          <div className="pt-6 border-t border-gray-200 dark:border-gray-800">
            <h2 className="text-xl sm:text-2xl font-bold uppercase mb-3">Our Mission</h2>
            <p className="text-gray-600 dark:text-gray-400 font-light">
              To empower you to express your most authentic self through streetwear that stands the test of time, trends, and elements.
            </p>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row gap-4">
            <Link 
              href="/shop"
              className="inline-flex items-center justify-center px-8 py-4 bg-foreground text-background font-black uppercase tracking-widest hover:opacity-80 transition-opacity rounded-sm w-full sm:w-auto"
            >
              Shop The Collection
            </Link>
            <Link 
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-foreground text-foreground font-black uppercase tracking-widest hover:bg-foreground hover:text-background transition-colors rounded-sm w-full sm:w-auto"
            >
              Contact Us
            </Link>
          </div>
        </motion.div>

        {/* Right Column: Imagery (Appears on top on mobile due to flex-col-reverse) */}
        <motion.div 
          className="flex-1 w-full"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-gray-100 dark:bg-gray-900 shadow-2xl">
            <Image
              src="/images/hero-bg-v2.jpg"
              alt="W4L Streetwear Lifestyle"
              fill
              className="object-cover object-center hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>
        </motion.div>

      </div>
    </div>
  );
}
