import { Store, Heart } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Store size={20} />
          <span>SmartShop</span>
        </div>
        <p className="footer-text">
          Discover nearby shops, check live status & explore local products.
        </p>
        <p className="footer-copyright">
          Made with <Heart size={14} className="heart-icon" /> for local businesses © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
