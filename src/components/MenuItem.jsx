import React, { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext';
import toast from 'react-hot-toast';

const MenuItem = ({ item }) => {
  const { addToCart } = useContext(CartContext);
  const [selectedSize, setSelectedSize] = useState(item.variants ? item.variants[0].size : null);
  
  const currentPrice = item.variants 
    ? item.variants.find(v => v.size === selectedSize)?.price 
    : item.price;

  const handleAdd = (e) => {
    e.stopPropagation();
    addToCart(item, selectedSize, currentPrice);
    toast.success(`Added ${item.title} to cart!`, {
      style: {
        borderRadius: '10px',
        background: '#333',
        color: '#fff',
      },
    });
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
