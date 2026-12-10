import Head from 'next/head';
import Navbar from '../navbar/page'; // Ensure the correct path
import Footer from '../footer/page'; // Ensure the correct path

const About = () => {
  return (
    <>
      <Head>
        <title>About - Dog Sitting</title>
      </Head>
      {/* Navbar */}
      <Navbar />
      {/* About Section */}
      <div className="about-section">
        <div className="content">
          <h2 className="about-title">About Dog-Sitting</h2>
          <div className="titles-container">
            <div className="title-box">
              <div className="box">
                <img src="/dogs/1dog.jpg" alt="About Dog Sitting" />
                <div className="description">
                  <h1>About Dog Sitting</h1>
                  <p>We are a platform that connects dog owners with trusted sitters.</p>
                </div>
              </div>
            </div>

            {/* Our Mission Box */}
            <div className="title-box">
              <div className="box">
                <img src="/dogs/2dogs.jpg" alt="Our Mission" />
                <div className="description">
                  <h2>Our Mission</h2>
                  <p>Our mission is to make pet care easier for dog owners.</p>
                </div>
              </div>
            </div>

            {/* Why Choose Us Box */}
            <div className="title-box">
              <div className="box">
                <img src="/dogs/cutedog.jpg" alt="Why Choose Us" />
                <div className="description">
                  <h3>Why Choose Us?</h3>
                  <ul>
                    <li>Professional sitters</li>
                    <li>Easy-to-use platform</li>
                    <li>Affordable prices</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Contact Us Box */}
            <div className="title-box">
              <div className="box">
                <img src="/dogs/dog-man.jpg" alt="Contact Us" />
                <div className="description">
                  <h4>Contact Us</h4>
                  <p>If you have any questions, feel free to reach out!</p>
                </div>
              </div>
            </div>
          </div>

          {/* End About Section */}
          <div className="end-about">
            <p>Welcome to Dog Sitting! We are here to connect dog owners with trusted sitters.</p>
            <p>We strive to make pet care easier for busy dog owners by providing reliable and caring sitters.</p>
            <button>Contact Us</button>
          </div>
        </div>
      </div>
      {/* Footer */}
      <Footer />
    </>
  );
};

export default About;
