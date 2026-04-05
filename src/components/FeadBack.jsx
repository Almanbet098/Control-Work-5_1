import React from 'react';
import img from "../images/1_1.png";

export default function FeadBack() {
  return (
    <section className="feedback">
      <img src={img} alt="background" className="feedback__bg" />
      <div className="feedback__overlay"></div>

      {/* Обертка container выравнивает контент по общей сетке сайта */}
      <div className="container">
        <div className="feedback__content">
          <h2 className="feedback__title">Помочь проекту</h2>
          <p className="feedback__text">
            Равным образом, экономическая повестка сегодняшнего дня не даёт нам иного выбора, 
            кроме определения прогресса профессионального сообщества. Как принято считать, 
            элементы политического процесса рассмотрены исключительно в разрезе маркетинговых 
            и финансовых предпосылок.
          </p>

          <form className="feedback__form" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="text" 
              placeholder="Имя" 
              className="feedback__input" 
            />
            <input 
              type="email" 
              placeholder="Email" 
              className="feedback__input" 
            />
            <button type="submit" className="feedback__btn">
              Отправить
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
