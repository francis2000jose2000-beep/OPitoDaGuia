import React from 'react';

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center gap-2">
              <img 
                src="https://tomato-tremendous-partridge-955.mypinata.cloud/ipfs/bafkreibe7s5zuxtbw5kjqj7otryrhlbooqtneyszdbxm7wpyc3dmhymh6u" 
                alt="O Pito da Guia Logo" 
                className="w-8 h-8 object-contain" 
              />
              <span className="font-extrabold text-2xl text-black tracking-tight uppercase">O Pito da Guia</span>
            </div>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden sm:flex sm:items-center sm:space-x-8">
            <a href="#menu" className="text-gray-600 hover:text-black px-3 py-2 rounded-md font-medium transition-colors uppercase text-sm tracking-wider">Ementa</a>
            <a href="#reservation" className="text-gray-600 hover:text-black px-3 py-2 rounded-md font-medium transition-colors uppercase text-sm tracking-wider">Reservar Mesa</a>
            <a href="#contact" className="text-gray-600 hover:text-black px-3 py-2 rounded-md font-medium transition-colors uppercase text-sm tracking-wider">Contactos</a>
          </div>

          {/* Mobile Menu Button (Mock) */}
          <div className="flex items-center sm:hidden">
            <button type="button" className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-black hover:bg-gray-100 focus:outline-none">
              <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}