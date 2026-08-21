import React, { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext';
import toast from 'react-hot-toast';

const MenuItem = ({ item }) => {
  const { addToCart, hasSeenPopup, setHasSeenPopup } = useContext(CartContext);
  const [selectedSize, setSelectedSize] = useState(item.variants ? item.variants[0].size : null);
  
  const currentPrice = item.variants 
    ? item.variants.find(v => v.size === selectedSize)?.price 
    : item.price;

  const handleAdd = (e) => {
    e.stopPropagation();
    addToCart(item, selectedSize, currentPrice);
    const itemTitle = item.title;
    
    if (!hasSeenPopup) {
      toast.custom((t) => (
        <div
          className={`${
            t.visible ? 'animate-enter' : 'animate-leave'
          } max-w-md w-full bg-white dark:bg-gray-800 shadow-2xl rounded-2xl pointer-events-auto flex flex-col overflow-hidden border border-red-100 dark:border-red-900/40 ring-1 ring-black ring-opacity-5 transform transition-all`}
          style={{ fontFamily: "'Hind Siliguri', sans-serif" }}
        >
          <div className="p-4 flex items-start bg-gradient-to-r from-red-50 to-white dark:from-gray-800 dark:to-gray-800">
            <div className="flex-shrink-0 pt-0.5">
              <div className="h-12 w-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center shadow-inner border border-red-200 dark:border-red-800/50">
                <svg className="h-6 w-6 text-red-600 dark:text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
            </div>
            <div className="ml-4 w-0 flex-1">
              <p className="text-base font-bold text-gray-900 dark:text-white leading-tight">
                <span className="font-sans">{itemTitle}</span> কার্টে যোগ করা হয়েছে!
              </p>
              <p className="mt-1.5 text-sm text-gray-600 dark:text-gray-300 font-semibold leading-snug">
                ডেলিভারি চার্জ মিরপুর 14 থেকে প্রতি কিলোমিটার 20 টাকা করে
              </p>
            </div>
            <div className="ml-4 flex-shrink-0 flex">
              <button
                onClick={() => toast.dismiss(t.id)}
                className="bg-white/50 dark:bg-gray-800/50 rounded-full inline-flex text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 p-1 transition-colors"
              >
                <span className="sr-only">Close</span>
                <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      ), { duration: 4000, position: 'top-center' });
      
      setHasSeenPopup(true);
    } else {
      toast.success(`Added ${itemTitle} to cart!`, {
        duration: 1000,
        style: {
          borderRadius: '10px',
          background: '#333',
          color: '#fff',
        },
      });
    }
  };

  const handleVariantClick = (e, size) => {
    e.stopPropagation();
    setSelectedSize(size);
  };

  return (
    <div className={`flex flex-col h-full ${!item.is_available ? 'opacity-50 grayscale' : ''}`}>
      <div className="flex space-x-4">
        <img src={item.image_url} alt={item.title} className="w-24 h-24 sm:w-32 sm:h-32 object-cover rounded-xl shadow-sm" />
        <div className="flex-1 flex flex-col">
          <h3 className="font-bold text-lg sm:text-xl text-gray-800 dark:text-gray-100 leading-tight">{item.title}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 mb-2 line-clamp-2">{item.description}</p>
          
          {!item.is_available && (
            <span className="bg-red-500 text-white px-3 py-1 text-[10px] sm:text-xs rounded-full font-bold uppercase tracking-wider self-start mt-auto">
              Out of Stock
            </span>
          )}
        </div>
      </div>
      
      {item.is_available && (
        <div className="mt-auto pt-4 flex flex-col">
          {item.variants && (
            <div className="flex flex-wrap gap-1.5 mb-3">
              {item.variants.map(v => (
                <button
                  key={v.size}
                  onClick={(e) => handleVariantClick(e, v.size)}
                  className={`px-3 py-1 text-xs font-semibold rounded-full border transition-all ${
                    selectedSize === v.size 
                      ? 'bg-red-600 border-red-600 text-white shadow-sm' 
                      : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-red-400 dark:hover:border-red-500'
                  }`}
                >
                  {v.size}
                </button>
              ))}
            </div>
          )}
          
          <div className="flex justify-between items-center mt-1">
            <span className="font-extrabold text-gray-900 dark:text-white text-lg">
              {currentPrice} <span className="text-sm font-medium text-gray-500 dark:text-gray-400">৳</span>
            </span>
            <button 
              onClick={handleAdd}
              className="bg-red-600 hover:bg-red-700 text-white font-bold py-1.5 px-6 rounded-full transition-all shadow-sm hover:shadow-md transform active:scale-95 text-sm"
            >
              Add
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MenuItem;
