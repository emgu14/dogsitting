"use client";

import Head from "next/head";
import Navbar from "../navbar/page";
import Footer from "../footer/page";

const Policy = () => {
  return (
    <>
      <Head>
        <title>Our Policy - Dog Sitting</title>
      </Head>

      {/* Navbar */}
      <Navbar />

      {/* Policy Section */}
      <section className="policy-section">
        <h2 className="policy-title">Our Policy</h2>
        <div className="titles-container">
          {/* Privacy Policy */}
          <div className="title-box">
            <div className="box">
              <img src="/policy/privacy.jpg" alt="Privacy Policy" />
              <div className="description">
                <h3>Privacy Policy</h3>
                <p>Your privacy is important to us. We collect and use information only as necessary to provide our services.</p>
              </div>
            </div>
          </div>

          {/* Terms of Service */}
          <div className="title-box">
            <div className="box">
              <img src="/policy/terms.jpg" alt="Terms of Service" />
              <div className="description">
                <h3>Terms of Service</h3>
                <p>By using our platform, you agree to the terms and conditions outlined in this policy.</p>
              </div>
            </div>
          </div>

          {/* Cancellation Policy */}
          <div className="title-box">
            <div className="box">
              <img src="/policy/cancelled.jpg" alt="Cancellation Policy" />
              <div className="description">
                <h3>Cancellation Policy</h3>
                <p>If you need to cancel a booking, please do so at least 24 hours in advance to avoid penalties.</p>
              </div>
            </div>
          </div>

          {/* Refund Policy */}
          <div className="title-box">
            <div className="box">
              <img src="/policy/refund.jpg" alt="Refund Policy" />
              <div className="description">
                <h3>Refund Policy</h3>
                <p>If your booking is canceled according to our policy, a refund will be processed in a timely manner.</p>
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

export default Policy;
