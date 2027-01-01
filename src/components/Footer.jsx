import React from 'react';
import { Link } from 'react-router-dom';
import { LocationIcon, PhoneIcon, MailIcon, PdfDocIcon, ClockIcon } from './ToolIcons';

export default function Footer() {
  const productCategories = [
    { to: '/products/turning', label: 'Turning Tools & Boring Bars' },
    { to: '/products/grooving', label: 'Grooving & Parting Tools' },
    { to: '/products/hole-making', label: 'Hole Making & U-Drills' },
    { to: '/products/milling', label: 'Milling Cutters & End Mills' },
    { to: '/products/tooling', label: 'Tooling Systems & ER Collets' },
  ];

  const quickLinks = [
    { to: '/', label: 'Home' },
    { to: '/products', label: 'All Products Directory' },
    { to: '/about', label: 'About SP Tools' },
    { to: '/catalogue', label: 'Official Catalogue (PDF)' },
    { to: '/dealer-enquiry', label: 'Dealer Network & Wholesale' },
    { to: '/contact', label: 'Contact Head Office' },
  ];

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="wrap">
        <div className="footer-top-grid">
          {/* Brand & Quality Mission Column */}
          <div className="footer-brand-col">
            <Link to="/" className="footer-logo-link" aria-label="SP TOOLS Home">
              <img
                src="/images/logo.png"
                alt="SP TOOLS – Precision Cutting Tools"
                className="footer-logo-img"
                width="56"
                height="79"
              />
            </Link>
            <p className="footer-brand-desc">
              Engineered for demanding CNC machine shops, automotive manufacturers, and precision engineering plants. Certified metallurgy and strict DIN/ISO dimensional tolerances, manufactured in Coimbatore, India.
            </p>
            <div className="footer-cert-tag">
              <span className="cert-dot"></span>
              <span>ISO 9001 / DIN Standard Tolerances</span>
            </div>
            <div className="footer-social-links">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" />
                </svg>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="5" width="20" height="14" rx="3" />
                  <path d="M10 9.5v5l5-2.5z" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </div>
          </div>

          {/* Product Categories Column */}
          <div className="footer-nav-col">
            <h4 className="footer-col-heading">Product Range</h4>
            <ul className="footer-links-list">
              {productCategories.map((item, idx) => (
                <li key={idx}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
              <li>
                <Link to="/products" className="view-all-sublink">
                  View Full Product Range →
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links Column */}
          <div className="footer-nav-col">
            <h4 className="footer-col-heading">Company & Resources</h4>
            <ul className="footer-links-list">
              {quickLinks.map((item, idx) => (
                <li key={idx}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Facility Address Column */}
          <div className="footer-contact-col">
            <h4 className="footer-col-heading">Head Office & Depot</h4>
            <ul className="footer-contact-list">
              <li>
                <LocationIcon stroke="#0284C7" width={18} height={18} />
                <span>
                  <strong>SP TOOLS</strong><br />
                  13, Main Cross Street, 1st Railway Lane,<br />
                  Chekkan Thottam, Laxmipuram,<br />
                  Ganapathy, Coimbatore – 641 006,<br />
                  Tamil Nadu, India
                </span>
              </li>
              <li>
                <PhoneIcon stroke="#0284C7" width={18} height={18} />
                <span>
                  <strong>Phone Support:</strong><br />
                  <a href="tel:+919092531531">+91 90925 31531</a><br />
                  <a href="tel:+919087000531">+91 90870 00531</a>
                </span>
              </li>
              <li>
                <MailIcon stroke="#0284C7" width={18} height={18} />
                <span>
                  <strong>Email:</strong><br />
                  <a href="mailto:sptools531@gmail.com">sptools531@gmail.com</a>
                </span>
              </li>
              <li>
                <ClockIcon stroke="#0284C7" width={18} height={18} />
                <span>
                  <strong>Operating Hours:</strong><br />
                  Mon – Sat: 9:00 AM – 7:00 PM
                </span>
              </li>
            </ul>

            <div className="footer-dl-action">
              <Link
                to="/catalogue"
                className="footer-pdf-cta"
              >
                <PdfDocIcon width={16} height={16} stroke="#0284C7" />
                <span>Official PDF Catalogue</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom-bar">
          <div className="footer-copyright">
            © {new Date().getFullYear()} SP TOOLS. All Rights Reserved. Precision Industrial & Cutting Tools.
          </div>
          <div className="footer-bottom-links">
            <Link to="/about">About Us</Link>
            <span className="sep">•</span>
            <Link to="/products">Products</Link>
            <span className="sep">•</span>
            <Link to="/catalogue">Catalogue</Link>
            <span className="sep">•</span>
            <Link to="/dealer-enquiry">Dealer Terms</Link>
            <span className="sep">•</span>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
