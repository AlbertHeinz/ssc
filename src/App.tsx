import { Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import PageContainer from './components/layout/PageContainer'
import HomePage from './routes/HomePage'
import QuizPage from './routes/QuizPage'
import ResultPage from './routes/ResultPage'
import NotFoundPage from './routes/NotFoundPage'

function App() {
  return (
    <>
      <Navbar />
      <PageContainer>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/exam/:examId" element={<QuizPage />} />
          <Route path="/result" element={<ResultPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </PageContainer>
    </>
  )
}

export default App