import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getStudents } from '../utils/mockApi';
import { Trophy, Medal, Award, Loader, ChevronRight } from 'lucide-react';

interface Student {
  id: number;
  name: string;
  points: number;
  level: string;
  avatar: string;
}

const Rating = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    setLoading(true);
    const data = await getStudents();
    const sortedData = (data as Student[]).sort((a, b) => b.points - a.points);
    setStudents(sortedData);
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

  const getTopIcon = (position: number) => {
    switch (position) {
      case 1:
        return <Trophy className="text-yellow-400" size={32} />;
      case 2:
        return <Medal className="text-gray-400" size={32} />;
      case 3:
        return <Award className="text-orange-400" size={32} />;
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <Loader className="animate-spin mx-auto mb-4 text-yellow-500" size={48} />
            <p className="text-xl text-gray-600">Загрузка рейтинга...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-amber-600 mb-4">
          Рейтинг учеников
        </h1>
        <p className="text-xl text-gray-600">
          Топ студентов нашей школы программирования
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {students.slice(0, 3).map((student, index) => (
            <div
              key={student.id}
              onClick={() => navigate(`/profile/${student.id}`)}
              className={`relative cursor-pointer ${
                index === 0 ? 'md:order-2 md:-mt-4' : index === 1 ? 'md:order-1' : 'md:order-3'
              }`}
            >
              <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 p-6 transform hover:-translate-y-2">
                <div className="flex flex-col items-center">
                  <div className="relative mb-4">
                    <img
                      src={student.avatar}
                      alt={student.name}
                      className={`w-24 h-24 rounded-full object-cover border-4 ${
                        index === 0
                          ? 'border-yellow-400'
                          : index === 1
                          ? 'border-gray-400'
                          : 'border-orange-400'
                      }`}
                    />
                    <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-1 shadow-lg">
                      {getTopIcon(index + 1)}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-gray-800 mb-2">{student.name}</h3>

                  <div className={`px-4 py-1 rounded-full bg-gradient-to-r ${getLevelColor(student.level)} text-white text-sm font-semibold mb-3`}>
                    {student.level}
                  </div>

                  <div className="text-center">
                    <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-amber-600">
                      {student.points}
                    </p>
                    <p className="text-gray-600 text-sm">баллов</p>
                  </div>

                  {index === 0 && (
                    <div className="mt-4 w-full">
                      <div className="bg-gradient-to-r from-yellow-400 to-amber-600 text-white text-center py-2 rounded-lg font-semibold">
                        Лидер
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-yellow-400 to-amber-600 p-4">
            <h2 className="text-2xl font-bold text-white text-center">Полный рейтинг</h2>
          </div>

          <div className="divide-y divide-gray-200">
            {students.map((student, index) => (
              <div
                key={student.id}
                onClick={() => navigate(`/profile/${student.id}`)}
                className={`p-4 hover:bg-gray-50 transition-colors cursor-pointer ${
                  index < 3 ? 'bg-yellow-50' : ''
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-amber-600 text-white font-bold text-xl">
                    {index + 1}
                  </div>

                  <img
                    src={student.avatar}
                    alt={student.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-gray-200"
                  />

                  <div className="flex-1">
                    <h3 className="font-bold text-gray-800 text-lg">{student.name}</h3>
                    <div className={`inline-flex px-3 py-1 rounded-full bg-gradient-to-r ${getLevelColor(student.level)} text-white text-xs font-semibold`}>
                      {student.level}
                    </div>
                  </div>

                  <div className="text-right mr-4">
                    <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-amber-600">
                      {student.points}
                    </p>
                    <p className="text-gray-600 text-sm">баллов</p>
                  </div>

                  <ChevronRight className="text-gray-400" size={24} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rating;
