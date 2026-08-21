import React, { useState, useEffect } from 'react';
import MenuItem from './MenuItem';

const MenuList = () => {
  const [menuData, setMenuData] = useState([]);
  const [activeCategory, setActiveCategory] = useState('');

  useEffect(() => {
    fetch('/data/menuData.json')
      .then(res => res.json())
      .then(data => {
        setMenuData(data);
        if (data.length > 0) {
          setActiveCategory(data[0].category);
        }
      })
      .catch(err => console.error("Error loading menu data:", err));
  }, []);

  const scrollToCategory = (categoryId) => {
    setActiveCategory(categoryId);
    const element = document.getElementById(`category-${categoryId}`);
    if (element) {
      // Offset for the fixed headers (Navbar + Category Bar)
      const offset = 140; 
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  if (menuData.length === 0) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-xl text-gray-500 dark:text-gray-400 animate-pulse font-medium">Loading Menu...</div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-32">
      
      {/* Sticky Category Navigation */}
      <div className="sticky top-[80px] z-30 bg-[#fdfbf7]/95 dark:bg-[#111827]/95 backdrop-blur-md py-4 mb-8 -mx-4 px-4 sm:mx-0 sm:px-0 border-b border-gray-200 dark:border-gray-800 overflow-x-auto no-scrollbar transition-colors duration-300">
        <div className="flex space-x-2 sm:space-x-4">
          {menuData.map(category => (
            <button
              key={category.category}
              onClick={() => scrollToCategory(category.category)}
              className={`whitespace-nowrap px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all shadow-sm ${
                activeCategory === category.category
                  ? 'bg-red-600 text-white border-2 border-red-600'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-2 border-transparent hover:bg-red-50 dark:hover:bg-gray-700 hover:text-red-600 dark:hover:text-white'
              }`}
            >
              {category.category}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Categories */}
      <div className="space-y-12">
        {menuData.map((category) => (
          <div key={category.category} id={`category-${category.category}`} className="scroll-mt-40">
            <div className="text-center w-full">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white mb-8 border-b-2 border-red-600 inline-block pb-2 px-4">
                {category.category}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              {category.items.map(item => (
                <div key={item.id} className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 dark:border-gray-700">
                  <MenuItem item={item} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MenuList;
