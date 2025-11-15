import React, { useState } from 'react';
import ProjectCard from './ProjectCard';
import './Projects.css';

const Projects = () => {
  const [filter, setFilter] = useState('all');
  
  const projects = [
    {
      id: 1,
      title: '3D Market',
      description: 'Интернет-магазин 3D товаров с современным дизайном и функциональностью.',
      tags: ['React', 'TypeScript', 'Vite'],
      image: 'https://via.placeholder.com/600x400/2563eb/ffffff?text=3D+Market',
      demoUrl: 'https://3-d-market-black.vercel.app',
      codeUrl: 'https://github.com/Azziko03/3D-Market-'
    },
    {
      id: 2,
      title: 'Katana',
      description: 'Современное веб-приложение с продвинутыми функциями и интуитивным интерфейсом.',
      tags: ['React', 'API', 'CSS Modules'],
      image: 'https://via.placeholder.com/600x400/1e40af/ffffff?text=Katana',
      demoUrl: '#',
      codeUrl: '#'
    },
    {
      id: 3,
      title: 'Some',
      description: 'Инновационный проект с уникальными возможностями и современным дизайном.',
      tags: ['React', 'JavaScript', 'CSS'],
      image: 'https://via.placeholder.com/600x400/3b82f6/ffffff?text=Some',
      demoUrl: '#',
      codeUrl: '#'
    }
  ];

  const tags = ['все', 'React', 'TypeScript', 'JavaScript', 'API', 'Vite', 'CSS', 'SCSS', 'Chart.js'];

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