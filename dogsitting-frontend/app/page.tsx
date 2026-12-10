"use client";
import Link from 'next/link';
import Head from 'next/head';
import { useState, useEffect } from 'react';
import Image from 'next/image';



const HomePage = () => {
  const quotes = [
    "The best therapist has fur and four legs.",
    "Dogs do speak, but only to those who know how to listen.",
    "Happiness is a warm puppy."
  ];

  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuoteIndex((prevIndex) => (prevIndex + 1) % quotes.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [quotes.length]);

  const qualities = [
    {
      icon: '/icons/foot-print.png',
      title: 'Experienced Sitters',
      description: 'Highly trained and experienced dog sitters.',
    },
    {
      icon: '/icons/foot-print.png',
      title: '24/7 Availability',
      description: 'Our service is available anytime you need it.',
    },
    {
      icon: '/icons/foot-print.png',
      title: 'Secure & Reliable',
      description: 'Your pet’s safety is our top priority.',
    },
    {
      icon: '/icons/foot-print.png',
      title: 'Affordable Pricing',
      description: 'Quality service at reasonable rates.',
    },
  ];

  return (
    <div className="main-container">
      <Head>
        <title>Dog-Sitting - Home</title>
      </Head>

      <div className="logo-navbar-container">
        <header className="logo-container">
          <img src="/Dog-sitting.png" alt="Dog-Sitting Logo" className="site-logo" />
        </header>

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
      </div>

   

      <section className="hero-section">
        <h1>Welcome to Dog-Sitting</h1>
      </section>

      <section className="quotes-section">
        <div className="quotes-box">
          <p className="quote-text">{quotes[currentQuoteIndex]}</p>
        </div>
      </section>

      <section className="qualities-section">
        <h2 className="section-title">Why Choose Dog-Sitting?</h2>
        <div className="qualities-container">
          {qualities.map((quality, index) => (
            <div key={index} className="quality-card">
              <Image src={quality.icon} alt={quality.title} width={70} height={70} className="quality-icon" />
              <h3>{quality.title}</h3>
              <p>{quality.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* New Section: Meet Local Sitters */}
      <section className="local-sitters-section">
        <h2 className="section-title">Meet Local Sitters Who Will Treat Your Pets Like Family</h2>
        <div className="local-sitters-content">
          <div className="steps-container">
          <div className="step">
  <h3>Discover</h3>
  <p>Find trusted sitters who match your pet’s needs with reviews from pet parents like you.</p>
</div>
<div className="step">
  <h3>Book</h3>
  <p>Select a sitter and schedule your pet’s care with ease.</p>
</div>
<div className="step">
  <h3>Enjoy</h3>
  <p>Stay connected with updates and ensure your pet receives the best care.</p>
</div>

          </div>
        </div>
      </section>

      {/* Open for Business Section */}
      <section className="open-for-business-section py-10 bg-[#f8f8f8] text-center">
  <h2 className="section-title text-3xl font-bold text-[#a97bad] mb-4">
    Join Our Community
  </h2>
  <p className="text-lg text-[#888888] mb-6">
    Looking for a reliable pet sitter? Sign up as a pet owner to browse available sitters.
    Want to offer your services? Join us as a pet sitter and connect with pet owners.
  </p>
  <div className="image-container mb-6">
    <img src="/dogs.jpg" alt="Dog Sitting"  className="w-full max-w-[300px] mx-auto" />
</div>
  {/* Update just this section in your open-for-business-section */}
<div className="buttons-container flex justify-center gap-4">
  <Link href="/login/owner">
    <button className="btn btn-primary">Find a Pet Sitter</button>
  </Link>
  <Link href="/login/sitter">  {/* Changed from /register/sitter to /login?role=sitter */}
    <button className="btn btn-secondary">Become a Pet Sitter</button>
  </Link>
</div>
</section>

      {/* Blog Section */}
      <section className="blog-section">
        <h2 className="section-title">Great Reads from Our Blog</h2>
        <p>It is all about tips, tricks, and news about pets.</p>

        <div className="blog-posts-container">
          <div className="blog-post">
            <Link href="/blog1">
              <h3>9 Tips to Find the Best Pet Sitter for Your First Time Pet Boarding</h3>
            </Link>
          </div>
          <div className="blog-post">
            <Link href="/blog2">
              <h3>Pet Sitting vs Pet Boarding: Which is Better for Your Dogs and Cats?</h3>
            </Link>
          </div>
          <div className="blog-post">
            <Link href="/blog3">
              <h3>Pet Hotel: Comparison Between Commercial and Home Boarding</h3>
            </Link>
          </div>
          <div className="blog-post">
            <Link href="/blog4">
              <h3>Pet Hotel vs. Home Boarding: Which Option is Best for Your Pet?</h3>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-left">
            <img src="/Dog-sitting.png" alt="Dog-Sitting Logo" className="footer-logo" />
            <p>Trusted pet sitters at your service. Your pets happiness is our priority!</p>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/services">Our Services</Link></li>
              <li><Link href="/policy">Our Policy</Link></li>
              <li><Link href="/contact-us">Contact Us</Link></li>
            </ul>
          </div>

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
    </div>
    
  );
};

export default HomePage;
