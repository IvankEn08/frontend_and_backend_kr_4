import useLocalStorage from './useLocalStorage';

const initialTechnologies = [
  // {
  // "id": 1,
  //  "title": "HTML & CSS",
  //  "description": "Фундаментальные технологии для создания структуры и стилей веб-страниц",
  //  "category": "frontend",
  //  "difficulty": "beginner",
  //  "resources": [
  //    "https://htmlbook.ru"
  //  ],
  //  "status": "not-started",
  //  "notes": ""
  //},
  //{
  //  "id": 2,
  //  "title": "JavaScript",
  //  "description": "Язык программирования для создания интерактивных веб-страниц",
  //  "category": "frontend",
  //  "difficulty": "beginner",
  //  "resources": [
  //    "https://learn.javascript.ru",
  //  ],
  //  "status": "not-started",
  //  "notes": ""
  //},
  //{
  //  "id": 3,
  //  "title": "React",
  //  "description": "Библиотека JavaScript для создания пользовательских интерфейсов с компонентным подходом",
  //  "category": "frontend",
  //  "difficulty": "intermediate",
  //  "resources": [
  //    "https://react.dev",
  //  ],
  //  "status": "not-started",
  //  "notes": ""
  //},
  //{
  //  "id": 4,
  //  "title": "Git",
  //  "description": "Система контроля версий для отслеживания изменений в коде и совместной работы",
  //  "category": "tools",
  //  "difficulty": "beginner",
  //  "resources": [
  //    "https://learngitbranching.js.org",
  //  ],
  //  "status": "not-started",
  //  "notes": ""
  //}
];

function useTechnologies() {
  const [technologies, setTechnologies] = useLocalStorage('technologies', initialTechnologies);

  const updateStatus = (techId, newStatus) => {
    setTechnologies(prev =>
      prev.map(tech =>
        tech.id === techId ? { ...tech, status: newStatus } : tech
      )
    );
  };

  const updateNotes = (techId, newNotes) => {
    setTechnologies(prev =>
      prev.map(tech =>
        tech.id === techId ? { ...tech, notes: newNotes } : tech
      )
    );
  };

  const calculateProgress = () => {
    if (technologies.length === 0) return 0;
    const completed = technologies.filter(tech => tech.status === 'completed').length;
    return Math.round((completed / technologies.length) * 100);
  };

  const markAllAsCompleted = () => {
    setTechnologies(prev =>
      prev.map(tech => ({ ...tech, status: 'completed' }))
    );
  };

  const resetAllStatuses = () => {
    setTechnologies(prev =>
      prev.map(tech => ({ ...tech, status: 'not-started' }))
    );
  };

  // Новая функция для получения статистики
  const getStats = () => {
    const completed = technologies.filter(tech => tech.status === 'completed').length;
    const inProgress = technologies.filter(tech => tech.status === 'in-progress').length;
    const notStarted = technologies.filter(tech => tech.status === 'not-started').length;
    
    // Находим самую популярную категорию
    const categories = technologies.map(tech => tech.category);
    const categoryCount = categories.reduce((acc, category) => {
      acc[category] = (acc[category] || 0) + 1;
      return acc;
    }, {});
    
    const favoriteCategory = Object.keys(categoryCount).reduce((a, b) => 
      categoryCount[a] > categoryCount[b] ? a : 'Нет данных'
    , 'Нет данных');

    return {
      total: technologies.length,
      completed,
      inProgress,
      notStarted,
      favoriteCategory,
      completionRate: calculateProgress()
    };
  };

  return {
    technologies,
    setTechnologies,
    updateStatus,
    updateNotes,
    markAllAsCompleted,
    resetAllStatuses,
    progress: calculateProgress(),
    stats: getStats() // Добавляем статистику
  };
}

export default useTechnologies;