export default function HeroSection() {
  return (
    <div className="relative w-full h-[80vh] min-h-[600px] bg-black overflow-hidden flex items-center justify-center">
      {/* Background Image Placeholder */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/60 z-10"></div> {/* Overlay to make text readable */}
        <img 
          src="https://tomato-tremendous-partridge-955.mypinata.cloud/ipfs/bafybeighgz2u5qzcprd3dfzygifw7hiq5xtwb24bzkqhsklbadzuhretzq" 
          alt="Interior do Restaurante O Pito da Guia" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
        {/* Monochrome Logo (Inverted for dark background) */}
        <div className="mb-8 flex flex-col items-center">
          <img 
            src="https://tomato-tremendous-partridge-955.mypinata.cloud/ipfs/bafkreibe7s5zuxtbw5kjqj7otryrhlbooqtneyszdbxm7wpyc3dmhymh6u" 
            alt="O Pito da Guia Logo" 
            className="w-16 h-16 object-contain invert mb-4" 
          />
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight uppercase">
            O Melhor Frango Assado da Covilhã
          </h1>
        </div>

        <p className="mt-4 text-xl md:text-2xl text-gray-300 font-light mb-10 max-w-2xl">
          O sabor autêntico do frango à Guia num ambiente elegante e acolhedor.
        </p>

        <a href="#reservation" className="inline-block px-10 py-4 border-2 border-white text-lg font-bold text-white hover:bg-white hover:text-black transition-all duration-300 uppercase tracking-widest">
          Reservar Mesa
        </a>
      </div>
    </div>
  );
}