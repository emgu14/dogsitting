"use client";
import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="navbar">
      <ul className="navbar-list">
        <li className="navbar-item">
          <img src="/icons/home-page.png" alt="Home Icon" className="icon" />
          <Link href="/" className="navbar-link">Home</Link>
        </li>
        <li className="navbar-item">
          <img src="/icons/about-icon.png" alt="About Icon" className="icon" />
          <Link href="/about" className="navbar-link">About</Link>
        </li>
        <li className="navbar-item">
          <img src="/icons/our-services-icon.png" alt="Services Icon" className="icon" />
          <Link href="/services" className="navbar-link">Our Services</Link>
        </li>
        <li className="navbar-item">
          <img src="/icons/policy.png" alt="Policy Icon" className="icon" />
          <Link href="/policy" className="navbar-link">Our Policy</Link>
        </li>
        <li className="navbar-item">
          <img src="/icons/relax.png" alt="Policy Icon" className="icon" />
          <Link href="/contact-us" className="navbar-link">Contact Us</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
