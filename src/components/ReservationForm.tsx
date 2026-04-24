import React, { useState } from 'react';

export default function ReservationForm() {
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    guests: '2',
    name: '',
    phone: '',
    email: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
      const response = await fetch(`${API_URL}/api/reservations`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setIsSubmitted(true);
        // Reset form for next time
        setFormData({
          date: '',
          time: '',
          guests: '2',
          name: '',
          phone: '',
          email: '',
        });
      } else {
        setError(data.error || 'Ocorreu um erro ao enviar a sua reserva.');
      }
    } catch (err) {
      setError('Não foi possível contactar o servidor. Tente novamente mais tarde.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <section id="reservation" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row shadow-2xl rounded-3xl overflow-hidden border border-gray-100">
          
          {/* Left Side: Photo Placeholder */}
          <div className="lg:w-1/2 bg-gray-900 relative min-h-[400px] flex items-center justify-center">
            <img 
              src="https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=elegant+dining+room+table+setup+with+wine+glasses+and+plates+black+and+white&image_size=portrait_4_3" 
              alt="Sala de Jantar" 
              className="absolute inset-0 w-full h-full object-cover opacity-60"
            />
            <div className="relative z-10 flex flex-col items-center justify-center">
              <svg className="w-24 h-24 text-white/50 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="lg:w-1/2 bg-white p-10 md:p-16 flex flex-col justify-center">
            {isSubmitted ? (
              <div className="text-center py-12">
                <svg className="w-20 h-20 text-black mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="text-2xl font-extrabold text-black uppercase tracking-widest mb-4">Reserva Recebida!</h3>
                <p className="text-gray-600 text-lg">
                  Obrigado por escolher O Pito da Guia. Entraremos em contacto brevemente para confirmar a sua mesa.
                </p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="mt-8 px-8 py-3 border-2 border-black text-black font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors"
                >
                  Fazer Nova Reserva
                </button>
              </div>
            ) : (
              <>
                <div className="mb-10">
                  <h2 className="text-3xl font-extrabold text-black uppercase tracking-widest mb-2">Reservar Mesa</h2>
                  <p className="text-gray-500">Junte-se a nós para uma experiência gastronómica inesquecível.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="date" className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Data da Reserva</label>
                      <input
                        type="date"
                        id="date"
                        name="date"
                        required
                        min={new Date().toISOString().split('T')[0]}
                        value={formData.date}
                        onChange={handleChange}
                        className="w-full border-b-2 border-gray-300 bg-transparent py-2 text-black focus:outline-none focus:border-black transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="time" className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Hora</label>
                      <input
                        type="time"
                        id="time"
                        name="time"
                        required
                        value={formData.time}
                        onChange={handleChange}
                        className="w-full border-b-2 border-gray-300 bg-transparent py-2 text-black focus:outline-none focus:border-black transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="guests" className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Número de Pessoas</label>
                    <select
                      id="guests"
                      name="guests"
                      required
                      value={formData.guests}
                      onChange={handleChange}
                      className="w-full border-b-2 border-gray-300 bg-transparent py-2 text-black focus:outline-none focus:border-black transition-colors"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, '10+'].map(num => (
                        <option key={num} value={num}>{num} {num === 1 ? 'Pessoa' : 'Pessoas'}</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Nome Completo</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        placeholder="O seu nome"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full border-b-2 border-gray-300 bg-transparent py-2 text-black focus:outline-none focus:border-black transition-colors placeholder-gray-300"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Telemóvel</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        placeholder="O seu contacto"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full border-b-2 border-gray-300 bg-transparent py-2 text-black focus:outline-none focus:border-black transition-colors placeholder-gray-300"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      placeholder="o-seu@email.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full border-b-2 border-gray-300 bg-transparent py-2 text-black focus:outline-none focus:border-black transition-colors placeholder-gray-300"
                    />
                  </div>

                  {error && (
                    <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-4">
                      <p className="text-sm text-red-700">{error}</p>
                    </div>
                  )}

                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full bg-black text-white font-bold uppercase tracking-widest py-4 rounded-xl hover:bg-gray-800 transition-colors shadow-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                      {isLoading ? 'A processar...' : 'Confirmar Reserva'}
                    </button>
                    <p className="text-xs text-gray-400 mt-4 text-center">
                      A sua reserva está sujeita a confirmação por parte do restaurante.
                    </p>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}