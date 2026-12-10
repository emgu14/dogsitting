'use client';

import React, { useState } from 'react';

const ContactPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !email || !message) {
      alert('Please fill in all fields.');
      return;
    }

    // Simulate form submission (e.g., sending data to a backend)
    setIsSubmitted(true);
  };

  return (
    <div className="contact-container">
      {!isSubmitted ? (
        <form onSubmit={handleSubmit} className="contact-form">
          <h1>Contact the dog sitter </h1>
          <label>
            Name:
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="input-field"
            />
          </label>
          <label>
            Email:
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="input-field"
            />
          </label>
          <label>
            Message:
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              className="textarea-field"
            />
          </label>
          <button type="submit" className="submit-button">Send Message</button>
        </form>
      ) : (
        <div className="thank-you-message">
          <h1>Thank You for Contacting Us!</h1>
          <p>We will get back to you shortly.</p>
        </div>
      )}
    </div>
  );
};

export default ContactPage;
