import React from 'react';
import { QuizResult } from '../../types/quiz';
import Card from '../common/Card';

interface ResultSummaryProps {
  result: QuizResult;
}

const ResultSummary: React.FC<ResultSummaryProps> = ({ result }) => {
  const getPerformanceLabel = (percentage: number): string => {
    if (percentage >= 80) return 'Excellent! 🎉';
    if (percentage >= 60) return 'Good! 👍';
    if (percentage >= 40) return 'Fair 🤔';
    return 'Needs Practice 📚';
  };

  return (
    <div className="space-y-6">
      <Card className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Test Results</h2>
        
        <div className="mb-8">
          <div className="inline-block px-6 py-3 bg-blue-100 rounded-full">
            <span className="text-5xl font-bold text-blue-700">{result.percentage.toFixed(1)}%</span>
          </div>
          <p className="text-xl font-medium text-gray-700 mt-4">
            {getPerformanceLabel(result.percentage)}
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="p-4 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-700">{result.correctCount}</div>
            <div className="text-sm text-green-600">Correct</div>
          </div>
          <div className="p-4 bg-red-50 rounded-lg">
            <div className="text-2xl font-bold text-red-700">{result.incorrectCount}</div>
            <div className="text-sm text-red-600">Incorrect</div>
          </div>
          <div className="p-4 bg-yellow-50 rounded-lg">
            <div className="text-2xl font-bold text-yellow-700">{result.skippedCount}</div>
            <div className="text-sm text-yellow-600">Skipped</div>
          </div>
          <div className="p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-700">{result.totalQuestions}</div>
            <div className="text-sm text-blue-600">Total</div>
          </div>
        </div>
      </Card>
      
      <Card>
        <h3 className="text-xl font-bold text-gray-800 mb-6">Topic-wise Performance</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Topic</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Attempted</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Correct</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Accuracy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {Object.entries(result.topicBreakdown).map(([topic, stats]) => {
                const accuracy = stats.attempted > 0 
                  ? (stats.correct / stats.attempted) * 100 
                  : 0;
                
                return (
                  <tr key={topic}>
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">{topic}</td>
                    <td className="px-4 py-3 text-sm text-gray-700">{stats.attempted}</td>
                    <td className="px-4 py-3 text-sm text-gray-700">{stats.correct}</td>
                    <td className="px-4 py-3 text-sm">
                      <span className={`font-medium ${
                        accuracy >= 80 ? 'text-green-600' :
                        accuracy >= 60 ? 'text-blue-600' :
                        'text-red-600'
                      }`}>
                        {accuracy.toFixed(1)}%
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default ResultSummary;