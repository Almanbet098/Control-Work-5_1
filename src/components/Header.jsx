import React from 'react'
import logo from '../images/logo.svg'
import search from '../images/search.svg'
import login from '../images/log-in.svg'


export default function Header() {
  return (
   
   <header className="header">

      <div className="header__container">
        <div className="header__logo">
          <img src={logo} alt="F&B Logo" />
        </div>


        <nav className="header__nav">
          <ul className="nav__list">
            <li className="nav__item"><a href="/catalog">Каталог</a></li>
            <li className="nav__item"><a href="/gallery">Галерея</a></li>
            <li className="nav__item"><a href="/about">О лаборатории</a></li>
            <li className="nav__item"><a href="/contacts">Контакты</a></li>
          </ul>
        </nav>

        <div className="header__actions">
          <button className="action-btn">
            <img src={search} alt="Поиск" />
          </button>
          <button className="action-btn">
            <img src={login} alt="Войти" />
          </button>
        </div>
      </div>
    </header>

  )
}
