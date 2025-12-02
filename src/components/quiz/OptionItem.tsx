import React from 'react';
import { Option } from '../../types/quiz';

interface OptionItemProps {
  option: Option;
  isSelected: boolean;
  onClick: () => void;
}

const OptionItem: React.FC<OptionItemProps> = ({
  option,
  isSelected,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={`
        p-4 rounded-lg border-2 cursor-pointer transition-all duration-200
        ${isSelected 
          ? 'border-blue-600 bg-blue-50' 
          : 'border-gray-200 hover:border-blue-400 hover:bg-blue-50/50'
        }
      `}
    >
      <div className="flex items-center">
        <div className={`
          w-8 h-8 flex items-center justify-center rounded-full mr-4 font-medium
          ${isSelected 
            ? 'bg-blue-600 text-white' 
            : 'bg-gray-100 text-gray-700'
          }
        `}>
          {option.id}
        </div>
        <p className="flex-1">{option.text}</p>
      </div>
    </div>
  );
};

export default OptionItem;