import React, { useState, useEffect } from 'react';
import { Team } from '../types';
import { RefreshCw } from 'lucide-react';

interface ProductCardProps {
  team: Team;
  onAddToCart: (team: Team) => void;
  isImageToggled: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ team, onAddToCart, isImageToggled }) => {
  const [currentImage, setCurrentImage] = useState(team.image1);
  const originalPrice = team.price;
  const discountedPrice = originalPrice * 0.30; // 70% discount

  useEffect(() => {
    setCurrentImage(isImageToggled ? team.image2 : team.image1);
  }, [isImageToggled, team.image1, team.image2]);

  const toggleImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImage(currentImage === team.image1 ? team.image2 : team.image1);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200 flex flex-col">
      <div className="relative group">
        <img
          src={currentImage}
          alt={`${team.name} - Camisa`}
          className="w-full h-48 md:h-64 lg:h-72 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute top-2 left-2 bg-yellow-400 text-yellow-900 px-2 py-1 rounded-md text-xs md:text-sm font-bold z-10">
          70% OFF
        </div>
        <button
          onClick={toggleImage}
          aria-label="Trocar imagem"
          className="absolute top-2 right-2 bg-black bg-opacity-30 hover:bg-opacity-50 text-white p-1.5 md:p-2 rounded-full transition-all duration-200 opacity-0 group-hover:opacity-100 z-10"
        >
          <RefreshCw size={18} />
        </button>
        <div className="absolute bottom-2 w-full flex justify-center items-center gap-2">
            <div className={`w-2 h-2 rounded-full transition-colors ${currentImage === team.image1 ? 'bg-white bg-opacity-90' : 'bg-white bg-opacity-40'}`}></div>
            <div className={`w-2 h-2 rounded-full transition-colors ${currentImage === team.image2 ? 'bg-white bg-opacity-90' : 'bg-white bg-opacity-40'}`}></div>
        </div>
      </div>
      
      <div className="p-3 md:p-4 flex flex-col flex-grow">
        <p className="text-xs text-red-600 font-semibold mb-1">{team.leagues.name}</p>
        <h3 className="text-sm md:text-lg font-bold text-gray-800 mb-2 line-clamp-2 flex-grow">{team.name}</h3>
        <div className="flex items-baseline gap-2 mb-3 md:mb-4">
            <p className="text-lg md:text-2xl font-bold text-red-600">
                R$ {discountedPrice.toFixed(2).replace('.', ',')}
            </p>
            <p className="text-sm md:text-base text-gray-500 line-through">
                R$ {originalPrice.toFixed(2).replace('.', ',')}
            </p>
        </div>
        <button
          onClick={() => onAddToCart(team)}
          className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 md:py-3 px-2 md:px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-1 md:gap-2 text-xs md:text-sm"
        >
          <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.4 3M6 16v2a2 2 0 002 2h8a2 2 0 002-2v-2M6 16h12" />
          </svg>
          <span className="hidden sm:inline">Adicionar ao</span> Carrinho
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
