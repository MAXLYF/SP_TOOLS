import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import Button from '../components/Button';
import FeaturesStrip from '../components/FeaturesStrip';
import { ArrowRightIcon } from '../components/ToolIcons';
import { productCategories } from '../data/products';

export default function NotFound() {
  return (
    <>
      <SEO
        title="404 — Page Not Found | SP TOOLS"
        description="The page you requested could not be found. Explore SP TOOLS precision cutting tools and hand tooling ranges."
      />

      <section className="not-found-section">
        <div className="wrap center-text">
          <div className="not-found-code">404</div>
          <div className="kicker-badge" style={{ margin: '0 auto 16px' }}>
            PAGE NOT FOUND
          </div>
          <h1 className="not-found-title">Engineering Path Not Located</h1>
          <p className="not-found-desc">
            The page or product specification you are seeking may have been relocated or updated. Please navigate using our primary directory below:
          </p>

          <div className="not-found-ctas">
            <Button to="/" variant="primary">
              <span>Return to Homepage</span>
              <ArrowRightIcon width={14} height={14} />
            </Button>
            <Button to="/products" variant="outline">
              Browse All Products
            </Button>
            <Button to="/catalogue" variant="steel">
              Open Master Catalogue PDF
            </Button>
          </div>

          <div className="not-found-categories-box">
            <h4>Quick Category Jump:</h4>
            <div className="category-quick-grid">
              {productCategories.slice(0, 6).map((cat) => (
                <Link key={cat.id} to={`/products/${cat.slug}`} className="category-quick-pill">
                  <span>{cat.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FeaturesStrip />
    </>
  );
}
