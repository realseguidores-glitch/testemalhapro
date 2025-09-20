import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Team } from '../types';

interface SizeModalProps {
  isOpen: boolean;
  onClose: () => void;
  team: Team | null;
  onConfirm: (size: string) => void;
}

const SizeModal: React.FC<SizeModalProps> = ({ isOpen, onClose, team, onConfirm }) => {
  const [selectedSize, setSelectedSize] = useState<string>('');

  const sizes = ['P', 'M', 'G', 'GG', 'XG'];

  const handleConfirm = () => {
    if (selectedSize && team) {
      onConfirm(selectedSize);
      setSelectedSize('');
      onClose();
    }
  };

  if (!isOpen || !team) return null;

  const originalPrice = team.price;
  const discountedPrice = originalPrice * 0.30;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-md w-full p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <X size={24} />
        </button>
        
        <div className="text-center mb-6">
          <img
            src={team.image1}
            alt={team.name}
            className="w-32 h-32 mx-auto mb-4 rounded-lg object-cover"
          />
          <h3 className="text-xl font-bold text-gray-800">{team.name}</h3>
          <div className="flex items-baseline justify-center gap-2 mt-1">
            <p className="text-lg text-red-600 font-semibold">R$ {discountedPrice.toFixed(2).replace('.', ',')}</p>
            <p className="text-sm text-gray-500 line-through">R$ {originalPrice.toFixed(2).replace('.', ',')}</p>
          </div>
        </div>
        
        <div className="mb-6">
          <h4 className="text-lg font-semibold mb-3 text-center">Selecione o Tamanho:</h4>
          <div className="grid grid-cols-5 gap-2">
            {sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`py-3 px-4 rounded-lg border-2 font-semibold transition-colors ${
                  selectedSize === size
                    ? 'border-red-600 bg-red-50 text-red-600'
                    : 'border-gray-300 hover:border-red-300 text-gray-700'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
        
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 px-4 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={handleConfirm}
            disabled={!selectedSize}
            className="flex-1 py-3 px-4 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>
  );
};

export default SizeModal;
