import React, { createContext, useContext, useState } from 'react';
import { QuizResult } from '../types/quiz';

type QuizSessionContextValue = {
  lastResult: QuizResult | null;
  setLastResult: (result: QuizResult | null) => void;
};

const QuizSessionContext = createContext<QuizSessionContextValue | undefined>(undefined);

export const QuizSessionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lastResult, setLastResult] = useState<QuizResult | null>(null);

  return (
    <QuizSessionContext.Provider value={{ lastResult, setLastResult }}>
      {children}
    </QuizSessionContext.Provider>
  );
};

export function useQuizSession(): QuizSessionContextValue {
  const ctx = useContext(QuizSessionContext);
  if (!ctx) {
    throw new Error('useQuizSession must be used within QuizSessionProvider');
  }
  return ctx;
}