import React from 'react';
import './Hero.css';
import photo from'../assets/photo.jpg'

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-image">
            <img src={photo} alt="Азимбек Толубаев" />
          </div>
          <h1 className="hero-title">Привет, я <span className="highlight">Азимбек Толубаев</span></h1>
          <h2 className="hero-subtitle">Frontend Разработчик</h2>
          <p className="hero-description">
            Я создаю адаптивные, доступные и производительные веб-приложения с использованием современных JavaScript фреймворков.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn">Мои работы</a>
            <a href="#contact" className="btn btn-outline">Связаться со мной</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;