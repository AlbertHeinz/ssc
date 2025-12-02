import React from 'react';
import { Option, OptionId } from '../../types/quiz';
import OptionItem from './OptionItem';

interface OptionsListProps {
  options: Option[];
  selectedOptionId: OptionId | null;
  onSelect: (optionId: OptionId) => void;
}

const OptionsList: React.FC<OptionsListProps> = ({
  options,
  selectedOptionId,
  onSelect,
}) => {
  return (
    <div className="space-y-3">
      {options.map((option) => (
        <OptionItem
          key={option.id}
          option={option}
          isSelected={selectedOptionId === option.id}
          onClick={() => onSelect(option.id)}
        />
      ))}
    </div>
  );
};

export default OptionsList;