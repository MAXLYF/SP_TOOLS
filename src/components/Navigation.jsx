import React, { useState, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import ProductDropdown, { MAIN_PRODUCT_CATEGORIES } from './ProductDropdown';
import { ChevronDownIcon, ChevronRightIcon } from './ToolIcons';

export default function Navigation({ isOpen, onLinkClick }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileProductsExpanded, setMobileProductsExpanded] = useState(false);
  const closeTimeoutRef = useRef(null);
  const location = useLocation();

  // Highlight products if current path starts with /products
  const isProductsActive = location.pathname.startsWith('/products');

  const handleMouseEnter = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
    setDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setDropdownOpen(false);
    }, 200);
  };

  const toggleDropdownClick = (e) => {
    if (window.innerWidth <= 1024) {
      // On mobile/tablet, toggle mobile accordion
      setMobileProductsExpanded((prev) => !prev);
    } else {
      setDropdownOpen((prev) => !prev);
    }
  };

  return (
    <nav id="siteNav" className={`site-nav-container ${isOpen ? 'open' : ''}`} aria-label="Main Navigation">
      <ul className="nav-list">
        <li className="nav-item">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            onClick={onLinkClick}
          >
            Home
          </NavLink>
        </li>

        {/* PRODUCTS DROPDOWN TRIGGER (Tungaloy Style Simple Dropdown) */}
        <li
          className="nav-item nav-item-has-dropdown"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div className="nav-products-btn-row">
            <NavLink
              to="/products"
              className={`nav-link nav-products-link ${isProductsActive ? 'active' : ''}`}
              onClick={(e) => {
                if (window.innerWidth <= 1024) {
                  e.preventDefault();
                  setMobileProductsExpanded((prev) => !prev);
                } else {
                  setDropdownOpen(false);
                  if (onLinkClick) onLinkClick();
                }
              }}
              aria-haspopup="true"
              aria-expanded={dropdownOpen}
            >
              <span>Products</span>
              <ChevronDownIcon
                width={13}
                height={13}
                className={`dropdown-chevron ${dropdownOpen ? 'rotated' : ''}`}
              />
            </NavLink>

            {/* Mobile accordion toggle button */}
            <button
              type="button"
              className="mobile-accordion-toggle"
              onClick={toggleDropdownClick}
              aria-label="Expand product categories"
              aria-expanded={mobileProductsExpanded}
            >
              <ChevronDownIcon
                width={15}
                height={15}
                className={`mobile-chevron ${mobileProductsExpanded ? 'expanded' : ''}`}
              />
            </button>
          </div>

          {/* DESKTOP TUNGALOY-STYLE SIMPLE VERTICAL DROPDOWN */}
          <ProductDropdown
            isOpen={dropdownOpen}
            onClose={() => setDropdownOpen(false)}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          />

          {/* MOBILE ACCORDION (Clean vertical list of the 6 main categories) */}
          {mobileProductsExpanded && (
            <div className="mobile-simple-dropdown">
              <ul className="mobile-dropdown-list">
                {MAIN_PRODUCT_CATEGORIES.map((cat) => (
                  <li key={cat.slug} className="mobile-dropdown-item">
                    <NavLink
                      to={`/products/${cat.slug}`}
                      className="mobile-dropdown-link"
                      onClick={() => {
                        setMobileProductsExpanded(false);
                        if (onLinkClick) onLinkClick();
                      }}
                    >
                      <span>{cat.name}</span>
                      <ChevronRightIcon width={14} height={14} className="mobile-dropdown-arrow" />
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </li>

        <li className="nav-item">
          <NavLink
            to="/about"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            onClick={onLinkClick}
          >
            About Us
          </NavLink>
        </li>

        <li className="nav-item">
          <NavLink
            to="/catalogue"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            onClick={onLinkClick}
          >
            <span>Catalogue</span>
            <span className="nav-pdf-tag">PDF</span>
          </NavLink>
        </li>

        <li className="nav-item">
          <NavLink
            to="/contact"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            onClick={onLinkClick}
          >
            Contact Us
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
