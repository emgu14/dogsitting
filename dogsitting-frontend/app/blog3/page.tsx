import Head from "next/head";
import Navbar from "../navbar/page";
import Footer from '../footer/page';

const Blog3 = () => {
  return (
    <div className="blog-page-container">
      <Head>
        <title>5 Essential Things to Consider When Hiring a Dog Sitter</title>
        <meta name="description" content="Explore the key factors to consider when hiring a dog sitter for your furry friend." />
      </Head>

      {/* Include Navbar */}
      <Navbar />

      {/* Main Content for the Blog */}
      <div className="blog-content-container">
        <h1 className="blog-title">5 Essential Things to Consider When Hiring a Dog Sitter</h1>
        
        <div className="blog-introduction">
          <p>
            Finding the right dog sitter can be a daunting task, but it is essential for ensuring your pet&apos;s happiness and safety while you are away. Here are five important factors to keep in mind when hiring a dog sitter.
            </p>
        </div>
        
        <div className="blog-section">
          <h2>1. Experience with Dogs</h2>
          <p>
            Look for sitters with prior experience handling dogs. They should know how to manage various dog behaviors and handle situations like feeding, exercise, and bathroom routines.
          </p>
        </div>

        <div className="blog-section">
          <h2>2. Check Certifications and References</h2>
          <p>
            A professional dog sitter should have certifications in pet care or first aid. Don’t hesitate to ask for references from previous clients to gauge their reliability and skill set.
          </p>
        </div>

        <div className="blog-section">
          <h2>3. Comfort with Your Dog&apos;s Needs</h2>
          <p>
            Ensure that the sitter is comfortable with your dog&apos;s specific needs. Whether it is a special diet, medication schedule, or regular exercise, make sure the sitter is up to the task.
          </p>
        </div>

        <div className="blog-section">
          <h2>4. Availability and Flexibility</h2>
          <p>
            Ensure that the sitter is available during the dates and times you need. Flexibility with timings or last-minute bookings can also be a crucial factor in choosing the right person.
          </p>
        </div>

        <div className="blog-section">
          <h2>5. Comfort Level with Staying Overnight</h2>
          <p>
            If your dog requires overnight care, ensure that the sitter is comfortable staying in your home or has the ability to provide overnight services.
          </p>
        </div>
      </div>

      {/* Include Footer */}
      <Footer />
    </div>
  );
};

export default Blog3;
