import React from 'react';
import './About.css';

const About = () => {
  const skills = [
    { name: 'HTML/CSS', level: 90 },
    { name: 'JavaScript', level: 85 },
    { name: 'React', level: 80 },
    { name: 'Vue.js', level: 70 },
    { name: 'Node.js', level: 60 },
    { name: 'UI/UX Design', level: 75 },
  ];

  return (
    <section id="about" className="about section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm a passionate frontend developer with 3+ years of experience creating modern, 
              responsive web applications. I specialize in React and Vue.js, with a strong focus 
              on performance, accessibility, and user experience.
            </p>
            <p>
              My approach combines technical expertise with creative problem-solving to deliver 
              intuitive digital experiences that meet business objectives and exceed user expectations.
            </p>
            <p>
              When I'm not coding, you can find me contributing to open-source projects, 
              exploring new technologies, or sharing knowledge through tech blogs.
            </p>
          </div>
          
          <div className="skills">
            <h3>My Skills</h3>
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