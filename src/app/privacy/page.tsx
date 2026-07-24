import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for wealth4life (W4L) online store.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen pt-20 sm:pt-24 pb-12 px-4 sm:px-6 max-w-4xl mx-auto">
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight uppercase mb-6 sm:mb-8">
        Privacy Policy
      </h1>
      
      <div className="space-y-5 sm:space-y-6 text-gray-700 dark:text-gray-300">
        <section>
          <h2 className="text-xl sm:text-2xl font-bold uppercase mb-3 sm:mb-4">Introduction</h2>
          <p className="text-sm sm:text-base">
            Welcome to wealth4life (W4L). We respect your privacy and are committed to protecting
            your personal information. This privacy policy explains how we collect, use, and share
            your information when you visit our website.
          </p>
        </section>
        
        <section>
          <h2 className="text-xl sm:text-2xl font-bold uppercase mb-3 sm:mb-4">Information We Collect</h2>
          <p className="text-sm sm:text-base">
            We may collect personal information such as your name, email address, and phone number
            when you contact us or make a purchase. We also collect non-personal information such
            as your IP address and browsing behavior.
          </p>
        </section>
        
        <section>
          <h2 className="text-xl sm:text-2xl font-bold uppercase mb-3 sm:mb-4">How We Use Your Information</h2>
          <p className="text-sm sm:text-base">
            We use your information to process orders, communicate with you, and improve our
            website and services. We do not sell your personal information to third parties.
          </p>
        </section>
        
        <section>
          <h2 className="text-xl sm:text-2xl font-bold uppercase mb-3 sm:mb-4">Contact Us</h2>
          <p className="text-sm sm:text-base">
            If you have any questions about this privacy policy, please contact us at
            Gabrielwealthemmaunel@gmail.com.
          </p>
        </section>
      </div>
    </div>
  );
}
