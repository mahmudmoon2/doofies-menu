import React from 'react';

const Navbar = () => {
  return (
    <div className="w-full sticky top-0 z-40 shadow-sm bg-white h-[80px]">
      {/* Navbar with Logo - White Background */}
      <div className="flex items-center justify-center h-full border-b border-gray-100 overflow-hidden relative">
        <img 
          src="/images/logo.png" 
          alt="Doofies Logo" 
          className="h-28 w-28 object-cover rounded-[2rem] shadow-sm transform scale-110 absolute" 
        />
      </div>
    </div>
  );
};

export default Navbar;
