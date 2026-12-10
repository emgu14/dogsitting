import Navbar from "../navbar/page";
import Footer from '../footer/page';

const Blog1 = () => {
  return (
    <div className="blog-page-container">
      {/* Include Navbar */}
      <Navbar />

      {/* Main Content for the Blog */}
      <div className="blog-content-container">
        <h1 className="blog-title">9 Tips to Find the Best Pet Sitter for Your First Time Pet Boarding</h1>
        
        <div className="blog-introduction">
          <p>
            Choosing the right pet sitter is crucial when you are away from your furry friend. You want to make sure that
            your pet is in safe hands, getting the care they deserve. Here are nine tips to help you find the perfect pet
            sitter for your first-time pet boarding experience.
          </p>
        </div>
        
        <div className="blog-section">
          <h2>1. Look for Experience and Qualifications</h2>
          <p>
            Pet sitters with experience and proper qualifications are more likely to know how to handle various pet behaviors
            and ensure your pet&apos;safety. Look for certifications and testimonials from other pet owners.
          </p>
        </div>

        <div className="blog-section">
          <h2>2. Meet the Pet Sitter in Person</h2>
          <p>
            It is essential to meet the sitter before booking to ensure they are a good fit for your pet. Observe how they
            interact with your pet and if your pet feels comfortable around them.
          </p>
        </div>

        {/* More sections as needed */}
        
        <div className="blog-section">
          <h2>9. Ensure Clear Communication</h2>
          <p>
            Clear communication with your pet sitter is key. Discuss all details beforehand, such as feeding schedules,
            medication needs, and emergency contacts, so you can relax knowing everything is taken care of.
          </p>
        </div>
      </div>

      {/* Include Footer */}
      <Footer />
    </div>
  );
};

export default Blog1;
