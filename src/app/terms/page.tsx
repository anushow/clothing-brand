import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of service for wealth4life (W4L) online store.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen pt-20 sm:pt-24 pb-12 px-4 sm:px-6 max-w-4xl mx-auto">
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight uppercase mb-6 sm:mb-8">
        Terms of Service
      </h1>
      
      <div className="space-y-5 sm:space-y-6 text-gray-700 dark:text-gray-300">
        <section>
          <h2 className="text-xl sm:text-2xl font-bold uppercase mb-3 sm:mb-4">Introduction</h2>
          <p className="text-sm sm:text-base">
            Welcome to wealth4life (W4L). By accessing our website, you agree to be bound by these
            terms of service. Please read them carefully before using our website.
          </p>
        </section>
        
        <section>
          <h2 className="text-xl sm:text-2xl font-bold uppercase mb-3 sm:mb-4">Use of Website</h2>
          <p className="text-sm sm:text-base">
            You may use our website for personal, non-commercial purposes. You may not reproduce,
            distribute, or modify any content from our website without our prior written consent.
          </p>
        </section>
        
        <section>
          <h2 className="text-xl sm:text-2xl font-bold uppercase mb-3 sm:mb-4">Orders and Payments</h2>
          <p className="text-sm sm:text-base">
            All orders are subject to availability. We reserve the right to refuse or cancel any
            order. Prices are subject to change without notice.
          </p>
        </section>
        
        <section>
          <h2 className="text-xl sm:text-2xl font-bold uppercase mb-3 sm:mb-4">Limitation of Liability</h2>
          <p className="text-sm sm:text-base">
            wealth4life (W4L) shall not be liable for any indirect, incidental, special, or
            consequential damages arising out of or in connection with your use of our website.
          </p>
        </section>
        
        <section>
          <h2 className="text-xl sm:text-2xl font-bold uppercase mb-3 sm:mb-4">Contact Us</h2>
          <p className="text-sm sm:text-base">
            If you have any questions about these terms of service, please contact us at
            Gabrielwealthemmaunel@gmail.com.
          </p>
        </section>
      </div>
    </div>
  );
}
