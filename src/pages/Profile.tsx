import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getStudentById } from '../utils/mockApi';
import { ArrowLeft, Trophy, Star, Target, Zap, Award, Loader } from 'lucide-react';

interface Student {
  id: number;
  name: string;
  points: number;
  level: string;
  avatar: string;
}

const Profile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStudent();
  }, [id]);

  const loadStudent = async () => {
    setLoading(true);
    const data = await getStudentById(Number(id));
    setStudent(data as Student);
    setLoading(false);
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Pro':
        return 'from-yellow-400 to-amber-600';
      case 'Advanced':
        return 'from-blue-400 to-cyan-600';
      case 'Intermediate':
        return 'from-green-400 to-emerald-600';
      case 'Junior':
        return 'from-gray-400 to-gray-600';
      default:
        return 'from-gray-400 to-gray-600';
    }
  };

  const getAchievements = (points: number) => {
    const achievements = [];

    if (points >= 300) {
      achievements.push({ icon: Trophy, title: 'Мастер кода', description: '300+ баллов', color: 'from-yellow-400 to-amber-600' });
    }
    if (points >= 250) {
      achievements.push({ icon: Star, title: 'Звезда группы', description: '250+ баллов', color: 'from-blue-400 to-cyan-600' });
    }
    if (points >= 200) {
      achievements.push({ icon: Target, title: 'Целеустремлённый', description: '200+ баллов', color: 'from-green-400 to-emerald-600' });
    }
    if (points >= 150) {
      achievements.push({ icon: Zap, title: 'Быстрый старт', description: '150+ баллов', color: 'from-orange-400 to-red-600' });
    }

    achievements.push({ icon: Award, title: 'Новичок', description: 'Первые шаги', color: 'from-gray-400 to-gray-600' });

    return achievements;
  };

  const getProgress = (points: number) => {
    const levels = [
      { name: 'Junior', min: 0, max: 200 },
      { name: 'Intermediate', min: 200, max: 250 },
      { name: 'Advanced', min: 250, max: 300 },
      { name: 'Pro', min: 300, max: 400 },
    ];

    const currentLevel = levels.find(
      (level) => points >= level.min && points < level.max
    ) || levels[levels.length - 1];

    const progress = ((points - currentLevel.min) / (currentLevel.max - currentLevel.min)) * 100;
    const nextLevel = levels[levels.indexOf(currentLevel) + 1];

    return { progress: Math.min(progress, 100), nextLevel, pointsToNext: nextLevel ? nextLevel.min - points : 0 };
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <Loader className="animate-spin mx-auto mb-4 text-blue-500" size={48} />
            <p className="text-xl text-gray-600">Загрузка профиля...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="text-center">
          <p className="text-xl text-gray-600">Ученик не найден</p>
          <button
            onClick={() => navigate('/rating')}
            className="mt-4 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-600 text-white font-semibold rounded-xl"
          >
            Вернуться к рейтингу
          </button>
        </div>
      </div>
    );
  }

  const progressData = getProgress(student.points);
  const achievements = getAchievements(student.points);

  return (
    <div className="container mx-auto px-4 py-12">
      <button
        onClick={() => navigate('/rating')}
        className="flex items-center gap-2 mb-8 px-4 py-2 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
      >
        <ArrowLeft size={20} />
        <span className="font-semibold">Назад к рейтингу</span>
      </button>

      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
          <div className={`bg-gradient-to-r ${getLevelColor(student.level)} p-8`}>
            <div className="flex items-center gap-6">
              <img
                src={student.avatar}
                alt={student.name}
                className="w-32 h-32 rounded-full border-4 border-white shadow-xl object-cover"
              />
              <div className="flex-1">
                <h1 className="text-4xl font-bold text-white mb-2">{student.name}</h1>
                <div className="flex items-center gap-4">
                  <div className="px-4 py-2 bg-white bg-opacity-20 rounded-lg backdrop-blur-sm">
                    <p className="text-white text-sm">Уровень</p>
                    <p className="text-white text-xl font-bold">{student.level}</p>
                  </div>
                  <div className="px-4 py-2 bg-white bg-opacity-20 rounded-lg backdrop-blur-sm">
                    <p className="text-white text-sm">Баллов</p>
                    <p className="text-white text-xl font-bold">{student.points}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Прогресс до следующего уровня</h2>
            {progressData.nextLevel ? (
              <>
                <div className="bg-gray-200 rounded-full h-6 overflow-hidden mb-2">
                  <div
                    className={`h-full bg-gradient-to-r ${getLevelColor(student.level)} transition-all duration-500`}
                    style={{ width: `${progressData.progress}%` }}
                  ></div>
                </div>
                <p className="text-gray-600">
                  До уровня <span className="font-bold">{progressData.nextLevel.name}</span> осталось{' '}
                  <span className="font-bold text-blue-600">{progressData.pointsToNext} баллов</span>
                </p>
              </>
            ) : (
              <div className="bg-gradient-to-r from-yellow-400 to-amber-600 text-white p-4 rounded-xl text-center">
                <p className="font-bold text-lg">Достигнут максимальный уровень!</p>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <Trophy size={28} />
            Достижения
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <div
                  key={index}
                  className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:shadow-lg transition-all duration-200"
                >
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${achievement.color}`}>
                    <Icon className="text-white" size={28} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">{achievement.title}</h3>
                    <p className="text-gray-600 text-sm">{achievement.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
