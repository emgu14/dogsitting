"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SitterRegister() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    address: "",
    experience: "",
    phonenumber:"",
    services: "",
    bio: "",
  });
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Prepare the data
    const formattedServices = formData.services
      .split(",")
      .map((service) => service.trim()); // Convert services into an array
    const experienceNumber = parseInt(formData.experience, 10); // Convert experience to a number

    const dataToSend = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      address: formData.address,
      phonenumber:formData.phonenumber,
      experience: experienceNumber,
      services: formattedServices,
      bio: formData.bio.trim() || "", // Add default value if bio is empty
    };

    try {
      const response = await fetch(` http://localhost:5000/api/users/addsitter`, { 
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dataToSend),
      });

      if (response.ok) {
        // Redirect to sitter dashboard after successful registration
        router.push("/login/sitter");
      } else {
        const errorData = await response.json();
        setError(errorData.message || "Registration failed.");
      }
    } catch (error) {
      console.error("Registration failed:", error);
      setError("An unexpected error occurred. Please try again later.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box register-box">
        
        <h1 className="login-title">Pet Sitter Registration</h1>
        {error && <p className="error-message">{error}</p>}
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              placeholder="Enter your full name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
              placeholder="Create a password"
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={(e) =>
                setFormData({ ...formData, confirmPassword: e.target.value })
              }
              required
              placeholder="Confirm your password"
            />
          </div>

          <div className="form-group">
            <label htmlFor="address">Address</label>
            <input
              type="text"
              id="address"
              name="address"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              required
              placeholder="Enter your address"
            />
          </div>

          <div className="form-group">
            <label htmlFor="experience">Years of Experience</label>
            <input
              type="number"
              id="experience"
              name="experience"
              value={formData.experience}
              onChange={(e) =>
                setFormData({ ...formData, experience: e.target.value })
              }
              required
              min="0"
              placeholder="Years of pet sitting experience"
            />
          </div>
          <div className="form-group">
  <label htmlFor="phone">Phone Number</label>
  <input
    type="tel"
    id="phone"
    name="phone"
    value={formData.phonenumber}
    onChange={(e) => setFormData({ ...formData, phonenumber: e.target.value })}
    placeholder="Enter your phone number"
    required
  />
</div>
       
          <div className="form-group">
            <label htmlFor="bio">Bio</label>
            <textarea
              id="bio"
              name="bio"
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              placeholder="Write a short bio about yourself (optional)"
            />
          </div>

          <button type="submit" className="auth-button">
            Register as Pet Sitter
          </button>
        </form>
        <div className="register-link">
          Already have an account?{' '}
          <Link href="/login/sitter">Login here</Link>
        </div>
      </div>
    </div>
  );
}
