import React, { useState } from 'react';

export default function DealerEnquiryForm() {
  const [formData, setFormData] = useState({
    companyName: '',
    contactPerson: '',
    phone: '',
    email: '',
    cityState: '',
    businessType: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    if (errorMessage) setErrorMessage('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Required fields validation
    if (
      !formData.companyName.trim() ||
      !formData.contactPerson.trim() ||
      !formData.phone.trim() ||
      !formData.email.trim() ||
      !formData.cityState.trim() ||
      !formData.businessType
    ) {
      setErrorMessage('Please fill in all required fields indicated by *.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);

    // Ready for backend integration (e.g. CRM webhook, EmailJS, or Node API)
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({
        companyName: '',
        contactPerson: '',
        phone: '',
        email: '',
        cityState: '',
        businessType: '',
        message: ''
      });
    }, 600);
  };

  return (
    <div className="form-card">
      <div className="kicker" style={{ color: 'var(--blue-mid)', fontFamily: "'Oswald', sans-serif", fontSize: '13.5px', letterSpacing: '2px', fontWeight: 500 }}>
        DEALER APPLICATION
      </div>
      <h2 style={{ fontSize: '28px', color: 'var(--ink)', margin: '6px 0 20px' }}>
        Dealer Enquiry Form
      </h2>

      {submitted && (
        <div id="dealerSuccess" className="form-success-msg" style={{ display: 'block' }}>
          <strong>Application Received!</strong> Thank you for your interest in joining the SP TOOLS dealer network. In production, this application routes to our sales management team at <em>sptools531@gmail.com</em> for review within 24 hours.
          <div style={{ marginTop: '10px' }}>
            <button
              type="button"
              className="btn btn-steel"
              style={{ padding: '6px 14px', fontSize: '13px' }}
              onClick={() => setSubmitted(false)}
            >
              Submit Another Application
            </button>
          </div>
        </div>
      )}

      {errorMessage && (
        <div style={{ background: '#FFEBEE', border: '1px solid #FFCDD2', color: '#C62828', padding: '12px 16px', borderRadius: '4px', marginBottom: '20px', fontSize: '14px' }}>
          {errorMessage}
        </div>
      )}

      <form id="dealerForm" onSubmit={handleSubmit} noValidate>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="companyName">Business / Company Name *</label>
            <input
              type="text"
              id="companyName"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              className="form-control"
              placeholder="e.g. Acme Tool Supplies"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="contactPerson">Contact Person *</label>
            <input
              type="text"
              id="contactPerson"
              name="contactPerson"
              value={formData.contactPerson}
              onChange={handleChange}
              className="form-control"
              placeholder="Your Full Name"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="dealerPhone">Phone Number *</label>
            <input
              type="tel"
              id="dealerPhone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="form-control"
              placeholder="+91 98765 43210"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="dealerEmail">Email Address *</label>
            <input
              type="email"
              id="dealerEmail"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="form-control"
              placeholder="sales@yourbusiness.com"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="cityState">City & State *</label>
            <input
              type="text"
              id="cityState"
              name="cityState"
              value={formData.cityState}
              onChange={handleChange}
              className="form-control"
              placeholder="e.g. Madurai, Tamil Nadu"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="businessType">Business Type *</label>
            <select
              id="businessType"
              name="businessType"
              value={formData.businessType}
              onChange={handleChange}
              className="form-control"
              required
            >
              <option value="" disabled>Select Business Type</option>
              <option value="Hardware Store / Retailer">Hardware Store / Retailer</option>
              <option value="Automotive Parts Distributor">Automotive Parts Distributor</option>
              <option value="Industrial Tool Wholesaler">Industrial Tool Wholesaler</option>
              <option value="Fleet / Workshop Procurement">Fleet / Workshop Procurement</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="dealerMessage">Products of Interest / Estimated Monthly Volume</label>
          <textarea
            id="dealerMessage"
            name="message"
            value={formData.message}
            onChange={handleChange}
            className="form-control"
            placeholder="Tell us about the tool categories you wish to stock (Sockets, Spanners, Pliers, Screwdrivers, etc.) and your distribution area."
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          style={{ width: '100%', justifyContent: 'center' }}
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Submitting Application...' : 'Submit Dealer Application →'}
        </button>
      </form>
    </div>
  );
}
