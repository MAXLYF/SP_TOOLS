import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { SearchIcon, CloseIcon, ChevronRightIcon } from './ToolIcons';
import { searchAllProducts } from '../data/products';

export default function QuickSearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        if (inputRef.current) inputRef.current.focus();
      }, 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    }
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const results = searchAllProducts(query);
  const hasResults = results.categories.length > 0 || results.products.length > 0;

  const handleSelectProduct = (catSlug, prodId) => {
    onClose();
    navigate(`/products/${catSlug}/${prodId}`);
  };

  const handleSelectCategory = (catSlug) => {
    onClose();
    navigate(`/products/${catSlug}`);
  };

  return (
    <div className="search-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div
        className="search-modal-dialog"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="search-input-wrapper">
          <SearchIcon width={20} height={20} stroke="#94A3B8" />
          <input
            ref={inputRef}
            type="text"
            className="search-input-field"
            placeholder="Search by tool name, SKU (e.g. SPT-TRN), category, or standard..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search tools and parts"
          />
          {query && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => setQuery('')}
              aria-label="Clear search"
            >
              <CloseIcon width={16} height={16} stroke="#64748B" />
            </button>
          )}
          <button
            type="button"
            className="search-close-btn"
            onClick={onClose}
            aria-label="Close search"
          >
            Esc
          </button>
        </div>

        <div className="search-results-area">
          {!query ? (
            <div className="search-suggestions">
              <span className="suggestions-title">SUGGESTED SEARCHES:</span>
              <div className="suggestion-tags">
                <button type="button" onClick={() => setQuery('Turning')}>Turning Tools</button>
                <button type="button" onClick={() => setQuery('Milling')}>Face Mills</button>
                <button type="button" onClick={() => setQuery('Cobalt')}>M35 Cobalt Drills</button>
                <button type="button" onClick={() => setQuery('Socket')}>Flank Drive Sockets</button>
                <button type="button" onClick={() => setQuery('Vice')}>Modular Machine Vice</button>
                <button type="button" onClick={() => setQuery('Torque')}>Torque Multipliers</button>
                <button type="button" onClick={() => setQuery('SPT-')}>All SKUs</button>
              </div>
            </div>
          ) : !hasResults ? (
            <div className="search-no-results">
              <p>No products or categories matching "<strong>{query}</strong>".</p>
              <span>Try searching for general terms like "milling", "lathe", "socket", or "spanner".</span>
            </div>
          ) : (
            <div className="search-results-lists">
              {results.categories.length > 0 && (
                <div className="search-results-section">
                  <div className="section-label">CATEGORIES ({results.categories.length})</div>
                  <div className="category-results-list">
                    {results.categories.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        className="search-result-item"
                        onClick={() => handleSelectCategory(cat.slug)}
                      >
                        <span className="cat-chip">{cat.shortName}</span>
                        <div className="item-info">
                          <strong className="item-title">{cat.name}</strong>
                          <span className="item-sub">{cat.tagline}</span>
                        </div>
                        <ChevronRightIcon width={14} height={14} stroke="#94A3B8" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.products.length > 0 && (
                <div className="search-results-section">
                  <div className="section-label">PRODUCTS & SKUs ({results.products.length})</div>
                  <div className="product-results-list">
                    {results.products.map((prod) => (
                      <button
                        key={prod.id}
                        type="button"
                        className="search-result-item"
                        onClick={() => handleSelectProduct(prod.categorySlug, prod.id)}
                      >
                        <span className="sku-badge">{prod.sku}</span>
                        <div className="item-info">
                          <strong className="item-title">{prod.name}</strong>
                          <span className="item-sub">{prod.categoryName} • {prod.subcategory}</span>
                        </div>
                        <ChevronRightIcon width={14} height={14} stroke="#94A3B8" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="search-modal-footer">
          <span>Press <strong>ESC</strong> to close</span>
          <span>Click any result to jump directly to specifications</span>
        </div>
      </div>
    </div>
  );
}
