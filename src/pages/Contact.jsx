import React from 'react';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import ContactForm from '../components/ContactForm';
import FeaturesStrip from '../components/FeaturesStrip';
import { LocationIcon, PhoneIcon, MailIcon, ClockIcon } from '../components/ToolIcons';

export default function Contact() {
  return (
    <>
      <SEO
        title="Contact Us — SP TOOLS Coimbatore"
        description="Contact SP Tools in Coimbatore for precision hand tools, distributor inquiries, technical support, and catalog requests. Call +91 90925 31531."
      />

      {/* Page Header */}
      <PageHeader
        kicker="GET IN TOUCH"
        title="Contact SP TOOLS"
        subtitle="Have questions regarding product lines, order fulfillment, specifications, or dealer support? Our Coimbatore headquarters team is here to assist you."
      />

      {/* Contact Grid & Form Section */}
      <section className="form-section">
        <div className="wrap">
          <div className="form-layout-grid">
            {/* Form Card */}
            <ContactForm />

            {/* Sidebar / Contact Details */}
            <div className="sidebar-card">
              <h3>Factory & Office Address</h3>
              <p>
                You are welcome to visit our facility in Coimbatore or reach out through our dedicated communication channels.
              </p>

              <ul className="contact-quick-list">
                <li>
                  <LocationIcon stroke="var(--blue-mid)" />
                  <div>
                    <strong>SP TOOLS</strong><br />
                    13, Main Cross Street, 1st Railway Lane,<br />
                    Chekkan Thottam, Laxmipuram,<br />
                    Ganapathy, Coimbatore – 641006,<br />
                    Tamil Nadu, India
                  </div>
                </li>
                <li>
                  <PhoneIcon stroke="var(--blue-mid)" width={20} height={20} />
                  <div>
                    <strong>Direct Phone Lines:</strong><br />
                    <a href="tel:+919092531531" style={{ color: 'var(--blue-mid)', fontWeight: 500 }}>
                      +91 90925 31531
                    </a><br />
                    <a href="tel:+919087000531" style={{ color: 'var(--blue-mid)', fontWeight: 500 }}>
                      +91 90870 00531
                    </a>
                  </div>
                </li>
                <li>
                  <MailIcon stroke="var(--blue-mid)" width={20} height={20} />
                  <div>
                    <strong>Email Support:</strong><br />
                    <a href="mailto:sptools531@gmail.com" style={{ color: 'var(--blue-mid)', fontWeight: 500 }}>
                      sptools531@gmail.com
                    </a>
                  </div>
                </li>
                <li>
                  <ClockIcon stroke="var(--blue-mid)" width={20} height={20} />
                  <div>
                    <strong>Operating Hours:</strong><br />
                    Monday – Saturday: 9:00 AM – 7:00 PM<br />
                    Sunday: Closed
                  </div>
                </li>
              </ul>

              <div style={{ marginTop: '28px', paddingTop: '20px', borderTop: '1px solid var(--steel-line)' }}>
                <strong style={{ display: 'block', fontSize: '14px', color: 'var(--ink)', marginBottom: '10px' }}>
                  Follow SP TOOLS Online:
                </strong>
                <div className="socials" style={{ display: 'flex', gap: '12px' }}>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      border: '1px solid var(--steel-line)',
                      background: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--blue-deep)" strokeWidth="2">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      border: '1px solid var(--steel-line)',
                      background: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--blue-deep)" strokeWidth="2">
                      <rect x="2" y="2" width="20" height="20" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" />
                    </svg>
                  </a>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      border: '1px solid var(--steel-line)',
                      background: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--blue-deep)" strokeWidth="2">
                      <rect x="2" y="5" width="20" height="14" rx="3" />
                      <path d="M10 9.5v5l5-2.5z" fill="var(--blue-deep)" stroke="none" />
                    </svg>
                  </a>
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
