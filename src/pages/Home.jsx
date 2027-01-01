import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import Button from '../components/Button';
import ProductCard from '../components/ProductCard';
import FeaturesStrip from '../components/FeaturesStrip';
import HeroCarousel from '../components/HeroCarousel';
import {
  ArrowRightIcon,
  ChevronRightIcon,
  QualityShieldIcon,
  SupportHeadsetIcon,
  MaterialLayersIcon,
  PrecisionCrosshairIcon
} from '../components/ToolIcons';

export default function Home() {
  // 5 Main Core Categories
  const productCategories = [
    {
      id: 'turning',
      slug: 'turning',
      name: 'Turning',
      image: '/images/Turning/External-Turning.webp',
      description: 'Precision lathe toolholders, boring bars, and high-performance indexable inserts.'
    },
    {
      id: 'grooving',
      slug: 'grooving',
      name: 'Grooving',
      image: '/images/grove/Groove-Turn_Parting.webp',
      description: 'Deep cut-off blades, internal circlip bars, and vibration-free parting-off systems.'
    },
    {
      id: 'hole-making',
      slug: 'hole-making',
      name: 'Hole Making',
      image: '/images/Hole making/Indexable-Drills.webp',
      description: 'Indexable U-drills, cobalt drill sets, precision machine reamers, and boring heads.'
    },
    {
      id: 'milling',
      slug: 'milling',
      name: 'Milling',
      image: '/images/Milling/Face-Milling.webp',
      description: 'High-feed face mills, solid carbide end mills, and square shoulder cutters.'
    },
    {
      id: 'tooling',
      slug: 'tooling',
      name: 'Tooling',
      image: '/images/Tooling/Tooling-Systems.webp',
      description: 'High-concentricity ER collet chucks, CNC machine vices, and modular fixtures.'
    }
  ];

  // 4 Why Choose SP Tools Pillars
  const trustPillars = [
    {
      title: 'Premium Material Quality',
      description: 'Certified 42CrMo quenched alloy tool steel and high-vanadium carbide matrices for extended tool life.',
      icon: <MaterialLayersIcon width={28} height={28} stroke="#0284C7" />
    },
    {
      title: 'Precision Engineering',
      description: 'Micron-level pocket seating tolerances ensure zero insert flutter and chatter-free surface finishes.',
      icon: <PrecisionCrosshairIcon width={28} height={28} stroke="#0284C7" />
    },
    {
      title: 'DIN & ISO Standards',
      description: '100% dimensional conformity verified through optical comparators and calibrated Rockwell testing.',
      icon: <QualityShieldIcon width={28} height={28} stroke="#0284C7" />
    },
    {
      title: 'Reliable Industrial Support',
      description: 'Direct application guidance and rapid same-day dispatches from our Coimbatore tooling hub.',
      icon: <SupportHeadsetIcon width={28} height={28} stroke="#0284C7" />
    }
  ];

  // 6 Selected Featured Products
  const featuredProducts = [
    {
      id: 'external-turning-toolholder-crv',
      name: 'External Turning Toolholder Shank System',
      sku: 'SPT-TRN-EX25',
      categorySlug: 'turning',
      application: 'External Turning',
      productType: 'Toolholders',
      image: '/images/Turning/External-Turning.webp',
      shortDescription: 'Rigid 42CrMo alloy steel toolholders for heavy roughing and precision finishing.',
      specs: {
        'Shank Dimensions': '20x20mm / 25x25mm',
        'Lead Angle': '95° (MWLNR) / 93° (MDJNR)'
      }
    },
    {
      id: 'parting-off-blade-block-system',
      name: 'Heavy-Duty Parting-Off Blade & Toolblock System',
      sku: 'SPT-GRV-PB32',
      categorySlug: 'grooving',
      application: 'Parting-Off',
      productType: 'Parting Blades',
      image: '/images/grove/Groove-Turn_Parting.webp',
      shortDescription: 'Rigid V-prism parting blade system for clean square cut-offs up to 65mm bar stock.',
      specs: {
        'Blade Heights': '26mm & 32mm Profile',
        'Max Cut-Off': 'Up to 65mm Solid Round'
      }
    },
    {
      id: 'indexable-u-drill-system-3xd-through-coolant',
      name: 'Indexable U-Drill System 3xD',
      sku: 'SPT-HOL-UD25',
      categorySlug: 'hole-making',
      application: 'Hole Drilling',
      productType: 'Indexable Drills',
      image: '/images/Hole making/Indexable-Drills.webp',
      shortDescription: 'Through-coolant indexable insert drill for rapid hole making in solid steel.',
      specs: {
        'Diameters': '20mm, 25mm, 32mm, 36mm',
        'Depth Ratio': '3xD Machining Depth'
      }
    },
    {
      id: '45-degree-octagonal-heavy-face-milling-cutter-80mm',
      name: '45° Heavy-Duty Planar Face Mill',
      sku: 'SPT-MIL-FM80',
      categorySlug: 'milling',
      application: 'Face Milling',
      productType: 'Indexable Cutters',
      image: '/images/Milling/Face-Milling.webp',
      shortDescription: 'High-stability 45° planar face mill with 8-corner octagonal inserts for heavy roughing.',
      specs: {
        'Diameters': '80mm & 100mm Arbor Fit',
        'Insert Type': 'SEKT / SEET Octagonal'
      }
    },
    {
      id: 'bt40-er32-collet-chuck-toolholder-system',
      name: 'BT40-ER32 Ultra-Precision Collet Chuck',
      sku: 'SPT-TLG-BT40',
      categorySlug: 'tooling',
      application: 'Spindle Tooling',
      productType: 'Toolholders',
      image: '/images/Tooling/Tooling-Systems.webp',
      shortDescription: 'Dynamically balanced BT40 collet chuck certified to < 0.003mm runout at 25,000 RPM.',
      specs: {
        'Spindle Taper': 'BT40 JIS B 6339',
        'Balance': 'G2.5 @ 25,000 RPM'
      }
    },
    {
      id: 'solid-carbide-4-flute-altin-coated-end-mill-set',
      name: 'Solid Carbide 4-Flute AlTiN End Mill Set',
      sku: 'SPT-MIL-EM4F',
      categorySlug: 'milling',
      application: 'Profiling & Slotting',
      productType: 'Solid End Mills',
      image: '/images/Milling/Endmill.webp',
      shortDescription: 'Unequal helix 4-flute carbide end mills with AlTiN coating for steel up to 55 HRC.',
      specs: {
        'Sizes': '3mm – 12mm (7-Piece Set)',
        'Hardness': 'Up to 55 HRC Workpieces'
      }
    }
  ];

  return (
    <div className="home-page-container">
      <SEO
        title="SP Tools | Precision Cutting Tools"
        description="SP TOOLS manufactures and supplies precision industrial cutting tools, toolholders, socket sets, and workshop equipment built for machine shops, automotive manufacturers, and heavy engineering."
      />

      {/* 1. HERO SECTION — Modern Visual Industrial Hero */}
      <section className="hero-industrial-redesign" id="home">
        <div className="wrap hero-layout-grid">
          {/* Left Column: Eyebrow, Headline, Description, Buttons */}
          <div className="hero-left-column">
            <span className="hero-eyebrow"></span>

            <h1 className="hero-main-title">
              ENGINEERED FOR PRECISION.<br />
              <span className="hero-main-title-accent">BUILT FOR PERFORMANCE.</span>
            </h1>

            <p className="hero-description">
              High-performance cutting tools and industrial solutions engineered for demanding machining applications.
            </p>

            <div className="hero-action-buttons">
              <Button to="/products" variant="primary" className="btn-lg hero-cta-btn">
                <span>EXPLORE PRODUCTS</span>
                <ArrowRightIcon width={16} height={16} stroke="currentColor" />
              </Button>
              <Button to="/contact" variant="outline" className="btn-lg hero-cta-btn-outline">
                <span>CONTACT US</span>
              </Button>
            </div>
          </div>

          {/* Right Column: Large High-Impact Industrial Visual Carousel */}
          <div className="hero-right-column">
            <HeroCarousel />
          </div>
        </div>
      </section>

      {/* 2. STATISTICS SECTION — Clean Horizontal Metrics Strip */}
      <section className="stats-strip-section" aria-label="Company Statistics">
        <div className="wrap">
          <div className="stats-horizontal-grid">
            <div className="stat-item-cell">
              <span className="stat-number">25+</span>
              <span className="stat-label">Years of Experience</span>
            </div>
            <div className="stat-separator-line"></div>
            <div className="stat-item-cell">
              <span className="stat-number">150+</span>
              <span className="stat-label">Tool SKUs</span>
            </div>
            <div className="stat-separator-line"></div>
            <div className="stat-item-cell">
              <span className="stat-number">500+</span>
              <span className="stat-label">Dealer Network</span>
            </div>
            <div className="stat-separator-line"></div>
            <div className="stat-item-cell">
              <span className="stat-number">DIN/ISO</span>
              <span className="stat-label">Standards</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2B. ABOUT CARBRIX SECTION */}
      <section
        aria-label="About CARBRIX"
        style={{
          padding: '72px 0',
          background: 'linear-gradient(135deg, #0b1628 0%, #102442 100%)',
          color: '#f8fafc',
          borderTop: '1px solid rgba(56, 189, 248, 0.14)',
          borderBottom: '1px solid rgba(56, 189, 248, 0.14)'
        }}
      >
        <div className="wrap" style={{ maxWidth: '920px' }}>
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                display: 'inline-block',
                fontSize: '0.78rem',
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: '#38bdf8',
                marginBottom: '12px'
              }}
            >
              EST. 2014
            </div>
            <h2
              className="section-main-heading"
              style={{ color: '#ffffff', marginBottom: '20px' }}
            >
              ABOUT CARBRIX
            </h2>
            <p
              style={{
                color: '#cbd5e1',
                fontSize: '1.05rem',
                lineHeight: 1.75,
                margin: '0 auto 16px',
                maxWidth: '760px'
              }}
            >
              Established in 2014, CARBRIX operates in the industrial metal cutting tools segment with a vision to provide the best technical solutions for various machining applications.
            </p>
            <p
              style={{
                color: '#cbd5e1',
                fontSize: '1.05rem',
                lineHeight: 1.75,
                margin: '0 auto 30px',
                maxWidth: '760px'
              }}
            >
              CARBRIX is committed to delivering seamless sales and after-sales services through its highly qualified team of engineers and dedicated back-office staff.
            </p>
            <Button to="/about" variant="primary" className="btn-lg">
              <span>Know More About Us</span>
              <ArrowRightIcon width={16} height={16} stroke="currentColor" />
            </Button>
          </div>
        </div>
      </section>

      {/* 3. PRODUCT CATEGORIES SECTION — "EXPLORE OUR PRODUCT RANGE" */}
      <section className="home-categories-section" aria-label="Product Categories">
        <div className="wrap">
          <div className="home-section-header">
            <h2 className="section-main-heading">EXPLORE OUR PRODUCT RANGE</h2>
            <p className="section-sub-heading">
              Precision tooling solutions for every machining requirement.
            </p>
          </div>

          <div className="home-category-cards-grid">
            {productCategories.map((cat) => (
              <div key={cat.id} className="home-category-card">
                <div className="category-photo-container">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="category-product-photo"
                    loading="lazy"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/images/catalogue/turning-tools.jpg';
                    }}
                  />
                </div>
                <div className="category-card-details">
                  <h3 className="category-card-name">{cat.name}</h3>
                  <p className="category-card-blurb">{cat.description}</p>
                  <Link
                    to={`/products/${cat.slug}`}
                    className="category-card-link"
                    aria-label={`Explore ${cat.name} products`}
                  >
                    <span>Explore Products</span>
                    <ChevronRightIcon width={14} height={14} stroke="currentColor" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE SP TOOLS — "WHY INDUSTRY TRUSTS SP TOOLS" */}
      <section className="why-trust-sp-section" aria-label="Why Industry Trusts SP Tools">
        <div className="wrap">
          <div className="home-section-header">
            <h2 className="section-main-heading">WHY INDUSTRY TRUSTS SP TOOLS</h2>
            <p className="section-sub-heading">
              Engineered for consistent metallurgy, calibrated tolerances, and dependable manufacturing support.
            </p>
          </div>

          <div className="trust-benefits-grid">
            {trustPillars.map((pillar, idx) => (
              <div key={idx} className="trust-benefit-card">
                <div className="benefit-icon-box">
                  {pillar.icon}
                </div>
                <h3 className="benefit-card-title">{pillar.title}</h3>
                <p className="benefit-card-desc">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED PRODUCTS SHOWCASE — "PRECISION TOOLS. PROVEN PERFORMANCE." */}
      <section className="featured-showcase-section" aria-label="Featured Tools">
        <div className="wrap">
          <div className="home-section-header">
            <h2 className="section-main-heading">PRECISION TOOLS. PROVEN PERFORMANCE.</h2>
            <p className="section-sub-heading">
              Selected high-demand tooling systems engineered for maximum productivity and component precision.
            </p>
          </div>

          <div className="featured-product-grid">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                sku={product.sku}
                categorySlug={product.categorySlug}
                application={product.application}
                productType={product.productType}
                image={product.image}
                shortDescription={product.shortDescription}
                specs={product.specs}
              />
            ))}
          </div>

          <div className="featured-showcase-cta">
            <Button to="/products" variant="steel" className="btn-lg">
              <span>View All Products</span>
              <ArrowRightIcon width={15} height={15} stroke="currentColor" />
            </Button>
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION SECTION */}
      <section className="home-cta-section" aria-label="Call to Action">
        <div className="wrap">
          <div className="home-cta-card">
            <div className="cta-text-content">
              <h2 className="cta-headline">LET'S FIND THE RIGHT TOOL FOR YOUR APPLICATION.</h2>
              <p className="cta-subtext">
                Connect with our team for reliable industrial tooling solutions.
              </p>
            </div>
            <div className="cta-buttons-cluster">
              <Button to="/contact" variant="primary" className="btn-lg">
                <span>CONTACT OUR TEAM</span>
                <ArrowRightIcon width={14} height={14} stroke="currentColor" />
              </Button>
              <Button to="/catalogue" variant="outline" className="btn-lg">
                <span>EXPLORE CATALOGUE</span>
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
