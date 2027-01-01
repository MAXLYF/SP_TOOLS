import React from 'react';
import { Link } from 'react-router-dom';
import { HomeIcon, ChevronRightIcon } from './ToolIcons';

/**
 * Breadcrumb navigation component
 * @param {Array} items - Array of { label: string, to?: string }
 */
export default function Breadcrumb({ items = [] }) {
  return (
    <nav className="breadcrumb-nav" aria-label="Breadcrumb">
      <div className="wrap">
        <ol className="breadcrumb-list">
          <li className="breadcrumb-item">
            <Link to="/" className="breadcrumb-link" title="SP TOOLS Home">
              <HomeIcon width={14} height={14} stroke="currentColor" />
              <span>Home</span>
            </Link>
          </li>

          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li key={index} className="breadcrumb-item" aria-current={isLast ? 'page' : undefined}>
                <ChevronRightIcon width={12} height={12} stroke="#8FA9BE" className="breadcrumb-sep" />
                {item.to && !isLast ? (
                  <Link to={item.to} className="breadcrumb-link">
                    {item.label}
                  </Link>
                ) : (
                  <span className="breadcrumb-current">{item.label}</span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
