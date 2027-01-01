import React from 'react';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import DealerEnquiryForm from '../components/DealerEnquiryForm';
import FeaturesStrip from '../components/FeaturesStrip';
export default function DealerEnquiry() {
  return (
    <>
      <SEO
        title="Dealer Enquiry — Partner with SP TOOLS"
        description="Become an authorized SP Tools dealer or distributor. Partner with a trusted Coimbatore hand tool manufacturer with high margins and reliable supply."
      />

      {/* Page Header */}
      <PageHeader
        kicker="PARTNERSHIP OPPORTUNITIES"
        title="Become an Authorized SP TOOLS Dealer"
        subtitle="Join our nationwide network of 500+ dealers and distributors. Grow your business with industry-trusted hand tools, healthy margins, and factory-direct support."
      />

      {/* Dealer Form & Info Section */}
      <section className="form-section">
        <div className="wrap">
          <div className="form-layout-grid">
            {/* Form Card */}
            <DealerEnquiryForm />

            {/* Sidebar / Benefits */}
            <div className="sidebar-card">
              <h3>Why Partner With SP TOOLS?</h3>
              <p>
                We work directly with retail partners and regional wholesalers to build long-term, mutually profitable partnerships.
              </p>

              <ul className="contact-quick-list">
                <li>
                  <span className="bullet-point">—</span>
                  <span>
                    <strong>Healthy Margins:</strong> Competitive wholesale price tiers with volume discount rebates.
                  </span>
                </li>
                <li>
                  <span className="bullet-point">—</span>
                  <span>
                    <strong>Priority Dispatch:</strong> Fast fulfillment from Coimbatore hub across Tamil Nadu, Kerala, Karnataka & South India.
                  </span>
                </li>
                <li>
                  <span className="bullet-point">—</span>
                  <span>
                    <strong>150+ In-Stock SKUs:</strong> Never turn a customer away with our steady stock availability.
                  </span>
                </li>
                <li>
                  <span className="bullet-point">—</span>
                  <span>
                    <strong>Dedicated Account Manager:</strong> Direct phone & WhatsApp line for instant quotes and logistics tracking.
                  </span>
                </li>
              </ul>

              <div style={{ marginTop: '32px', paddingTop: '24px', borderTop: '1px solid var(--steel-line)' }}>
                <strong style={{ display: 'block', fontSize: '14px', color: 'var(--ink)', marginBottom: '6px' }}>
                  Prefer to speak directly?
                </strong>
                <div style={{ color: 'var(--blue-mid)', fontWeight: 600, fontSize: '16px' }}>
                  <a href="tel:+919092531531" style={{ color: 'inherit' }}>
                    +91 90925 31531
                  </a>{' '}
                  /{' '}
                  <a href="tel:+919087000531" style={{ color: 'inherit' }}>
                    90870 00531
                  </a>
                </div>
                <div style={{ fontSize: '13px', color: 'var(--ink-soft)', marginTop: '4px' }}>
                  Mon – Sat: 9:00 AM – 7:00 PM
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features strip */}
      <FeaturesStrip />
    </>
  );
}
