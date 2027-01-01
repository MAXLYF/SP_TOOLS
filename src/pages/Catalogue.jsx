import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import FeaturesStrip from '../components/FeaturesStrip';
import Breadcrumb from '../components/Breadcrumb';
import { productCategories } from '../data/products';

export default function Catalogue() {
  const [requestSubmitted, setRequestSubmitted] = useState(false);
  const [reqForm, setReqForm] = useState({
    name: '',
    firm: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    state: ''
  });

  const breadcrumbItems = [{ label: 'Catalogue' }];

  const catalogueGallery = [
    {
      id: 'turning',
      title: 'Precision Turning Inserts & Holders',
      caption: 'MWLNR 2525 M08 tool holder with TiN-coated WNMG carbide insert for precision external turning & facing.',
      category: 'Turning Tools',
      image: '/images/catalogue/turning-tools.jpg',
      tag: 'ISO Standard'
    },
    {
      id: 'grooving',
      title: 'Heavy Duty Grooving Blade',
      caption: 'GHIR 20-3 precision cut-off & deep parting blade with indexable TiN insert for high-load parting.',
      category: 'Grooving & Parting',
      image: '/images/catalogue/grooving-parting-tools.jpg',
      tag: 'Deep Grooving'
    },
    {
      id: 'milling',
      title: 'High-Feed Face Milling Cutters',
      caption: '100mm 12-flute indexable shell mill with APMT1604 carbide inserts for rapid metal removal.',
      category: 'Milling Tools',
      image: '/images/catalogue/milling-tools.jpg',
      tag: 'CNC Face Mill'
    },
    {
      id: 'drilling',
      title: 'Hole Making & Indexable U-Drills',
      caption: 'High-penetration indexable drill body & solid carbide spiral drill with internal through-coolant.',
      category: 'Hole Making / Drilling',
      image: '/images/catalogue/drilling-tools.jpg',
      tag: 'Through-Coolant'
    },
    {
      id: 'holders',
      title: 'BT40 & HSK CNC Tool Holders',
      caption: 'Precision balanced ER collet chucks certified to G2.5 at 25,000 RPM for CNC machining centers.',
      category: 'Tool Holders',
      image: '/images/catalogue/tool-holders.jpg',
      tag: 'Balanced G2.5'
    },
    {
      id: 'inserts',
      title: 'Precision Carbide Inserts',
      caption: 'Multi-layer TiN, AlTiN and Bronze PVD coated CNMG, TNMG, and WNMG indexable geometries.',
      category: 'Carbide Inserts',
      image: '/images/catalogue/carbide-inserts.jpg',
      tag: 'PVD / CVD Coated'
    }
  ];

  const handleRequestSubmit = (e) => {
    e.preventDefault();
    setRequestSubmitted(true);
  };

  return (
    <>
      <SEO
        title="Official Product Catalogue — SP TOOLS"
        description="Official SP TOOLS master product catalogue. Browse complete specifications, dimensions, piece counts, and SKU numbers across all 12 industrial tooling categories."
      />

      <Breadcrumb items={breadcrumbItems} />

      <PageHeader
        kicker="OFFICIAL TECHNICAL DOCUMENTATION"
        title="SP TOOLS Master Product Catalogue"
        subtitle="Access the complete 2026 technical reference. Browse specifications, piece counts, dimensional diagrams, and part numbers for all 150+ industrial tools across our 12 product categories."
      />

      {/* Main Catalogue Section */}
      <section className="catalogue-main-section">
        <div className="wrap">
          {/* Top Actions & Summary Card */}
          <div className="catalogue-overview-banner">
            <div className="doc-details">
              <h2>Official SP TOOLS Industrial Catalogue (2026 Edition)</h2>
              <p>
                Published by SP TOOLS Engineering Division, Coimbatore. Comprehensive tooling reference & engineering specifications.
              </p>
              <div className="doc-badges-row">
                <span className="doc-badge">PDF Format</span>
                <span className="doc-badge">12 Complete Categories</span>
                <span className="doc-badge">Full Specification Tables</span>
                <span className="doc-badge">ISO / DIN Standards</span>
              </div>
            </div>
          </div>

          {/* Product Tooling Photo Gallery Grid */}
          <div className="catalogue-gallery-section">
            <div className="gallery-header">
              <div className="kicker-badge">TOOLING VISUAL REFERENCE</div>
              <h3 className="gallery-title">Industrial Cutting Tools & Machine Systems</h3>
              <p className="gallery-subtitle">
                High-definition photography of our core CNC tooling systems, indexable toolholders, and carbide insert geometries.
              </p>
            </div>

            <div className="catalogue-gallery-grid">
              {catalogueGallery.map((item) => (
                <Link
                  key={item.id}
                  to="/catalogue/under-construction"
                  className="gallery-photo-card"
                  style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
                >
                  <div className="gallery-image-wrapper">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="gallery-tool-img"
                      loading="lazy"
                    />
                    <div className="gallery-tag-pill">{item.tag}</div>
                  </div>
                  <div className="gallery-card-content">
                    <span className="gallery-category-kicker">{item.category}</span>
                    <h4 className="gallery-card-title">{item.title}</h4>
                    <p className="gallery-card-caption">{item.caption}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Catalogue Index & Category Directory Table */}
          <div className="catalogue-index-section">
            <div className="index-header">
              <h3>Catalogue Table of Contents & Category Directory</h3>
              <p>Quickly locate the section you need across our 12 product lines:</p>
            </div>

            <div className="index-grid">
              {productCategories.map((cat, idx) => (
                <div key={cat.id} className="index-card">
                  <div className="index-card-top">
                    <span className="index-num">SEC {String(idx + 1).padStart(2, '0')}</span>
                    <span className="index-group">{cat.group === 'cutting' ? 'Machining' : 'Workshop'}</span>
                  </div>
                  <div className="index-card-body">
                    <div>
                      <h4 className="index-title">{cat.name}</h4>
                      <p className="index-sub">{cat.tagline}</p>
                    </div>
                  </div>
                  <div className="index-footer">
                    <Link
                      to="/catalogue/under-construction"
                      className="index-link"
                    >
                      <span>Browse Section Online →</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Request Printed Physical Catalogue Form */}
          <div className="request-catalogue-box">
            <div className="request-copy">
              <h3>Request a Printed Physical Copy</h3>
              <p>
                Are you an authorized industrial dealer, procurement manager, or educational workshop? We can ship a heavy spiral-bound printed master catalogue directly to your commercial address in India.
              </p>
              <div className="request-points">
                <div><span className="bullet-point">—</span> Free for verified trade dealers & machine shops</div>
                <div><span className="bullet-point">—</span> Dispatched via speed courier from Coimbatore</div>
              </div>
            </div>

            <div className="request-form-col">
              {requestSubmitted ? (
                <div className="request-success">
                  <div className="success-badge-wrap">✓</div>
                  <h4>Catalogue Request Received!</h4>
                  <p>
                    Thank you, <strong>{reqForm.name}</strong>. Your physical catalogue request for <strong>{reqForm.firm || 'your firm'}</strong> has been registered. Our dispatch desk will verify your address and send tracking details to {reqForm.phone || reqForm.email}.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleRequestSubmit} className="request-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="reqName">Contact Name *</label>
                      <input
                        id="reqName"
                        type="text"
                        required
                        placeholder="Your full name"
                        value={reqForm.name}
                        onChange={(e) => setReqForm({ ...reqForm, name: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="reqFirm">Company / Firm Name *</label>
                      <input
                        id="reqFirm"
                        type="text"
                        required
                        placeholder="Company name"
                        value={reqForm.firm}
                        onChange={(e) => setReqForm({ ...reqForm, firm: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="reqPhone">Phone Number *</label>
                      <input
                        id="reqPhone"
                        type="tel"
                        required
                        placeholder="10-digit mobile"
                        value={reqForm.phone}
                        onChange={(e) => setReqForm({ ...reqForm, phone: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="reqEmail">Email Address *</label>
                      <input
                        id="reqEmail"
                        type="email"
                        required
                        placeholder="name@company.com"
                        value={reqForm.email}
                        onChange={(e) => setReqForm({ ...reqForm, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="reqAddress">Shipping Address (With Pin Code) *</label>
                    <textarea
                      id="reqAddress"
                      rows="2"
                      required
                      placeholder="Street, Industrial Area, City, State, PIN"
                      value={reqForm.address}
                      onChange={(e) => setReqForm({ ...reqForm, address: e.target.value })}
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    Request Printed Copy Via Courier →
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Global Features Strip */}
      <FeaturesStrip />
    </>
  );
}
