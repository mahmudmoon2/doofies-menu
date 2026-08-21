import React from 'react';

const Marquee = () => {
  return (
    <div className="w-full sticky top-0 z-50 shadow-md">
      {/* Navbar with Logo */}
      <div className="bg-black/95 backdrop-blur-md flex items-center justify-center py-3">
        <img src="/images/logo.png" alt="Doofies Logo" className="h-12 w-auto object-contain" />
      </div>
      
      {/* Marquee */}
      <div className="bg-gradient-to-r from-red-700 via-red-600 to-red-700 text-white text-sm py-2 overflow-hidden border-b border-red-800">
        <div className="whitespace-nowrap animate-marquee font-semibold tracking-wide flex space-x-8">
          <span>🛵 Delivery Charge: 20 TK per km from Mirpur 14</span>
          <span>•</span>
          <span>🌙 We deliver late night till 4 AM</span>
          <span>•</span>
          <span>🔥 Best Fried Chicken & Burgers in Town!</span>
        </div>
      </div>
    </div>
  );
};

export default Marquee;
