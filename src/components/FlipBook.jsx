import React, { useState, useEffect, useRef } from 'react';
import HTMLFlipBook from 'react-pageflip';
import Page from './Page';
import Marquee from './Marquee';

const FlipBook = () => {
  const [menuData, setMenuData] = useState([]);
  const bookRef = useRef();

  useEffect(() => {
    fetch('/data/menuData.json')
      .then(res => res.json())
      .then(data => setMenuData(data))
      .catch(err => console.error("Error loading menu data:", err));
  }, []);

  const jumpToPage = (index) => {
    if (bookRef.current) {
      bookRef.current.pageFlip().turnToPage(index + 2);
    }
  };

  return (
    <div className="flex flex-col items-center justify-start min-h-screen pb-24" style={{
      backgroundImage: "url('https://www.transparenttextures.com/patterns/dark-wood.png')",
      backgroundColor: "#1a1a1a"
    }}>
      <Marquee />
      
      <div className="w-full max-w-5xl flex justify-center px-4 mt-12 perspective-1000">
        {menuData.length > 0 ? (
          <div className="relative shadow-2xl rounded-lg">
            <HTMLFlipBook 
              width={450} 
              height={650} 
              size="stretch"
              minWidth={315}
              maxWidth={500}
              minHeight={450}
              maxHeight={750}
              maxShadowOpacity={0.6}
              showCover={true}
              mobileScrollSupport={true}
              className="mx-auto"
              ref={bookRef}
            >
              {/* Front Cover */}
              <div className="bg-black text-white flex flex-col items-center justify-center border-l-8 border-gray-900 rounded-r-2xl shadow-[inset_-10px_0_20px_rgba(0,0,0,0.5)] bg-opacity-95" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/stardust.png')" }}>
                <div className="border-4 border-yellow-600/50 p-8 rounded-xl flex flex-col items-center m-6 bg-black/40 backdrop-blur-sm">
                  <img src="/images/logo.png" alt="Doofies Logo" className="w-48 object-contain mb-8 drop-shadow-2xl" />
                  <h2 className="text-2xl font-serif tracking-[0.3em] text-yellow-500 drop-shadow-md">MENU</h2>
                  <div className="w-16 h-1 bg-yellow-600 mt-6 rounded"></div>
                </div>
                <div className="absolute bottom-10 opacity-60 flex flex-col items-center animate-pulse">
                  <span className="text-xs tracking-widest uppercase mb-2">Swipe to Open</span>
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </div>
              </div>

              {/* Index Page */}
              <div className="bg-[#fdfbf7] p-8 sm:p-10 rounded-r-xl shadow-[inset_15px_0_30px_rgba(0,0,0,0.1)] relative border-l border-gray-300">
                <div className="absolute top-0 bottom-0 left-0 w-8 bg-gradient-to-r from-black/10 to-transparent"></div>
                <h2 className="text-4xl font-serif font-bold mb-8 text-center text-red-800 border-b-2 border-red-200 pb-4">Table of Contents</h2>
                <ul className="space-y-5">
                  {menuData.map((category, index) => (
                    <li 
                      key={index} 
                      className="group cursor-pointer flex justify-between items-end border-b border-gray-200 border-dashed pb-1 hover:border-red-400 transition-colors"
                      onClick={() => jumpToPage(index)}
                    >
                      <span className="text-xl font-medium text-gray-800 group-hover:text-red-600 transition-colors font-serif">{category.category}</span>
                      <span className="text-gray-500 font-bold group-hover:text-red-500">{index + 2}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Dynamic Category Pages */}
              {menuData.map((category, index) => (
                <Page key={category.category} category={category} number={index + 2} isLeftPage={(index + 2) % 2 === 0} />
              ))}
              
              {/* Back Cover */}
              <div className="bg-black text-white flex flex-col items-center justify-center border-r-8 border-gray-900 rounded-l-2xl shadow-[inset_10px_0_20px_rgba(0,0,0,0.5)]">
                <img src="/images/logo.png" alt="Doofies Logo" className="w-32 opacity-50 grayscale mb-6" />
                <h2 className="text-xl font-serif tracking-widest text-gray-400">THANK YOU</h2>
              </div>
              
            </HTMLFlipBook>
          </div>
        ) : (
          <div className="text-white text-2xl animate-pulse font-serif mt-20">Opening Menu...</div>
        )}
      </div>
    </div>
  );
};

export default FlipBook;
