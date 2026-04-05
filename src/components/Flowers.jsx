import React from 'react';
import group from '../images/Group_213.png'; 

export default function Flowers() {
  return (
    <section className="artifacts">
      <div className="container"> 
        <h2 className="artifacts__main-title">Новые артефакты</h2>
        
        <div className="artifacts__wrapper">
          <div className="artifacts__image-side">
            <img src={group} alt="Artifacts" className="artifacts__img" />
          </div>

          <div className="artifacts__info-side">
            <h3 className="artifacts__title">Kurische Nehrung 24</h3>
            <p className="artifacts__description">
              Вот вам яркий пример современных тенденций - начало повседневной 
              работы по формированию позиции выявляет срочную потребность 
              методов управления процессами.
            </p>
            <p className="artifacts__description">
              Есть над чем задуматься: представители современных социальных 
              резервов своевременно верифицированы.
            </p>
            <a href="#" className="artifacts__more">
              Читать далее <span className="artifacts__arrow">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}