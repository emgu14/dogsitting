"use client";
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Left Section: Logo and Description */}
        <div className="footer-left">
          <img src="/Dog-sitting.png" alt="Dog-Sitting Logo" className="footer-logo" />
          <p>Trusted pet sitters at your service. Your pets happiness is our priority!</p>
        </div>

        {/* Center Section: Quick Links */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/services">Our Services</Link></li>
            <li><Link href="/policy">Our Policy</Link></li>
            <li><Link href="/contact-us">Contact Us</Link></li>
          </ul>
        </div>

        {/* Right Section: Social Media Links */}
        <div className="footer-social">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <Link href="https://facebook.com" className="social-icon">Facebook</Link>
            <Link href="https://instagram.com" className="social-icon">Instagram</Link>
            <Link href="https://twitter.com" className="social-icon">Twitter</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
