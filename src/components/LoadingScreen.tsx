import { useState, useEffect } from 'react';

export function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // Start exit animation after 1.5 seconds
    const exitTimer = setTimeout(() => {
      setIsExiting(true);
    }, 1500);

    // Hide the loading screen after 2.5 seconds total
    const hideTimer = setTimeout(() => {
      setIsVisible(false);
    }, 2500);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <div className={`fixed inset-0 z-50 transition-all duration-1000 bg-gray-900 ${
      isExiting ? 'opacity-0 scale-110' : 'opacity-100 scale-100'
    }`}>
      {/* المحتوى */}
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <img 
            src="/src/assets/logo.png" 
            alt="StockEye AI Logo" 
            className={`mx-auto mb-6 transition-all duration-1000 ${
              isExiting 
                ? 'w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 scale-110 opacity-0' 
                : 'w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 animate-pulse'
            }`}
          />
          <div className={`text-white font-semibold mb-3 transition-all duration-1000 ${
            isExiting 
              ? 'text-4xl md:text-5xl lg:text-6xl opacity-0 scale-110' 
              : 'text-2xl md:text-3xl'
          }`}>StockEye AI</div>
          <div className={`text-gray-400 transition-all duration-1000 ${
            isExiting 
              ? 'text-xl md:text-2xl opacity-0 scale-110' 
              : 'text-base md:text-lg'
          }`}>Loading...</div>
        </div>
      </div>
    </div>
  );
}
