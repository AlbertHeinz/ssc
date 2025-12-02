import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Question, OptionId } from '../types/quiz';
import { fetchQuestionsForExam } from '../lib/quizApi';
import { calculateQuizResult } from '../utils/scoring';
import { useQuizSession } from '../context/QuizSessionProvider';
import QuestionCard from '../components/quiz/QuestionCard';
import QuizProgress from '../components/quiz/QuizProgress';
import Button from '../components/common/Button';
import Loader from '../components/common/Loader';
import Card from '../components/common/Card';

const QuizPage: React.FC = () => {
  const { examId } = useParams<{ examId: string }>();
  const navigate = useNavigate();
  const { setLastResult } = useQuizSession();

  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<Record<string, OptionId | null>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (examId) {
      loadQuestions(examId);
    }
  }, [examId]);

  const loadQuestions = async (id: string) => {
    try {
      setLoading(true);
      const data = await fetchQuestionsForExam(id);
      setQuestions(data);
      setError(null);
    } catch (err) {
      console.error('Error loading questions:', err);
      setError('Failed to load questions. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectOption = (optionId: OptionId) => {
    const currentQuestion = questions[currentIndex];
    setSelected(prev => ({
      ...prev,
      [currentQuestion.id]: optionId,
    }));
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handleSubmit = () => {
    if (!examId || questions.length === 0) return;

    const result = calculateQuizResult(examId, questions, selected);
    setLastResult(result);
    navigate('/result');
  };

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <Card className="text-center">
        <h2 className="text-xl text-red-600 mb-4">{error}</h2>
        <Button onClick={() => navigate('/')}>Back to Home</Button>
      </Card>
    );
  }

  if (questions.length === 0) {
    return (
      <Card className="text-center">
        <h2 className="text-xl text-gray-800 mb-4">No questions available for this exam</h2>
        <p className="text-gray-600 mb-6">Please try another exam.</p>
        <Button onClick={() => navigate('/')}>Back to Home</Button>
      </Card>
    );
  }

  const currentQuestion = questions[currentIndex];
  const selectedOptionId = selected[currentQuestion.id] || null;

  return (
    <div>
      <QuizProgress 
        currentIndex={currentIndex} 
        totalQuestions={questions.length} 
      />

      <QuestionCard
        question={currentQuestion}
        selectedOptionId={selectedOptionId}
        onSelectOption={handleSelectOption}
      />

      <div className="flex justify-between items-center mt-8">
        <div className="flex space-x-4">
          <Button 
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            variant="secondary"
          >
            Previous
          </Button>
          <Button 
            onClick={handleNext}
            disabled={currentIndex === questions.length - 1}
          >
            Next
          </Button>
        </div>

        <div className="flex items-center space-x-4">
          <Button 
            onClick={handleSubmit}
            variant="outline"
            className="bg-red-50 text-red-600 border-red-600 hover:bg-red-100"
          >
            Submit Test
          </Button>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="flex flex-wrap gap-2">
          {questions.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`
                w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium
                ${index === currentIndex 
                  ? 'bg-blue-600 text-white' 
                  : selected[questions[index].id] 
                    ? 'bg-green-100 text-green-700 border border-green-300' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }
              `}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuizPage;