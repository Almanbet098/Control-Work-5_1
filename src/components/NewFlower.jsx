import React from 'react';
import rec1 from '../images/Layer_3_2.png';
import rec2 from '../images/Layer_2_2.png';
import rec3 from '../images/Layer_4_1.png';
import rec4 from '../images/Layer_1_1_1.png';

const flowers = [
  { id: 1, title: 'Fig. 1 (plant)', img: rec1, desc: 'Имеется спорная точка зрения, гласящая примерно следующее: активно развивающиеся страны третьего мира своевременно верифицированы.' },
  { id: 2, title: 'Fig. 2 (flower)', img: rec2, desc: 'Прежде всего, синтетическое тестирование влечет за собой процесс внедрения и модернизации условий.' },
  { id: 3, title: 'Fig. 3 (leaf)', img: rec3, desc: 'Лишь непосредственные участники прогресса неоднозначны и будут в равной степени предоставлены сами себе для работы.' },
  { id: 4, title: 'Fig. 4 (wood)', img: rec4, desc: 'Базовый вектор развития не даёт нам иного выбора, кроме определения новых предложений.' },
];

export default function NewFlower() {
  return (
    <section className="catalog">
      <div className="catalog__grid">
        {flowers.map((item) => (
          <div key={item.id} className="card">
            <div className="card__img-container">
              <img src={item.img} alt={item.title} className="card__img" />
            </div>
            <div className="card__content">
              <h3 className="card__title">{item.title}</h3>
              <p className="card__text">{item.desc}</p>
              <button className="card__btn">Подробнее</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
