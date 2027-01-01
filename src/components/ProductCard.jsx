import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from './ToolIcons';

export default function ProductCard({
  id,
  name,
  title,
  sku,
  series,
  subcategory,
  application,
  productType,
  image,
  shortDescription,
  description,
  specs,
  categorySlug,
  detailsLink,
  enquireLink
}) {
  const displayTitle = name || title || 'Precision Tool';
  const displaySku = series || sku || '';
  const displayTag = application || subcategory || productType || '';
  const displayDesc = shortDescription || description || '';
  const targetLink = detailsLink || (categorySlug && id ? `/products/${categorySlug}/${id}` : '/products');
  const rfqLink = enquireLink || `/dealer-enquiry?sku=${encodeURIComponent(displaySku || displayTitle)}`;

  return (
    <article className="industrial-product-card">
      {/* Product Image Stage */}
      <Link to={targetLink} className="product-card-visual" tabIndex={-1} aria-hidden="true">
        {image ? (
          <img
            src={image}
            alt={displayTitle}
            className="product-card-img"
            loading="lazy"
            onError={(e) => {
              // Graceful fallback to default image if path fails
              e.target.onerror = null;
              e.target.src = '/images/catalogue/turning-tools.jpg';
            }}
          />
        ) : (
          <div className="product-card-placeholder">
            <span>SP TOOLS</span>
          </div>
        )}
      </Link>

      {/* Product Information Body */}
      <div className="product-card-body">
        {/* Meta Line: Series / SKU and Category Tag */}
        <div className="product-card-meta">
          {displaySku && <span className="product-series-badge">{displaySku}</span>}
          {displayTag && <span className="product-category-tag">{displayTag}</span>}
        </div>

        {/* Product Title */}
        <h3 className="product-card-heading">
          <Link to={targetLink} title={displayTitle}>
            {displayTitle}
          </Link>
        </h3>

        {/* Short Concise Description (Max 12-15 words) */}
        {displayDesc && (
          <p className="product-card-text">
            {displayDesc}
          </p>
        )}

        {/* Key Technical Parameters (Compact 2-item preview) */}
        {specs && typeof specs === 'object' && !Array.isArray(specs) && (
          <div className="product-card-specs-row">
            {Object.entries(specs).slice(0, 2).map(([key, val], idx) => (
              <div key={idx} className="spec-compact-item">
                <span className="spec-label">{key}:</span>
                <span className="spec-value">{val}</span>
              </div>
            ))}
          </div>
        )}

        {/* Action Button: View Details */}
        <div className="product-card-footer">
          <Link to={targetLink} className="btn-view-details">
            <span>View Details</span>
            <ArrowRightIcon width={13} height={13} stroke="currentColor" />
          </Link>
          <Link to={rfqLink} className="btn-quick-rfq" title="Request Quotation">
            RFQ
          </Link>
        </div>
      </div>
    </article>
  );
}
