import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Exam } from '../types/quiz';
import { fetchExams } from '../lib/quizApi';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Loader from '../components/common/Loader';

const HomePage: React.FC = () => {
  const [exams, setExams] = useState<Exam[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadExams();
  }, []);

  const loadExams = async () => {
    try {
      setLoading(true);
      const data = await fetchExams();
      setExams(data);
      setError(null);
    } catch (err) {
      console.error('Error loading exams:', err);
      setError('Failed to load exams. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <Card className="text-center">
        <h2 className="text-xl text-red-600 mb-4">{error}</h2>
        <Button onClick={loadExams}>Try Again</Button>
      </Card>
    );
  }

  return (
    <div>
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">SSC Exam Practice</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Practice with real SSC exam questions. Improve your speed and accuracy with our 
          comprehensive question bank covering all SSC exams.
        </p>
      </div>

      {exams.length === 0 ? (
        <Card className="text-center">
          <p className="text-gray-600">No exams available at the moment.</p>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {exams.map((exam) => (
            <Card key={exam.examId} className="flex flex-col">
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{exam.name}</h3>
                <p className="text-gray-600 mb-4">{exam.description}</p>
                
                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-sm">
                    <span className="font-medium text-gray-700 mr-2">Subject:</span>
                    <span className="text-gray-600">{exam.subject}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <span className="font-medium text-gray-700 mr-2">Questions:</span>
                    <span className="text-gray-600">{exam.totalQuestions}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <span className="font-medium text-gray-700 mr-2">Duration:</span>
                    <span className="text-gray-600">{exam.durationMinutes} minutes</span>
                  </div>
                </div>
              </div>
              
              <Button 
                onClick={() => navigate(`/exam/${exam.examId}`)}
                className="w-full"
              >
                Start Test
              </Button>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default HomePage;