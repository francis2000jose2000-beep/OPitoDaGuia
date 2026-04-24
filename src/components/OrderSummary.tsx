import React from 'react';
import { MenuItem } from '../data/menu';

interface OrderItem extends MenuItem {
  quantity: number;
}

interface OrderSummaryProps {
  items: OrderItem[];
  onCheckout: () => void;
  loading: boolean;
}

export default function OrderSummary({ items, onCheckout, loading }: OrderSummaryProps) {
  const totalAmount = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const isEmpty = items.length === 0;

  return (
    <div className="max-w-md mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-200">
      {/* Header */}
      <div className="bg-gray-50 p-6 border-b border-gray-200">
        <h2 className="text-xl font-extrabold text-black flex items-center gap-2 uppercase tracking-wide">
          <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          Order Summary
        </h2>
      </div>

      <div className="p-6">
        {/* Item List */}
        {isEmpty ? (
          <div className="text-center py-8 text-gray-500 flex flex-col items-center">
            <svg className="w-12 h-12 text-gray-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
            <p>Your cart is empty.</p>
            <p className="text-sm mt-1">Add items from the menu to start your order.</p>
          </div>
        ) : (
          <ul className="space-y-4 mb-6 max-h-64 overflow-y-auto pr-2">
            {items.map((item) => (
              <li key={item.id} className="flex justify-between items-center text-gray-700">
                <div className="flex items-center gap-3">
                  <span className="bg-gray-100 text-gray-600 font-bold px-2 py-1 rounded-md text-sm">{item.quantity}x</span>
                  <span className="font-medium text-black">{item.name}</span>
                </div>
                <span className="font-semibold text-black">€{(item.price * item.quantity).toFixed(2)}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Total Line */}
        <div className="border-t border-gray-200 pt-4 mb-6 flex justify-between items-end">
          <span className="text-gray-500 font-medium uppercase tracking-wider text-sm">Total</span>
          <span className="text-3xl font-black text-black">€{totalAmount.toFixed(2)}</span>
        </div>

        {/* Payment Security Badge */}
        <div className="bg-gray-50 rounded-2xl p-4 mb-6 border border-gray-200">
          <div className="flex items-center justify-center gap-2 text-sm text-gray-500 mb-1">
            <svg className="w-4 h-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Secure payment via <span className="font-bold text-black">Stripe</span>
          </div>
        </div>

        {/* Main Button */}
        <button 
          onClick={onCheckout}
          disabled={loading || isEmpty}
          className="w-full bg-black hover:bg-gray-800 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold py-4 px-4 rounded-xl transition-all duration-200 shadow-lg flex justify-center items-center gap-2"
        >
          {loading ? 'Processing...' : `Pay €${totalAmount.toFixed(2)} Now`}
          {!loading && (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}