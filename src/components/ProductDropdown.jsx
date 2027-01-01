import React, { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { ChevronRightIcon } from './ToolIcons';

export const MAIN_PRODUCT_CATEGORIES = [
  { name: 'Turning', slug: 'turning' },
  { name: 'Grooving', slug: 'grooving' },
  { name: 'Hole Making', slug: 'hole-making' },
  { name: 'Milling', slug: 'milling' },
  { name: 'Tooling', slug: 'tooling' },
];

/**
 * Tungaloy-Style Simple Vertical Dropdown Menu for PRODUCTS
 * Clean, compact, minimal with dark industrial styling and right arrows
 */
export default function ProductDropdown({ isOpen, onClose, onMouseEnter, onMouseLeave }) {
  const dropdownRef = useRef(null);

  // Close on Escape or click outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        onClose();
      }
    }
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        onClose();
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={dropdownRef}
      className="tungaloy-simple-dropdown"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      role="menu"
      aria-label="Products Categories"
    >
      <ul className="tungaloy-dropdown-list">
        {MAIN_PRODUCT_CATEGORIES.map((cat) => (
          <li key={cat.slug} className="tungaloy-dropdown-item">
            <NavLink
              to={`/products/${cat.slug}`}
              className={({ isActive }) =>
                `tungaloy-dropdown-link ${isActive ? 'active' : ''}`
              }
              onClick={onClose}
              role="menuitem"
            >
              <span className="dropdown-link-label">{cat.name}</span>
              <ChevronRightIcon
                width={14}
                height={14}
                className="dropdown-link-arrow"
                stroke="currentColor"
              />
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
