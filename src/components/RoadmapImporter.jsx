import { useState } from 'react';
import './RoadmapImporter.css';

function RoadmapImporter({ onImport, loading }) {
  const [importing, setImporting] = useState(false);

  const handleImportExample = async () => {
    try {
      setImporting(true);
      const exampleRoadmap = [
  {
    "title": "TypeScript",
    "description": "Типизированное надмножество JavaScript, добавляющее статическую типизацию",
    "category": "language",
    "difficulty": "intermediate",
    "resources": [
      "https://www.typescriptlang.org",
    ]
  },
  {
    "title": "Docker",
    "description": "Платформа для разработки, доставки и запуска приложений в контейнерах",
    "category": "devops",
    "difficulty": "intermediate",
    "resources": [
      "https://www.docker.com",
    ]
  },
  {
    "title": "SASS/SCSS",
    "description": "Препроцессор CSS, расширяющий возможности каскадных таблиц стилей",
    "category": "frontend",
    "difficulty": "beginner",
    "resources": [
      "https://sass-lang.com",
    ]
  }
]
  
      await onImport(exampleRoadmap);
      alert(`Успешно импортировано ${exampleRoadmap.length} технологий`);
      
    } catch (err) {
      alert(`Ошибка импорта: ${err.message}`);
    } finally {
      setImporting(false);
    }
  };

  return (
    <div className="roadmap-importer">
      <h3>📋 Импорт дорожной карты</h3>
      
      <div className="import-section">
        <p className="import-description">
          Добавьте готовый набор технологий для изучения
        </p>
        
        <div className="import-actions">
          <button 
            onClick={handleImportExample}
            disabled={loading || importing}
            className="import-button"
          >
            {importing ? 'Импорт...' : 'Импорт тестовой дорожной карты'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default RoadmapImporter;