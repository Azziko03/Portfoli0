import React, { useState } from 'react';
import ProjectCard from './ProjectCard';
import './Projects.css';

const Projects = () => {
  const [filter, setFilter] = useState('all');
  
  const projects = [
    {
      id: 1,
      title: 'Панель управления E-commerce',
      description: 'Комплексная панель для аналитики электронной коммерции с визуализацией данных в реальном времени.',
      tags: ['React', 'Redux', 'Chart.js'],
      image: 'https://via.placeholder.com/600x400/2563eb/ffffff?text=Project+1',
      demoUrl: '#',
      codeUrl: '#'
    },
    {
      id: 2,
      title: 'Приложение для управления задачами',
      description: 'Коллаборативное приложение для управления задачами с функцией перетаскивания.',
      tags: ['React', 'Bootstrap', 'Firebase'],
      image: 'https://via.placeholder.com/600x400/1e40af/ffffff?text=Project+2',
      demoUrl: '#',
      codeUrl: '#'
    },
    {
      id: 3,
      title: 'Приложение прогноза погоды',
      description: 'Адаптивное приложение погоды с прогнозами на основе местоположения и интерактивными картами.',
      tags: ['React', 'API', 'Geolocation'],
      image: 'https://via.placeholder.com/600x400/3b82f6/ffffff?text=Project+3',
      demoUrl: '#',
      codeUrl: '#'
    }
  ];

  const tags = ['все', 'React', 'Bootstrap', 'API', 'Firebase', 'Redux'];

  const filteredProjects = filter === 'все' 
    ? projects 
    : projects.filter(project => project.tags.includes(filter));

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <h2 className="section-title">Мои проекты</h2>
        
        <div className="projects-filter">
          {tags.map((tag, index) => (
            <button
              key={index}
              className={`filter-btn ${filter === tag ? 'active' : ''}`}
              onClick={() => setFilter(tag)}
            >
              {tag}
            </button>
          ))}
        </div>
        
        <div className="projects-grid">
          {filteredProjects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;