"use client";

import React from "react";
import Head from "next/head";
import Navbar from "../navbar/page"; // Importing Navbar component
import Footer from "../footer/page"; // Importing Footer component

export default function Contact() {
  return (
    <>
      <Head>
        <title>Contact Us</title>
      </Head>

      {/* Add Navbar */}
      <Navbar />

      {/* Contact Form Section */}
      <div className="contactContainer">
        <h1 className="heading">Contact Us</h1>
        <form className="form">
          <div className="formGroup">
            <label htmlFor="name">Your Name</label>
            <input type="text" id="name" name="name" required />
          </div>
          <div className="formGroup">
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" name="email" required />
          </div>
          <div className="formGroup">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" required></textarea>
          </div>
          <button type="submit" className="submitButton">Submit</button>
        </form>
      </div>

      {/* Add Footer */}
      <Footer />
    </>
  );
}
