import { ArrowRight } from 'lucide-react';
import Logo from './assets/logo.png';
function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
      <a href="#home" className="header-logo">
          <img src={Logo} alt="Shaukat Khanum Logo" />
        </a>

        <nav>
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Program</a>
          <a href="#">Committees</a>
          <a href="#">FAQ</a>
        </nav>

        <button className="contact-btn">
          Contact us <ArrowRight size={17} className="contact-arrow-right" />
        </button>
      </div>
    </header>
  );
}
export default Header;
