import React, { useContext } from 'react';
import Navbar from './components/Navbar';
import MenuList from './components/MenuList';
import CartModal from './components/CartModal';
import AnimatedBackground from './components/AnimatedBackground';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { CartContext } from './context/CartContext';
import { Toaster } from 'react-hot-toast';

function App() {
  const { cart, setIsCartOpen } = useContext(CartContext);
  
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen relative font-sans text-gray-900">
      <AnimatedBackground />
      <Toaster 
        position="bottom-center" 
        toastOptions={{ duration: 1000 }} 
      />
      <Navbar />
      <MenuList />
      
      {/* Floating Buttons */}
      <FloatingWhatsApp />
      {/* Floating Cart Button */}
      <button 
        onClick={() => setIsCartOpen(true)}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 bg-red-600 hover:bg-red-700 text-white p-3 sm:p-4 rounded-full shadow-2xl z-40 flex items-center justify-center transition-all hover:scale-105 active:scale-95 border-2 border-red-500"
      >
        <div className="relative">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-3 bg-yellow-400 text-black text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full shadow-md">
              {totalItems}
            </span>
          )}
        </div>
      </button>

      <CartModal />
    </div>
  );
}

export default App;
