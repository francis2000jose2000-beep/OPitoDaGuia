import React from 'react';

export default function PhotoGallery() {
  const photos = [
    { id: 1, label: 'Interior do Restaurante', aspect: 'aspect-[4/3]' },
    { id: 2, label: 'Frango Assado', aspect: 'aspect-square' },
    { id: 3, label: 'Salada Fresca', aspect: 'aspect-[3/4]' },
    { id: 4, label: 'Mesa Pronta', aspect: 'aspect-square' },
    { id: 5, label: 'A Nossa Garrafeira', aspect: 'aspect-[4/3]' },
    { id: 6, label: 'Vista Exterior', aspect: 'aspect-[3/4]' },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-black uppercase tracking-widest">Galeria</h2>
          <div className="w-16 h-1 bg-black mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[250px]">
          {photos.map((photo, index) => (
            <div 
              key={photo.id} 
              className={`bg-gray-200 border border-gray-300 relative overflow-hidden group ${
                index === 0 || index === 4 ? 'sm:col-span-2 row-span-2' : 
                index === 2 || index === 5 ? 'row-span-2' : 'row-span-1'
              }`}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 group-hover:scale-105 transition-transform duration-500">
                <svg className="w-10 h-10 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-sm font-semibold uppercase tracking-wider">{photo.label}</span>
              </div>
              {/* Dark overlay on hover */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}