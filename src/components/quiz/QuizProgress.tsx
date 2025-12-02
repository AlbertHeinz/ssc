import React from 'react';
import Card from '../common/Card';

interface QuizProgressProps {
  currentIndex: number;
  totalQuestions: number;
}

const QuizProgress: React.FC<QuizProgressProps> = ({
  currentIndex,
  totalQuestions,
}) => {
  const progress = ((currentIndex + 1) / totalQuestions) * 100;

  return (
    <Card className="mb-6">
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-medium text-gray-700">
            Question {currentIndex + 1} of {totalQuestions}
          </h3>
          <span className="text-sm font-medium text-blue-600">
            {Math.round(progress)}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
    </Card>
  );
};

export default QuizProgress;