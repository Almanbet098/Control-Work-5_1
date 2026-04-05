import React from 'react';
import banner_img from '../images/1_1.png';
// import './App.css'; // Если стили в глобальном файле, импорт тут не нужен

export default function Banner() {
  return (
    <section className="banner">
      <img src={banner_img} alt="Background" className="banner__image" />
      <div className="banner__overlay">
        {/* Контейнер для центрирования контента */}
        <div className="container"> 
          <div className="banner__content">
            <h1 className="banner__title">Крупнейшая коллекция природных артефактов</h1>
            <p className="banner__text">
              Являясь всего лишь частью общей картины, интерактивные прототипы, 
              которые представляют собой яркий пример европейского типа политической 
              и социальной культуры.
            </p>
            <a href="#" className="banner__link">Исследовать —</a>
          </div>
        </div>
      </div>
    </section>
  );
}