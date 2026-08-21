import React, { useEffect, useState } from 'react';

const AnimatedBackground = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden bg-[#fdfbf7] dark:bg-[#111827] transition-colors duration-300">
      {/* Decorative Blobs that move slightly based on scroll */}
      
      {/* Top Right Blob */}
      <div 
        className="absolute top-0 right-0 w-96 h-96 bg-red-100 dark:bg-red-900/30 rounded-full mix-blend-multiply dark:mix-blend-lighten filter blur-3xl opacity-50"
        style={{
          transform: `translate(${scrollY * 0.1}px, ${scrollY * 0.2}px)`,
          transition: 'transform 0.1s ease-out'
        }}
      />

      {/* Middle Left Blob */}
      <div 
        className="absolute top-1/3 left-[-100px] w-[500px] h-[500px] bg-yellow-100 dark:bg-yellow-900/20 rounded-full mix-blend-multiply dark:mix-blend-lighten filter blur-3xl opacity-40"
        style={{
          transform: `translate(${scrollY * 0.05}px, ${-scrollY * 0.15}px)`,
          transition: 'transform 0.1s ease-out'
        }}
      />

      {/* Bottom Right Blob */}
      <div 
        className="absolute bottom-[-100px] right-[-100px] w-[600px] h-[600px] bg-red-50 dark:bg-red-900/20 rounded-full mix-blend-multiply dark:mix-blend-lighten filter blur-3xl opacity-60"
        style={{
          transform: `translate(${-scrollY * 0.08}px, ${-scrollY * 0.1}px)`,
          transition: 'transform 0.1s ease-out'
        }}
      />
      
      {/* Floating subtle food icons/shapes (Optional, could just use CSS pattern) */}
      <div 
        className="absolute w-full h-full opacity-[0.03] dark:opacity-[0.05]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23dc2626' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          transform: `translateY(${-scrollY * 0.3}px)`,
        }}
      />
    </div>
  );
};

export default AnimatedBackground;
