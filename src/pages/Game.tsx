import { useState, useEffect } from 'react';
import { Zap, RefreshCw, Trophy } from 'lucide-react';

const Game = () => {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isPlaying, setIsPlaying] = useState(false);
  const [buttonPosition, setButtonPosition] = useState({ x: 50, y: 50 });
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    if (isPlaying && timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && isPlaying) {
      setIsPlaying(false);
      setShowResult(true);
    }
  }, [timeLeft, isPlaying]);

  const moveButton = () => {
    const maxX = 85;
    const maxY = 80;
    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;
    setButtonPosition({ x: newX, y: newY });
  };

  const handleClick = () => {
    if (!isPlaying) return;
    setScore(score + 1);
    moveButton();
  };

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setIsPlaying(true);
    setShowResult(false);
    moveButton();
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-8">
        <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-600 mb-4">
          Поймай кнопку!
        </h1>
        <p className="text-xl text-gray-600">
          Кликай по кнопке, пока не закончится время
        </p>
      </div>

      {!isPlaying && !showResult && (
        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-12 text-center">
          <div className="mb-8">
            <div className="inline-flex p-6 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 shadow-lg mb-6">
              <Zap className="text-white" size={60} />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Готов проверить свою реакцию?
            </h2>
            <p className="text-lg text-gray-600">
              У тебя будет 30 секунд, чтобы поймать как можно больше кнопок!
            </p>
          </div>
          <button
            onClick={startGame}
            className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-xl font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            Начать игру
          </button>
        </div>
      )}

      {isPlaying && (
        <div>
          <div className="flex justify-center gap-8 mb-8">
            <div className="bg-white rounded-xl shadow-lg px-8 py-4">
              <p className="text-gray-600 mb-1">Очки</p>
              <p className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-600">
                {score}
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-lg px-8 py-4">
              <p className="text-gray-600 mb-1">Время</p>
              <p className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">
                {timeLeft}с
              </p>
            </div>
          </div>

          <div className="relative bg-white rounded-2xl shadow-xl p-4 h-96 md:h-[500px]">
            <button
              onClick={handleClick}
              style={{
                position: 'absolute',
                left: `${buttonPosition.x}%`,
                top: `${buttonPosition.y}%`,
                transform: 'translate(-50%, -50%)',
              }}
              className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-200 animate-pulse"
            >
              Поймай меня! 🎯
            </button>
          </div>
        </div>
      )}

      {showResult && (
        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-12 text-center">
          <div className="mb-8">
            <div className="inline-flex p-6 rounded-full bg-gradient-to-br from-yellow-400 to-amber-600 shadow-lg mb-6">
              <Trophy className="text-white" size={60} />
            </div>
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Игра окончена!
            </h2>
            <p className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-600 mb-4">
              {score}
            </p>
            <p className="text-xl text-gray-600">
              {score >= 20 ? 'Невероятная реакция! 🔥' : score >= 10 ? 'Отличный результат! 🎉' : 'Попробуй еще раз! 💪'}
            </p>
          </div>
          <button
            onClick={startGame}
            className="flex items-center gap-2 mx-auto px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-xl font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            <RefreshCw size={24} />
            Начать заново
          </button>
        </div>
      )}
    </div>
  );
};

export default Game;
