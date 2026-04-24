import React from 'react';
import { MENU_DATA, MenuItem } from '../data/menu';

export default function MenuGrid() {
  const categories = ['PRATOS PRINCIPAIS', 'ACOMPANHAMENTOS', 'BEBIDAS', 'EXTRAS'] as const;

  return (
    <section id="menu" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-black uppercase tracking-widest">A Nossa Ementa</h2>
          <div className="w-16 h-1 bg-black mx-auto mt-4"></div>
        </div>

        {categories.map(category => {
          const categoryItems = MENU_DATA.filter(item => item.category === category);
          if (categoryItems.length === 0) return null;

          return (
            <div key={category} className="mb-16 last:mb-0">
              <h3 className="text-2xl font-bold text-black uppercase tracking-wider mb-8 border-b border-gray-200 pb-2">
                {category}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {categoryItems.map((item) => (
                  <MenuCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function MenuCard({ item }: { item: MenuItem }) {
  return (
    <div className="bg-white group">
      {/* Image Placeholder Area */}
      <div className="aspect-[4/3] bg-gray-100 flex flex-col items-center justify-center relative overflow-hidden mb-4 border border-gray-200 rounded-2xl">
        <svg className="w-12 h-12 text-gray-300 mb-2 group-hover:scale-110 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <span className="text-xs text-gray-400 font-medium uppercase tracking-widest">Photo</span>
      </div>
      
      {/* Info */}
      <div className="flex justify-between items-start px-1">
        <h4 className="text-lg font-bold text-black pr-4">{item.name}</h4>
        <span className="text-lg font-bold text-gray-500 whitespace-nowrap">€{item.price.toFixed(2)}</span>
      </div>
    </div>
  );
}