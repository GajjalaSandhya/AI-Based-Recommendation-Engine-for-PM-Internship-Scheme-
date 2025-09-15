import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="app-footer">
      <p>&copy; {new Date().getFullYear()} AI-Powered PM Internship Finder. All rights reserved.</p>
    </footer>
  );
};

export default Footer;