import React, { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    subject: '',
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

    // Client-side validation
    if (!formData.fullName.trim() || !formData.phone.trim() || !formData.email.trim() || !formData.subject.trim() || !formData.message.trim()) {
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    // Basic email pattern check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);

    // Frontend validation successful
    // Ready for backend integration (e.g. EmailJS, Formspree, or custom REST endpoint)
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({
        fullName: '',
        phone: '',
        email: '',
        subject: '',
        message: ''
      });
    }, 600);
  };

  return (
    <div className="form-card">
      <div className="kicker" style={{ color: 'var(--blue-mid)', fontFamily: "'Oswald', sans-serif", fontSize: '13.5px', letterSpacing: '2px', fontWeight: 500 }}>
        SEND A MESSAGE
      </div>
      <h2 style={{ fontSize: '28px', color: 'var(--ink)', margin: '6px 0 20px' }}>
        We're Here to Help
      </h2>

      {submitted && (
        <div id="contactSuccess" className="form-success-msg" style={{ display: 'block' }}>
          <strong>Message Validated!</strong> Thank you for contacting SP TOOLS. In a production deployment with backend email integration, this enquiry will be delivered directly to <em>sptools531@gmail.com</em>.
          <div style={{ marginTop: '8px' }}>
            <button
              type="button"
              className="btn btn-steel"
              style={{ padding: '6px 14px', fontSize: '13px' }}
              onClick={() => setSubmitted(false)}
            >
              Send Another Message
            </button>
          </div>
        </div>
      )}

      {errorMessage && (
        <div style={{ background: '#FFEBEE', border: '1px solid #FFCDD2', color: '#C62828', padding: '12px 16px', borderRadius: '4px', marginBottom: '20px', fontSize: '14px' }}>
          {errorMessage}
        </div>
      )}

      <form id="contactForm" onSubmit={handleSubmit} noValidate>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="fullName">Your Name *</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className="form-control"
              placeholder="e.g. Ramesh Kumar"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="contactPhone">Phone Number *</label>
            <input
              type="tel"
              id="contactPhone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="form-control"
              placeholder="+91 98765 43210"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="contactEmail">Email Address *</label>
            <input
              type="email"
              id="contactEmail"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="form-control"
              placeholder="ramesh@example.com"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="contactSubject">Subject *</label>
            <input
              type="text"
              id="contactSubject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className="form-control"
              placeholder="Product Query / Order Info"
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="contactMessage">Message / Requirement Details *</label>
          <textarea
            id="contactMessage"
            name="message"
            value={formData.message}
            onChange={handleChange}
            className="form-control"
            placeholder="Write your message, tool requirement, or question here..."
            required
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          style={{ width: '100%', justifyContent: 'center' }}
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Sending...' : 'Send Message →'}
        </button>
      </form>
    </div>
  );
}
