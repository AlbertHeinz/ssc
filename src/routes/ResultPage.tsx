import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuizSession } from '../context/QuizSessionProvider';
import ResultSummary from '../components/quiz/ResultSummary';
import Button from '../components/common/Button';
import Card from '../components/common/Card';

const ResultPage: React.FC = () => {
  const { lastResult } = useQuizSession();
  const navigate = useNavigate();

  if (!lastResult) {
    return (
      <Card className="text-center">
        <h2 className="text-2xl text-gray-800 mb-4">No Result to Show</h2>
        <p className="text-gray-600 mb-6">
          Please take a test first to see your results.
        </p>
        <Button onClick={() => navigate('/')}>
          Take a Test
        </Button>
      </Card>
    );
  }

  return (
    <div>
      <ResultSummary result={lastResult} />
      
      <div className="mt-8 flex justify-center space-x-4">
        <Button 
          onClick={() => navigate('/')}
          variant="secondary"
        >
          Back to Home
        </Button>
        <Button 
          onClick={() => navigate(`/exam/${lastResult.examId}`)}
        >
          Retry This Test
        </Button>
      </div>
    </div>
  );
};

export default ResultPage;