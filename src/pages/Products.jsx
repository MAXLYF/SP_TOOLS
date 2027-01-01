import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import SEO from '../components/SEO';
import Breadcrumb from '../components/Breadcrumb';
import ProductCard from '../components/ProductCard';
import Button from '../components/Button';
import FeaturesStrip from '../components/FeaturesStrip';
import {
  ArrowRightIcon,
  SearchIcon,
  ChevronRightIcon
} from '../components/ToolIcons';
import {
  getMainCategories,
  getAllMachiningProducts
} from '../data/products';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const catalogSectionRef = useRef(null);

  // Read initial category from query param if available
  const catQueryParam = searchParams.get('category') || 'all';
  const [selectedCategory, setSelectedCategory] = useState(catQueryParam);
  const [selectedApplication, setSelectedApplication] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');

  const mainCategories = useMemo(() => getMainCategories(), []);
  const allProducts = useMemo(() => getAllMachiningProducts(), []);

  // Synchronize state when URL query param changes
  useEffect(() => {
    if (catQueryParam) {
      setSelectedCategory(catQueryParam);
    }
  }, [catQueryParam]);

  // Handle category selection
  const handleCategoryChange = (slug, shouldScroll = false) => {
    setSelectedCategory(slug);
    setSelectedApplication('all'); // Reset sub-filters on category change
    setSelectedType('all');
    if (slug === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: slug }, { replace: true });
    }

    if (shouldScroll && catalogSectionRef.current) {
      const topOffset = catalogSectionRef.current.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top: topOffset, behavior: 'smooth' });
    }
  };

  // Derive available applications based on selected category
  const availableApplications = useMemo(() => {
    const prods = selectedCategory === 'all'
      ? allProducts
      : allProducts.filter((p) => p.categorySlug === selectedCategory);
    const apps = new Set();
    prods.forEach((p) => {
      if (p.application) apps.add(p.application);
      else if (p.subcategory) apps.add(p.subcategory);
    });
    return Array.from(apps).sort();
  }, [selectedCategory, allProducts]);

  // Derive available product types based on selected category
  const availableTypes = useMemo(() => {
    const prods = selectedCategory === 'all'
      ? allProducts
      : allProducts.filter((p) => p.categorySlug === selectedCategory);
    const types = new Set();
    prods.forEach((p) => {
      if (p.productType) types.add(p.productType);
    });
    return Array.from(types).sort();
  }, [selectedCategory, allProducts]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = allProducts.filter((item) => {
      // Category filter
      if (selectedCategory !== 'all' && item.categorySlug !== selectedCategory) {
        return false;
      }

      // Application filter
      if (
        selectedApplication !== 'all' &&
        item.application !== selectedApplication &&
        item.subcategory !== selectedApplication
      ) {
        return false;
      }

      // Product Type filter
      if (selectedType !== 'all' && item.productType !== selectedType) {
        return false;
      }

      // Search keyword filter (name, SKU, series, description)
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesSku = item.sku && item.sku.toLowerCase().includes(query);
        const matchesSeries = item.series && item.series.toLowerCase().includes(query);
        const matchesApp = item.application && item.application.toLowerCase().includes(query);
        const matchesType = item.productType && item.productType.toLowerCase().includes(query);
        const matchesDesc = item.shortDescription && item.shortDescription.toLowerCase().includes(query);

        if (!matchesName && !matchesSku && !matchesSeries && !matchesApp && !matchesType && !matchesDesc) {
          return false;
        }
      }

      return true;
    });

    // Sorting
    if (sortBy === 'name-asc') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'name-desc') {
      result.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortBy === 'series-asc') {
      result.sort((a, b) => (a.series || a.sku || '').localeCompare(b.series || b.sku || ''));
    }

    return result;
  }, [allProducts, selectedCategory, selectedApplication, selectedType, searchQuery, sortBy]);

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    selectedApplication !== 'all' ||
    selectedType !== 'all' ||
    searchQuery.trim() !== '';

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSelectedApplication('all');
    setSelectedType('all');
    setSearchQuery('');
    setSortBy('default');
    searchParams.delete('category');
    setSearchParams(searchParams, { replace: true });
  };

  const breadcrumbItems = [{ label: 'Products' }];

  return (
    <div className="product-page-container">
      <SEO
        title="Our Products — Precision Tooling Solutions | SP TOOLS"
        description="Explore precision tooling solutions for turning, grooving, hole making, milling, and tooling systems. Engineered in Coimbatore for high-performance machining."
      />

      {/* Breadcrumb Navigation */}
      <Breadcrumb items={breadcrumbItems} />

      {/* A. Compact Industrial Page Header */}
      <section className="industrial-page-header">
        <div className="wrap">
          <div className="page-header-content">
            <span className="page-header-kicker">SP TOOLS MANUFACTURING PROGRAM</span>
            <h1 className="page-header-title">Our Products</h1>
            <p className="page-header-subtitle">
              Explore precision tooling solutions for every machining application.
            </p>
          </div>
        </div>
      </section>

      {/* B. Product Category Navigation (The 5 Main Categories) */}
      <section className="product-category-nav-section" aria-label="Tooling Categories">
        <div className="wrap">
          <div className="section-meta-strip">
            <span className="section-meta-label">PRIMARY PRODUCT FAMILIES</span>
            <span className="section-meta-count">5 Core Precision Tooling Categories</span>
          </div>

          <div className="category-nav-cards-grid">
            {mainCategories.map((cat) => {
              const isActive = selectedCategory === cat.slug;
              return (
                <div
                  key={cat.id}
                  className={`category-nav-card ${isActive ? 'is-active' : ''}`}
                >
                  {/* Category Image with consistent aspect ratio */}
                  <div className="category-nav-img-wrap">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="category-nav-img"
                      loading="lazy"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = '/images/catalogue/turning-tools.jpg';
                      }}
                    />
                  </div>

                  {/* Category Info */}
                  <div className="category-nav-content">
                    <h2 className="category-nav-title">{cat.name}</h2>
                    <p className="category-nav-desc">{cat.shortDescription}</p>

                    {/* Dual Action: Filter on-page or visit dedicated category page */}
                    <div className="category-nav-actions">
                      <button
                        type="button"
                        className="btn-category-filter"
                        onClick={() => handleCategoryChange(cat.slug, true)}
                        aria-label={`Filter products by ${cat.name}`}
                      >
                        <span>{isActive ? 'Filtered Below' : 'Explore Products'}</span>
                        <ChevronRightIcon width={13} height={13} stroke="currentColor" />
                      </button>
                      <Link
                        to={`/products/${cat.slug}`}
                        className="category-nav-direct-link"
                        title={`View ${cat.name} Category Page`}
                      >
                        Category Page →
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* C & D. Product Browsing Experience & Filter Section */}
      <section className="product-catalog-section" ref={catalogSectionRef}>
        <div className="wrap">
          {/* Section Heading & Category Tabs */}
          <div className="catalog-header-bar">
            <div className="catalog-header-title">
              <h2>Product Directory</h2>
              <span className="catalog-count-pill">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'Product' : 'Products'} Available
              </span>
            </div>

            {/* Top Category Filter Tabs */}
            <div className="catalog-category-tabs" role="tablist" aria-label="Filter by Category">
              <button
                type="button"
                className={`category-tab-btn ${selectedCategory === 'all' ? 'active' : ''}`}
                onClick={() => handleCategoryChange('all', false)}
                role="tab"
                aria-selected={selectedCategory === 'all'}
              >
                All Tools ({allProducts.length})
              </button>
              {mainCategories.map((cat) => {
                const count = allProducts.filter((p) => p.categorySlug === cat.slug).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    className={`category-tab-btn ${selectedCategory === cat.slug ? 'active' : ''}`}
                    onClick={() => handleCategoryChange(cat.slug, false)}
                    role="tab"
                    aria-selected={selectedCategory === cat.slug}
                  >
                    {cat.name} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Compact Filter Toolbar */}
          <div className="catalog-filter-toolbar">
            <div className="filter-controls-group">
              {/* Keyword / Series Quick Search */}
              <div className="filter-search-box">
                <SearchIcon width={15} height={15} stroke="#64748B" />
                <input
                  type="text"
                  placeholder="Search series, SKU, or name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="filter-search-input"
                  aria-label="Filter products by series, SKU, or tool name"
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="filter-clear-btn"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Application Filter */}
              <div className="filter-select-wrapper">
                <label htmlFor="filter-app" className="filter-select-label">Application:</label>
                <select
                  id="filter-app"
                  value={selectedApplication}
                  onChange={(e) => setSelectedApplication(e.target.value)}
                  className="filter-select"
                >
                  <option value="all">All Applications</option>
                  {availableApplications.map((app) => (
                    <option key={app} value={app}>
                      {app}
                    </option>
                  ))}
                </select>
              </div>

              {/* Product Type Filter */}
              <div className="filter-select-wrapper">
                <label htmlFor="filter-type" className="filter-select-label">Product Type:</label>
                <select
                  id="filter-type"
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="filter-select"
                >
                  <option value="all">All Types</option>
                  {availableTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort Order */}
              <div className="filter-select-wrapper sort-wrapper">
                <label htmlFor="filter-sort" className="filter-select-label">Sort:</label>
                <select
                  id="filter-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="filter-select"
                >
                  <option value="default">Default Order</option>
                  <option value="name-asc">Name (A – Z)</option>
                  <option value="name-desc">Name (Z – A)</option>
                  <option value="series-asc">Series Code</option>
                </select>
              </div>
            </div>

            {/* Reset Filters Action */}
            {hasActiveFilters && (
              <button
                type="button"
                className="btn-reset-filters"
                onClick={handleResetFilters}
              >
                Reset Filters
              </button>
            )}
          </div>

          {/* Active Filter Badges */}
          {hasActiveFilters && (
            <div className="active-filters-strip">
              <span className="active-filters-label">Active filters:</span>
              {selectedCategory !== 'all' && (
                <span className="filter-badge">
                  Category: {mainCategories.find((c) => c.slug === selectedCategory)?.name || selectedCategory}
                  <button
                    type="button"
                    onClick={() => handleCategoryChange('all', false)}
                    aria-label="Remove category filter"
                  >
                    ✕
                  </button>
                </span>
              )}
              {selectedApplication !== 'all' && (
                <span className="filter-badge">
                  Application: {selectedApplication}
                  <button
                    type="button"
                    onClick={() => setSelectedApplication('all')}
                    aria-label="Remove application filter"
                  >
                    ✕
                  </button>
                </span>
              )}
              {selectedType !== 'all' && (
                <span className="filter-badge">
                  Type: {selectedType}
                  <button
                    type="button"
                    onClick={() => setSelectedType('all')}
                    aria-label="Remove type filter"
                  >
                    ✕
                  </button>
                </span>
              )}
              {searchQuery.trim() !== '' && (
                <span className="filter-badge">
                  Keyword: "{searchQuery}"
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Remove keyword filter"
                  >
                    ✕
                  </button>
                </span>
              )}
            </div>
          )}

          {/* Product Cards Grid */}
          {filteredProducts.length === 0 ? (
            <div className="products-empty-state">
              <div className="empty-state-box">
                <span className="empty-state-icon">⚙</span>
                <h3>No Matching Tooling Found</h3>
                <p>
                  No tools matched your current filter selection. Reset filters or search for another term.
                </p>
                <button
                  type="button"
                  className="btn btn-steel"
                  onClick={handleResetFilters}
                >
                  Reset All Filters
                </button>
              </div>
            </div>
          ) : (
            <div className="product-items-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  sku={product.sku}
                  series={product.series}
                  subcategory={product.subcategory}
                  application={product.application}
                  productType={product.productType}
                  image={product.image}
                  shortDescription={product.shortDescription}
                  description={product.description}
                  specs={product.specs}
                  categorySlug={product.categorySlug}
                />
              ))}
            </div>
          )}

          {/* Compact Industrial Download Catalogue Banner */}
          <div className="catalogue-industrial-banner">
            <div className="banner-text-content">
              <h3>Need Technical Dimensions & Ordering Codes?</h3>
              <p>
                Download our official technical catalogue featuring insert geometry charts, speed/feed tables, and full SKU indexes.
              </p>
            </div>
            <div className="banner-actions">
              <Button to="/catalogue" variant="primary">
                <span>Download Catalogue</span>
                <ArrowRightIcon width={14} height={14} stroke="currentColor" />
              </Button>
              <Button to="/dealer-enquiry" variant="steel">
                <span>Wholesale Terms</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Global Features Trust Strip */}
      <FeaturesStrip />
    </div>
  );
}
