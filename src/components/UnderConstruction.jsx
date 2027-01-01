import React from 'react';
import SEO from './SEO';
import Breadcrumb from './Breadcrumb';
import Button from './Button';
import FeaturesStrip from './FeaturesStrip';
import { ArrowRightIcon } from './ToolIcons';

export default function UnderConstruction({
  seoTitle = 'Under Construction — CARBRIX | SP TOOLS',
  breadcrumbItems = [{ label: 'Under Construction' }],
  kicker = 'UNDER CONSTRUCTION',
  title = 'Product Details Coming Soon!',
  message = 'We are currently working on this section. Detailed product information will be available soon.',
  buttonLabel = 'Back to Products',
  buttonTo = '/products'
}) {
  return (
    <>
      <SEO title={seoTitle} description={message} />
      <Breadcrumb items={breadcrumbItems} />

      <section
        style={{
          padding: '88px 0',
          background: 'linear-gradient(180deg, #0b1628 0%, #0f1f38 100%)',
          color: '#f8fafc',
          borderTop: '1px solid rgba(56, 189, 248, 0.14)',
          borderBottom: '1px solid rgba(56, 189, 248, 0.14)'
        }}
      >
        <div className="wrap" style={{ maxWidth: '720px', textAlign: 'center' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 14px',
              borderRadius: '999px',
              border: '1px solid rgba(56, 189, 248, 0.35)',
              background: 'rgba(2, 132, 199, 0.14)',
              color: '#38bdf8',
              fontSize: '0.78rem',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: '20px'
            }}
          >
            <span
              style={{
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                background: '#38bdf8',
                display: 'inline-block'
              }}
            />
            <span>{kicker}</span>
          </div>

          <h1
            style={{
              fontSize: 'clamp(1.85rem, 4vw, 2.75rem)',
              fontWeight: 800,
              lineHeight: 1.15,
              margin: '0 0 18px',
              color: '#ffffff'
            }}
          >
            {title}
          </h1>

          <p
            style={{
              fontSize: '1.06rem',
              lineHeight: 1.7,
              color: '#cbd5e1',
              margin: '0 auto 32px',
              maxWidth: '560px'
            }}
          >
            {message}
          </p>

          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Button to={buttonTo} variant="primary" className="btn-lg">
              <span>{buttonLabel}</span>
              <ArrowRightIcon width={16} height={16} stroke="currentColor" />
            </Button>
          </div>
        </div>
      </section>

      <FeaturesStrip />
    </>
  );
}
