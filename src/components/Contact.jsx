import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', message: '' });
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 5000);
    }, 1000);
  };

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <h2 className="section-title">Связаться со мной</h2>
        <div className="contact-content">
          <div className="contact-info">
            <h3>Контактная информация</h3>
            <p>Свяжитесь со мной, если вы ищете разработчика, у вас есть вопрос или вы просто хотите пообщаться.</p>
            
            <div className="contact-details">
              <div className="contact-item">
                <h4>Электронная почта</h4>
                <p>tolubaevazimbek@gmail.com</p>
              </div>
              <div className="contact-item">
                <h4>Местоположение</h4>
                <p>Бишкек, Кыргызстан</p>
              </div>
            </div>
            
            <div className="social-links">
              <a href="https://github.com/Azziko03" aria-label="GitHub">GitHub</a>
              <a href="https://t.me/Azziko" aria-label="Telegram">Telegram</a>
              <a href="https://instagram.com/Tolu6ev__" aria-label="Instagram">Instagram</a>
            </div>
          </div>
          
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Имя</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Электронная почта</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="message">Сообщение</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            
            <button type="submit" className="btn" disabled={isSubmitting}>
              {isSubmitting ? 'Отправка...' : 'Отправить сообщение'}
            </button>
            
            {submitSuccess && (
              <div className="success-message">
                Спасибо! Ваше сообщение успешно отправлено.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;