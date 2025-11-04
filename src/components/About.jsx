import React from 'react';
import './About.css';

const About = () => {
  const skills = [
    { name: 'HTML/CSS', level: 90 },
    { name: 'JavaScript', level: 85 },
    { name: 'React', level: 80 },
    { name: 'Bootstrap', level: 75 },
    { name: 'Redux', level: 70 },
    { name: 'REST API', level: 65 },
  ];

  return (
    <section id="about" className="about section">
      <div className="container">
        <h2 className="section-title">Обо мне</h2>
        <div className="about-content">
          <div className="about-image">
            <img src="/src/assets/profile.jpg" alt="Азимбек Толубаев" />
          </div>
          <div className="about-text">
            <p>
              Я страстный frontend разработчик с более чем 3-летним опытом создания современных, 
              адаптивных веб-приложений. Я специализируюсь на React и Vue.js, уделяя особое внимание 
              производительности, доступности и пользовательскому опыту.
            </p>
            <p>
              Мой подход сочетает техническую экспертизу с творческим решением проблем для создания 
              интуитивных цифровых решений, которые соответствуют бизнес-целям и превосходят ожидания пользователей.
            </p>
            <p>
              Когда я не программирую, вы можете найти меня среди участников open-source проектов, 
              изучающих новые технологии или делящихся знаниями через технические блоги.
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