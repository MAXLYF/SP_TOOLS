import React from 'react';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import FeaturesStrip from '../components/FeaturesStrip';
import Breadcrumb from '../components/Breadcrumb';
import { ArrowRightIcon } from '../components/ToolIcons';

export default function About() {
  const breadcrumbItems = [{ label: 'About Us' }];

  return (
    <>
      <SEO
        title="About CARBRIX — SP TOOLS Precision Industrial Tooling"
        description="Established in 2014, CARBRIX operates in the industrial metal cutting tools segment with a vision to provide the best technical solutions for various machining applications."
      />

      <Breadcrumb items={breadcrumbItems} />

      <PageHeader
        kicker="ABOUT CARBRIX • EST. 2014"
        title="ABOUT CARBRIX"
        subtitle="Operating in the industrial metal cutting tools segment with a vision to provide the best technical solutions for various machining applications."
      />

      {/* Company Overview, Vision & Commitment */}
      <section className="about-heritage-section">
        <div className="wrap">
          <div className="heritage-grid">
            <div className="heritage-copy">
              <div className="kicker-badge">OUR COMPANY</div>
              <h2>Industrial Metal Cutting Tool Solutions Since 2014</h2>
              <p>
                CARBRIX was established in 2014 and operates in the industrial metal cutting tools segment.
              </p>

              <div style={{ marginTop: '28px' }}>
                <div className="kicker-badge">OUR VISION</div>
                <h3 style={{ marginTop: '8px', marginBottom: '10px' }}>
                  Reliable &amp; Efficient Machining Performance
                </h3>
                <p>
                  Our vision is to provide the best technical solutions for various types of machining applications, helping industries achieve reliable and efficient machining performance.
                </p>
              </div>

              <div style={{ marginTop: '28px' }}>
                <div className="kicker-badge">OUR COMMITMENT</div>
                <h3 style={{ marginTop: '8px', marginBottom: '10px' }}>
                  Seamless Sales &amp; After-Sales Service
                </h3>
                <p>
                  CARBRIX is committed to providing smooth sales and after-sales services through its highly qualified team of engineers and dedicated back-office staff.
                </p>
              </div>

              <div className="heritage-stats-row">
                <div className="h-stat">
                  <strong>2014</strong>
                  <span>Established Year</span>
                </div>
                <div className="h-stat">
                  <strong>150+</strong>
                  <span>Active Industrial SKUs</span>
                </div>
                <div className="h-stat">
                  <strong>500+</strong>
                  <span>Dealers Across India</span>
                </div>
              </div>
            </div>

            <div className="heritage-card-box">
              <div
                style={{
                  borderRadius: '10px',
                  overflow: 'hidden',
                  marginBottom: '20px',
                  border: '1px solid rgba(56, 189, 248, 0.2)'
                }}
              >
                <img
                  src="/images/catalogue/milling-tools.jpg"
                  alt="CARBRIX Precision Industrial Cutting Tools"
                  style={{ width: '100%', height: '220px', objectFit: 'cover', display: 'block' }}
                />
              </div>

              <div className="heritage-card-header">
                <div>
                  <strong>CARBRIX / SP TOOLS Head Office</strong>
                  <span>Ram Nagar, Coimbatore – 641 009, India</span>
                </div>
              </div>

              <div className="heritage-pillars-list">
                <div className="h-pillar-item">
                  <span className="bullet-point">—</span>
                  <div>
                    <strong>Our Company:</strong>
                    <span>Established in 2014 in the industrial metal cutting tools segment</span>
                  </div>
                </div>

                <div className="h-pillar-item">
                  <span className="bullet-point">—</span>
                  <div>
                    <strong>Our Vision:</strong>
                    <span>Best technical solutions for various machining applications</span>
                  </div>
                </div>

                <div className="h-pillar-item">
                  <span className="bullet-point">—</span>
                  <div>
                    <strong>Our Commitment:</strong>
                    <span>Smooth sales and after-sales services by qualified engineers and back-office staff</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B2B Dealer Network Section */}
      <section className="about-distribution-section">
        <div className="wrap">
          <div className="distribution-card">
            <div className="dist-copy">
              <div className="kicker-badge light">PARTNER WITH US</div>
              <h2>Expanding Pan-India Distribution Network</h2>
              <p>
                SP TOOLS and CARBRIX partner with established industrial hardware stockists, machine tool dealers, automotive distributors, and mill store suppliers. We provide robust dealer margins, localized inventory buffer, technical catalogues, and promotional marketing collateral.
              </p>
              <div className="dist-buttons">
                <Button to="/dealer-enquiry" variant="primary">
                  <span>Apply for Dealer Terms</span>
                  <ArrowRightIcon width={14} height={14} />
                </Button>
                <Button to="/catalogue" variant="outline">
                  <span>View Master Catalogue</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Features Strip */}
      <FeaturesStrip />
    </>
  );
}
