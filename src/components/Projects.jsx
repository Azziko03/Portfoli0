import React, { useState } from 'react';
import ProjectCard from './ProjectCard';
import './Projects.css';

const Projects = () => {
  const [filter, setFilter] = useState('all');
  
  const projects = [
    {
      id: 1,
      title: 'E-commerce Dashboard',
      description: 'A comprehensive dashboard for e-commerce analytics with real-time data visualization.',
      tags: ['React', 'Redux', 'Chart.js'],
      image: 'https://via.placeholder.com/600x400/2563eb/ffffff?text=Project+1',
      demoUrl: '#',
      codeUrl: '#'
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A collaborative task management application with drag-and-drop functionality.',
      tags: ['Vue.js', 'Vuex', 'Firebase'],
      image: 'https://via.placeholder.com/600x400/1e40af/ffffff?text=Project+2',
      demoUrl: '#',
      codeUrl: '#'
    },
    {
      id: 3,
      title: 'Weather Forecast App',
      description: 'A responsive weather application with location-based forecasts and interactive maps.',
      tags: ['React', 'API', 'Geolocation'],
      image: 'https://via.placeholder.com/600x400/3b82f6/ffffff?text=Project+3',
      demoUrl: '#',
      codeUrl: '#'
    }
  ];

  const tags = ['all', 'React', 'Vue.js', 'API', 'Firebase'];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.tags.includes(filter));

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <h2 className="section-title">My Projects</h2>
        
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