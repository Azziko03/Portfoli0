import React from 'react';
import './About.css';

const About = () => {
  const skills = [
    { name: 'HTML/CSS', level: 90 },
    { name: 'JavaScript', level: 85 },
    { name: 'React', level: 80 },
    { name: 'TypeScript', level: 75 },
    { name: 'REST API', level: 70 },
    { name: 'Git', level: 65 },
  ];

  return (
    <section id="about" className="about section">
      <div className="container">
        <h2 className="section-title">Обо мне</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              👋 Привет, я Азимбек Толубаев - Frontend Developer
            </p>
            <p>
              💻 Создаю современные, быстрые и удобные веб-приложения. Постоянно изучаю новые технологии и развиваю как hard, так и soft skills, чтобы расти как профессионал.
            </p>
            <p>
              🌱 Постоянное саморазвитие: изучение новых библиотек, фреймворков и подходов
            </p>
          </div>
          
          <div className="skills">
            <h3>Мои навыки</h3>
            {skills.map((skill, index) => (
              <div key={index} className="skill-item">
                <div className="skill-info">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-level">{skill.level}%</span>
                </div>
                <div className="skill-bar">
                  <div 
                    className="skill-progress" 
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;