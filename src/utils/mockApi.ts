export const quizQuestions = [
  {
    id: 1,
    question: 'Столица Кыргызстана?',
    options: ['Ош', 'Бишкек', 'Талас'],
    correct: 1,
    description: 'Бишкек — столица Кыргызстана, крупнейший город страны.'
  },
  {
    id: 2,
    question: 'Какое озеро самое большое в Кыргызстане?',
    options: ['Ысык-Куль', 'Сары-Челек', 'Чатыр-Куль'],
    correct: 0,
    description: 'Озеро Ысык-Куль — второе по величине солёное озеро в мире.'
  },
  {
    id: 3,
    question: 'Какая гора самая высокая в Кыргызстане?',
    options: ['Пик Победы', 'Пик Ленин', 'Пик Каракол'],
    correct: 1,
    description: 'Пик Победы — самая высокая точка страны, 7439 м.'
  },
  {
    id: 4,
    question: 'Национальная валюта Кыргызстана?',
    options: ['Тенге', 'Сом', 'Рубль'],
    correct: 1,
    description: 'Сом — национальная валюта Кыргызстана.'
  },
  {
    id: 5,
    question: 'Какой традиционный напиток популярен в Кыргызстане?',
    options: ['Кымыз', 'Чай с лимоном', 'Кофе латте'],
    correct: 0,
    description: 'Кымыз — ферментированное кобылье молоко, традиционный напиток кыргызов.'
  },
];


export const products = [
  {
    id: 1,
    title: 'Стиральная машина Samsung',
    price: 34990,
    image: 'https://i.pinimg.com/1200x/de/c8/b6/dec8b6ad6156af4b8a27663d61e36a25.jpg',
    rating: 5,
  },
  {
    id: 2,
    title: 'Холодильник LG',
    price: 45990,
    image: 'https://i.pinimg.com/736x/e0/4d/81/e04d81be3ea9f359d5bbde492b509f93.jpg',
    rating: 4,
  },
  {
    id: 3,
    title: 'Микроволновая печь',
    price: 12990,
    image: 'https://i.pinimg.com/1200x/78/66/1b/78661bd3a1f4bee6cb8e01049d4c7571.jpg',
    rating: 4,
  },
  {
    id: 4,
    title: 'Пылесос Xiaomi',
    price: 18990,
    image: 'https://i.pinimg.com/1200x/0f/64/11/0f6411de857b6f39d9fd246f0bed3a54.jpg',
    rating: 5,
  },
  {
    id: 5,
    title: 'Электрический чайник',
    price: 3990,
    image: 'https://i.pinimg.com/1200x/0f/64/11/0f6411de857b6f39d9fd246f0bed3a54.jpg',
    rating: 4,
  },
  {
    id: 6,
    title: 'Смарт-телевизор 4K',
    price: 55990,
    image: 'https://i.pinimg.com/1200x/7f/89/8c/7f898c8c51454e69eee5ee3d826f7f40.jpg',
    rating: 5,
  },
];


export const students = [
  {
    id: 1,
    name: 'Амирхан',
    points: 320,
    level: 'Pro',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    id: 2,
    name: 'Айсулу',
    points: 285,
    level: 'Advanced',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    id: 3,
    name: 'Нурсултан',
    points: 270,
    level: 'Advanced',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    id: 4,
    name: 'Асель',
    points: 245,
    level: 'Intermediate',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    id: 5,
    name: 'Ерлан',
    points: 220,
    level: 'Intermediate',
    avatar: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    id: 6,
    name: 'Дана',
    points: 195,
    level: 'Junior',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    id: 7,
    name: 'Алихан',
    points: 180,
    level: 'Junior',
    avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    id: 8,
    name: 'Мадина',
    points: 165,
    level: 'Junior',
    avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
];

export const getQuizQuestions = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(quizQuestions);
    }, 500);
  });
};

export const getProducts = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products);
    }, 500);
  });
};

export const getStudents = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(students);
    }, 500);
  });
};

export const getStudentById = (id: number) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const student = students.find((s) => s.id === id);
      resolve(student);
    }, 500);
  });
};
