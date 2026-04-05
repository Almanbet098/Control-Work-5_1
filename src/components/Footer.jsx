import React from 'react';
import youtube from '../images/Frame-3.png';
import facebook from '../images/Frame.png';
import insta from '../images/Frame-2.png';
import twitter from '../images/Frame-1.png'; 

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__wrapper">
          <div className="footer__socials">
            <a href="#" className="social-link"><img src={youtube} alt="YouTube" /></a>
            <a href="#" className="social-link"><img src={facebook} alt="Facebook" /></a>
            <a href="#" className="social-link"><img src={insta} alt="Instagram" /></a>
            <a href="#" className="social-link"><img src={twitter} alt="Twitter" /></a>
          </div>
        </div>
        <p className="footer__copyright">F&B ® 2020</p>
      </div>
    </footer>
  );
}
