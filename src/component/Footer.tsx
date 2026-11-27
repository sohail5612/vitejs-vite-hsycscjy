import React from 'react';
import './Footer.css';
import FooterImage from '../assets/footer-qr.png';

const Footer: React.FC = () => {
  return (
    <footer className="main-footer">
      {/* Footer Main Content */}
      <div className="footer-container">
        {/* Brand Information */}
        <div className="footer-brand">
          <h3>Shaukat Khanum Symposium 2026</h3>

          <p>
            A premier academic oncology symposium in
            <br />
            Lahore, Pakistan.
          </p>
        </div>

        {/* QR Code Image */}
        <div className="footer-qr">
          <img src={FooterImage} alt="Shaukat Khanum Symposium QR Code" />
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>© 2026 Shaukat Khanum Symposium 2026</p>
      </div>
    </footer>
  );
};

export default Footer;
