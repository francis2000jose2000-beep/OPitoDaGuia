import React from 'react';

export default function DeliveryLinks() {
  return (
    <section className="py-16 bg-white border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-extrabold text-black uppercase tracking-widest mb-4">Prefere comer em casa?</h2>
        <p className="text-gray-500 mb-10 max-w-2xl mx-auto">
          Com vontade do nosso frango assado mas prefere ficar no conforto de casa? Faça a sua encomenda através dos nossos parceiros.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          {/* Uber Eats Placeholder */}
          <a 
            href="#" 
            className="group flex items-center justify-center w-full sm:w-72 h-20 bg-black text-white rounded-xl hover:bg-gray-800 transition-colors shadow-lg"
          >
            <div className="flex items-center gap-3">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9l6 4.5-6 4.5z"/></svg>
              <span className="text-lg font-bold uppercase tracking-wider">Pedir via Uber Eats</span>
            </div>
          </a>

          {/* Glovo Placeholder */}
          <a 
            href="#" 
            className="group flex items-center justify-center w-full sm:w-72 h-20 bg-white border-2 border-black text-black rounded-xl hover:bg-gray-50 transition-colors shadow-lg"
          >
            <div className="flex items-center gap-3">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/></svg>
              <span className="text-lg font-bold uppercase tracking-wider">Pedir via Glovo</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}