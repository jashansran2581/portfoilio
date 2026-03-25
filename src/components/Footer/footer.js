import React from 'react';
import './footer.css';

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className='footer'>
      © {year} <span>&nbsp;Jashanpreet Singh Sran</span>. All rights reserved.
    </footer>
  );
}

export default Footer;
