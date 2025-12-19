import { useState, useEffect } from 'react';
import { getQuizQuestions } from '../utils/mockApi';
import { CheckCircle, XCircle, RefreshCw, Loader } from 'lucide-react';

interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
}

const Quiz = () => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadQuestions();
  }, []);

  const loadQuestions = async () => {
    setLoading(true);
    const data = await getQuizQuestions();
    setQuestions(data as Question[]);
    setLoading(false);
  };

  const handleAnswer = (answerIndex: number) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(answerIndex);
    const correct = answerIndex === questions[currentQuestion].correct;
    setIsCorrect(correct);

    if (correct) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentQuestion + 1 < questions.length) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setIsCorrect(null);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setSelectedAnswer(null);
    setIsCorrect(null);
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <Loader className="animate-spin mx-auto mb-4 text-blue-500" size={48} />
            <p className="text-xl text-gray-600">Загрузка вопросов...</p>
          </div>
        </div>
      </div>
    );
  }

  if (showResult) {
    const percentage = (score / questions.length) * 100;
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-12 text-center">
          <div className="mb-8">
            <div className={`inline-flex p-6 rounded-full ${percentage >= 80 ? 'bg-gradient-to-br from-green-400 to-emerald-600' : percentage >= 60 ? 'bg-gradient-to-br from-blue-400 to-cyan-600' : 'bg-gradient-to-br from-orange-400 to-red-600'} shadow-lg mb-6`}>
              {percentage >= 80 ? (
                <CheckCircle className="text-white" size={60} />
              ) : (
                <XCircle className="text-white" size={60} />
              )}
            </div>
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Квиз завершён!
            </h2>
            <p className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-600 mb-4">
              {score} / {questions.length}
            </p>
            <p className="text-xl text-gray-600">
              {percentage >= 80 ? 'Отлично! Ты настоящий эксперт! 🌟' : percentage >= 60 ? 'Хороший результат! Продолжай учиться! 👍' : 'Не останавливайся на достигнутом! 💪'}
            </p>
          </div>
          <button
            onClick={restartQuiz}
            className="flex items-center gap-2 mx-auto px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-600 text-white text-xl font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            <RefreshCw size={24} />
            Начать заново
          </button>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-8">
        <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-600 mb-4">
          Квиз на тему Кыргызстан
        </h1>
        <p className="text-xl text-gray-600">
          Вопрос {currentQuestion + 1} из {questions.length}
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <div className="bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-500 to-cyan-600 h-full transition-all duration-500"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            {question.question}
          </h2>

          <div className="space-y-4">
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrectAnswer = index === question.correct;
              const showFeedback = selectedAnswer !== null;

              let buttonClasses = 'w-full p-6 text-left text-lg font-semibold rounded-xl border-2 transition-all duration-300 ';

              if (!showFeedback) {
                buttonClasses += 'border-gray-200 hover:border-blue-500 hover:bg-blue-50 text-gray-700 hover:shadow-lg transform hover:-translate-y-1';
              } else if (isSelected && isCorrect) {
                buttonClasses += 'border-green-500 bg-green-50 text-green-700';
              } else if (isSelected && !isCorrect) {
                buttonClasses += 'border-red-500 bg-red-50 text-red-700';
              } else if (isCorrectAnswer) {
                buttonClasses += 'border-green-500 bg-green-50 text-green-700';
              } else {
                buttonClasses += 'border-gray-200 text-gray-400';
              }

              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  disabled={selectedAnswer !== null}
                  className={buttonClasses}
                >
                  <div className="flex items-center justify-between">
                    <span>{option}</span>
                    {showFeedback && isSelected && (
                      isCorrect ? (
                        <CheckCircle className="text-green-600" size={28} />
                      ) : (
                        <XCircle className="text-red-600" size={28} />
                      )
                    )}
                    {showFeedback && !isSelected && isCorrectAnswer && (
                      <CheckCircle className="text-green-600" size={28} />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <p className="text-gray-600">
              Правильных ответов: <span className="font-bold text-blue-600">{score}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
