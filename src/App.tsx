import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import DeliveryLinks from './components/DeliveryLinks';
import PhotoGallery from './components/PhotoGallery';
import MenuGrid from './components/MenuGrid';
import ReservationForm from './components/ReservationForm';

function App() {
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans text-black">
      <Navbar />
      
      {/* Main Content Area */}
      <main className="flex-1 w-full">
        <HeroSection />
        <DeliveryLinks />
        <MenuGrid />
        <PhotoGallery />
        <ReservationForm />
      </main>
      
      {/* Footer */}
      <footer className="bg-black text-gray-400 py-12 text-center text-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-8">
            <img 
              src="https://tomato-tremendous-partridge-955.mypinata.cloud/ipfs/bafkreibe7s5zuxtbw5kjqj7otryrhlbooqtneyszdbxm7wpyc3dmhymh6u" 
              alt="O Pito da Guia Logo" 
              className="w-12 h-12 object-contain invert mx-auto mb-4" 
            />
            <h2 className="text-2xl font-extrabold text-white tracking-widest uppercase">O Pito da Guia</h2>
          </div>
          <p>&copy; {new Date().getFullYear()} O Pito da Guia. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;