import React from 'react';
import { Question, OptionId } from '../../types/quiz';
import OptionsList from './OptionsList';
import Card from '../common/Card';

interface QuestionCardProps {
  question: Question;
  selectedOptionId: OptionId | null;
  onSelectOption: (optionId: OptionId) => void;
}

const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedOptionId,
  onSelectOption,
}) => {
  return (
    <Card className="mb-6">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium px-3 py-1 bg-blue-100 text-blue-800 rounded-full">
            {question.topic}
          </span>
          <span className="text-sm text-gray-600">
            Difficulty: {question.difficulty}
          </span>
        </div>
        
        <p className="text-lg mb-6 leading-relaxed">{question.text}</p>
      </div>
      
      <OptionsList
        options={question.options}
        selectedOptionId={selectedOptionId}
        onSelect={onSelectOption}
      />
      
      {question.source && (
        <div className="mt-6 pt-4 border-t border-gray-200">
          <p className="text-sm text-gray-600">
            Source: {question.source}
          </p>
        </div>
      )}
    </Card>
  );
};

export default QuestionCard;