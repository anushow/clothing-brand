import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full py-10 sm:py-12 px-4 sm:px-6 border-t border-gray-200 dark:border-gray-800 bg-background text-foreground mt-16 sm:mt-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <div className="text-lg sm:text-xl font-black tracking-tighter uppercase">wealth4life</div>
          <div className="text-xs text-gray-500 tracking-widest">(W4L)</div>
        </div>
        
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm font-medium">
          <Link href="/privacy" className="hover:opacity-70 transition-opacity">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:opacity-70 transition-opacity">
            Terms of Service
          </Link>
          <Link href="/contact" className="hover:opacity-70 transition-opacity">
            Contact Us
          </Link>
        </div>
        
        <div className="text-xs sm:text-sm text-gray-500 text-center md:text-right">
          © {new Date().getFullYear()} wealth4life (W4L). All rights reserved.
        </div>
      </div>
    </footer>
  );
}
