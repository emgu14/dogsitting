"use client";

import Head from "next/head";
import Navbar from "../navbar/page";
import Footer from "../footer/page";

const Services = () => {
  return (
    <>
      <Head>
        <title>Our Services - Dog Sitting</title>
      </Head>

      {/* Navbar */}
      <Navbar />

      {/* Services Section */}
      <section className="services-section">
        <h2 className="about-title">Our Services</h2>
        <div className="titles-container">
          {/* Pet Sitting */}
          <div className="title-box">
            <div className="box">
              <img src="/services/pet-sitting.jpg" alt="Pet Sitting" />
              <div className="description">
                <h3>Pet Sitting</h3>
                <p>We provide professional pet sitters who will care for your pets while you are away.</p>
              </div>
            </div>
          </div>

          {/* Dog Walking */}
          <div className="title-box">
            <div className="box">
              <img src="/services/walking.jpg" alt="Dog Walking" />
              <div className="description">
                <h3>Dog Walking</h3>
                <p>Our sitters will take your dog for a walk, ensuring they get the exercise they need.</p>
              </div>
            </div>
          </div>

          {/* Pet Grooming */}
          <div className="title-box">
            <div className="box">
              <img src="/services/grooming.jpg" alt="Pet Grooming" />
              <div className="description">
                <h3>Pet Grooming</h3>
                <p>We offer pet grooming services to keep your dog clean and well-groomed.</p>
              </div>
            </div>
          </div>

          {/* Training */}
          <div className="title-box">
            <div className="box">
              <img src="/services/trainig.jpg" alt="Training" />
              <div className="description">
                <h3>Training</h3>
                <p>Professional trainers will help with obedience training for your dog.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </>
  );
};

export default Services;
