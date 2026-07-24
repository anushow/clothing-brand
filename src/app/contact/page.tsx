'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    subject: '',
    message: ''
  });
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const recipient = 'Gabrielwealthemmaunel@gmail.com';
    const subject = encodeURIComponent(formData.subject || `Message from ${formData.name}`);
    const body = encodeURIComponent(
      `Hi Wealth4Life,\n\nName: ${formData.name}\n\n${formData.message}`
    );
    
    // Opens the user's default mail app (Gmail on most phones)
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  };
  
  return (
    <div className="min-h-screen pt-20 sm:pt-24 pb-12 px-4 sm:px-6 max-w-4xl mx-auto">
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight uppercase mb-6 sm:mb-8">
        Contact Us
      </h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
        <div>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-6 sm:mb-8">
            Have a question or want to get in touch? Fill out the form and it will open your email app so you can send it directly.
          </p>
          
          <div className="space-y-5 sm:space-y-6">
            <div>
              <h3 className="text-base sm:text-lg font-bold uppercase mb-2">Email</h3>
              <a 
                href="mailto:Gabrielwealthemmaunel@gmail.com" 
                className="text-sm sm:text-base text-gray-600 dark:text-gray-400 hover:text-foreground transition-colors"
              >
                Gabrielwealthemmaunel@gmail.com
              </a>
            </div>
            
            <div>
              <h3 className="text-base sm:text-lg font-bold uppercase mb-2">Phone</h3>
              <a 
                href="tel:+2349056325274" 
                className="text-sm sm:text-base text-gray-600 dark:text-gray-400 hover:text-foreground transition-colors"
              >
                +234 905 632 5274
              </a>
            </div>
          </div>
        </div>
        
        <div>
          <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
            <div>
              <label htmlFor="name" className="block text-xs sm:text-sm font-bold uppercase mb-2">
                Your Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-foreground text-base"
                placeholder="Enter your name"
              />
            </div>
            
            <div>
              <label htmlFor="subject" className="block text-xs sm:text-sm font-bold uppercase mb-2">
                Subject
              </label>
              <input
                id="subject"
                type="text"
                required
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-foreground text-base"
                placeholder="What is this about?"
              />
            </div>
            
            <div>
              <label htmlFor="message" className="block text-xs sm:text-sm font-bold uppercase mb-2">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-foreground text-base resize-none"
                placeholder="Write your message here..."
              />
            </div>
            
            <button
              type="submit"
              className="w-full py-4 bg-foreground text-background font-bold uppercase tracking-widest rounded-full hover:opacity-90 transition-opacity"
            >
              Send via Email
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
