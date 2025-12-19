import { Link } from 'react-router-dom';
import { Gamepad2, Brain, ShoppingCart, Trophy, Sparkles, Zap } from 'lucide-react';

const Home = () => {
  const projects = [
    {
      id: 1,
      title: 'Игра',
      description: 'Поймай кнопку и набери максимум очков за 30 секунд!',
      icon: Gamepad2,
      path: '/game',
      gradient: 'from-green-400 to-emerald-600',
      bgGradient: 'from-green-50 to-emerald-50',
    },
    {
      id: 2,
      title: 'Квиз',
      description: 'Проверь свои знания о JavaScript и React',
      icon: Brain,
      path: '/quiz',
      gradient: 'from-blue-400 to-cyan-600',
      bgGradient: 'from-blue-50 to-cyan-50',
    },
    {
      id: 3,
      title: 'Магазин',
      description: 'Добавляй курсы в корзину и смотри как работает localStorage',
      icon: ShoppingCart,
      path: '/shop',
      gradient: 'from-orange-400 to-red-600',
      bgGradient: 'from-orange-50 to-red-50',
    },
    {
      id: 4,
      title: 'Рейтинг',
      description: 'Посмотри топ учеников и их достижения',
      icon: Trophy,
      path: '/rating',
      gradient: 'from-yellow-400 to-amber-600',
      bgGradient: 'from-yellow-50 to-amber-50',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-16 animate-fade-in">
        <div className="flex justify-center items-center gap-3 mb-4">
          <h1 className="text-5xl md:text-6xl font-bold text-blue-500">
            Что можно делать с JavaScript 
          </h1>
          <Zap className="text-blue-500" size={40} />
        </div>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto mt-4">
HTML и CSS делают сайт простым и красивым, а JavaScript делает его живым и умным.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {projects.map((project) => {
          const Icon = project.icon;
          return (
            <Link
              key={project.id}
              to={project.path}
              className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.bgGradient} opacity-90`}></div>

              <div className="relative p-8">
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${project.gradient} shadow-lg mb-4 transform group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="text-white" size={40} />
                </div>

                <h2 className="text-3xl font-bold text-gray-800 mb-3">
                  {project.title}
                </h2>

                <p className="text-gray-600 text-lg mb-6">
                  {project.description}
                </p>

                <div className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r ${project.gradient} text-white font-semibold shadow-lg group-hover:shadow-xl transition-all duration-300`}>
                  Открыть
                  <Zap size={20} />
                </div>
              </div>

              <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
            </Link>
          );
        })}
      </div>

      <div className="mt-16 text-center">
        <div className="inline-block p-6 bg-blue-500 rounded-2xl shadow-lg">
          <p className="text-gray-700 text-lg">
            <span className="font-bold text-white ">
              Разработано студентами Codify 💙
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
