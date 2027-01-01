import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import SEO from '../components/SEO';
import Breadcrumb from '../components/Breadcrumb';
import ProductCard from '../components/ProductCard';
import Button from '../components/Button';
import FeaturesStrip from '../components/FeaturesStrip';
import {
  ArrowRightIcon,
  ChevronRightIcon
} from '../components/ToolIcons';
import { getCategoryById, getAllCategories } from '../data/products';
import { getCategoryGallery } from '../data/categoryGalleries';

export default function ProductCategoryPage() {
  const { categorySlug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const category = getCategoryById(categorySlug);

  // Read subcategory from query param if available
  const subParam = searchParams.get('sub');
  const [activeFilter, setActiveFilter] = useState(subParam || 'All');
  const [sortBy, setSortBy] = useState('default');

  // Synchronize when URL sub parameter changes
  useEffect(() => {
    if (subParam) {
      setActiveFilter(subParam);
    } else {
      setActiveFilter('All');
    }
  }, [subParam, categorySlug]);

  // Handle filter pill click
  const handleFilterClick = (subName) => {
    setActiveFilter(subName);
    if (subName === 'All') {
      searchParams.delete('sub');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ sub: subName });
    }
  };

  // Filter & sort products
  const filteredProducts = useMemo(() => {
    if (!category || !category.products) return [];
    let list = [...category.products];

    // Filter by subcategory
    if (activeFilter !== 'All') {
      list = list.filter(
        (p) => p.subcategory && p.subcategory.toLowerCase() === activeFilter.toLowerCase()
      );
    }

    // Sort
    if (sortBy === 'name-asc') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'name-desc') {
      list.sort((a, b) => b.name.localeCompare(a.name));
    }

    return list;
  }, [category, activeFilter, sortBy]);

  // If category does not exist, show friendly fallback
  if (!category) {
    const allCategories = getAllCategories();
    return (
      <>
        <SEO title="Category Not Found — SP TOOLS" />
        <Breadcrumb items={[{ label: 'Products', to: '/products' }, { label: 'Category Not Found' }]} />
        <section className="category-not-found-section">
          <div className="wrap center-text">
            <h2>Product Category Not Found</h2>
            <p>The category "{categorySlug}" could not be located in our active tool catalog.</p>
            <div className="category-quick-grid">
              {allCategories.map((cat) => (
                <Link key={cat.id} to={`/products/${cat.slug}`} className="category-quick-pill">
                  <span>{cat.name}</span>
                </Link>
              ))}
            </div>
            <div style={{ marginTop: '30px' }}>
              <Button to="/products" variant="primary">Return to All Products</Button>
            </div>
          </div>
        </section>
        <FeaturesStrip />
      </>
    );
  }

  const breadcrumbItems = [
    { label: 'Products', to: '/products' },
    { label: category.name }
  ];

  // Other related categories
  const otherCategories = getAllCategories()
    .filter((c) => c.id !== category.id && c.group === category.group)
    .slice(0, 3);

  // Category Photo Gallery Items
  const galleryItems = useMemo(() => getCategoryGallery(categorySlug), [categorySlug]);

  return (
    <>
      <SEO
        title={`${category.name} — SP TOOLS Precision Industrial Tools`}
        description={category.description}
      />

      {/* Breadcrumb Navigation */}
      <Breadcrumb items={breadcrumbItems} />

      {/* Category Hero Banner */}
      <section className="cat-hero-industrial">
        <div className="wrap">
          <div className="cat-hero-layout">
            <div className="cat-hero-text">
              <div className="cat-kicker-tag">
                <span className="dot"></span>
                <span>SP TOOLS {category.group === 'cutting' ? 'MACHINING LINE' : 'WORKSHOP LINE'}</span>
              </div>
              <h1 className="cat-title">{category.name}</h1>
              <p className="cat-tagline-lead">{category.tagline}</p>
              <p className="cat-body-desc">{category.description}</p>

              {category.standards && (
                <div className="cat-standards-badge">
                  <span>{category.standards}</span>
                </div>
              )}

              <div className="cat-hero-actions">
                <Button to="/dealer-enquiry" variant="primary">
                  <span>Dealer Wholesale Enquiry</span>
                  <ArrowRightIcon width={14} height={14} />
                </Button>
                <Link
                  to="/catalogue"
                  className="cat-pdf-download-btn"
                >
                  <span>Official Catalogue →</span>
                </Link>
              </div>
            </div>

            <div className="cat-hero-graphic-col">
              <div className="cat-hero-image-card">
                {category.image ? (
                  <img
                    src={category.image}
                    alt={category.name}
                    className="cat-hero-feature-img"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/images/catalogue/turning-tools.jpg';
                    }}
                  />
                ) : (
                  <div className="cat-spec-summary-card">
                    <div className="cat-summary-tag">ENGINEERING PROGRAM</div>
                    <div className="cat-summary-title">{category.shortName}</div>
                  </div>
                )}
                <div className="cat-hero-image-badge">
                  <span>{category.products.length} PRECISION TOOLS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Visual Tooling Reference Gallery */}
      {galleryItems && galleryItems.length > 0 && (
        <section className="cat-photo-gallery-section">
          <div className="wrap">
            <div className="cat-gallery-header">
              <div className="cat-gallery-kicker">VISUAL TOOLING REFERENCE</div>
              <h2 className="cat-gallery-title">{category.name} in Production</h2>
              <p className="cat-gallery-subtitle">
                High-definition overview of active {category.shortName.toLowerCase()} systems, insert geometries, and tooling hardware.
              </p>
            </div>

            <div className="cat-gallery-grid">
              {galleryItems.map((item) => (
                <div key={item.id} className="cat-gallery-card">
                  <div className="cat-gallery-image-wrap">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="cat-gallery-img"
                      loading="lazy"
                    />
                    <span className="cat-gallery-pill">{item.tag}</span>
                  </div>
                  <div className="cat-gallery-card-body">
                    <span className="cat-gallery-card-kicker">{item.category}</span>
                    <h3 className="cat-gallery-card-title">{item.title}</h3>
                    <p className="cat-gallery-card-caption">{item.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Subcategory Filter Navigation & Sorting Bar */}
      <section className="cat-filter-section">
        <div className="wrap">
          <div className="cat-toolbar-inner">
            <div className="subcat-pills-wrap" role="tablist" aria-label="Filter by Subcategory">
              {category.subcategories.map((sub, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`subcat-filter-btn ${activeFilter.toLowerCase() === sub.toLowerCase() ? 'active' : ''}`}
                  onClick={() => handleFilterClick(sub)}
                  role="tab"
                  aria-selected={activeFilter.toLowerCase() === sub.toLowerCase()}
                >
                  <span>{sub}</span>
                </button>
              ))}
            </div>

            <div className="cat-sort-wrap">
              <label htmlFor="catSortSelect" className="sort-label">Sort:</label>
              <select
                id="catSortSelect"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="cat-sort-select"
                aria-label="Sort products"
              >
                <option value="default">Default Order</option>
                <option value="name-asc">Name (A – Z)</option>
                <option value="name-desc">Name (Z – A)</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid Section */}
      <section className="cat-products-grid-section">
        <div className="wrap">
          <div className="grid-header-info">
            <span className="results-count">
              Showing <strong>{filteredProducts.length}</strong> {filteredProducts.length === 1 ? 'product' : 'products'}
              {activeFilter !== 'All' ? ` in ${activeFilter}` : ''}
            </span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="empty-subcat-notice">
              <h3>No products found under "{activeFilter}"</h3>
              <p>Additional specifications and sizes are available in our official PDF catalogue.</p>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => handleFilterClick('All')}
              >
                View All {category.name} Products
              </button>
            </div>
          ) : (
            <div className="cat-product-cards-grid">
              {filteredProducts.map((prod) => (
                <ProductCard
                  key={prod.id}
                  id={prod.id}
                  name={prod.name}
                  sku={prod.sku}
                  series={prod.series}
                  subcategory={prod.subcategory}
                  application={prod.application}
                  productType={prod.productType}
                  image={prod.image}
                  shortDescription={prod.shortDescription}
                  description={prod.description}
                  specs={prod.specs}
                  categorySlug={category.slug}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Related Categories Navigation */}
      {otherCategories.length > 0 && (
        <section className="related-categories-section">
          <div className="wrap">
            <div className="related-header">
              <h3>Related Tooling Categories</h3>
              <Link to="/products" className="view-all-link">
                <span>View Full Catalog</span>
                <ArrowRightIcon width={14} height={14} />
              </Link>
            </div>

            <div className="related-grid">
              {otherCategories.map((rc) => (
                <Link
                  key={rc.id}
                  to={`/products/${rc.slug}`}
                  className="related-cat-card"
                >
                  <div className="related-info">
                    <h4>{rc.name}</h4>
                    <p>{rc.tagline}</p>
                  </div>
                  <ChevronRightIcon width={16} height={16} stroke="#94A3B8" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Category Enquiry CTA */}
      <section className="category-enquiry-banner">
        <div className="wrap">
          <div className="cat-enquiry-inner">
            <div className="cta-left">
              <h3>Need Custom Tooling or Bulk Workshop Pricing for {category.name}?</h3>
              <p>
                We supply authorized tool stockists, CNC machine shops, and fleet workshops across India with priority dispatch and manufacturer warranties.
              </p>
            </div>
            <div className="cta-right">
              <Button to="/dealer-enquiry" variant="primary">
                Request Bulk Quotation →
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Global Features Strip */}
      <FeaturesStrip />
    </>
  );
}
