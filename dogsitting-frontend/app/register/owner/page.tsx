'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function OwnerRegister() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phonenumber:'',
    address: '',
    petDetails: {
      name: '',
      breed: '',
      age: '',
      size:'',
      specialNeeds: ''
    }
  });

  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    // Prepare the payload for the backend
    const payload = {
      name: `${formData.firstName} ${formData.lastName}`, // Combine first and last name
      email: formData.email,
      password: formData.password,
      address: formData.address,
      phonenumber:formData.phonenumber,
      dogs: [ // Send the dog details as an array
        {
          name: formData.petDetails.name,
          breed: formData.petDetails.breed,
          age: formData.petDetails.age,
          size: formData.petDetails.size,
          specialNeeds: formData.petDetails.specialNeeds
        }
      ]
    };

    try {
      const response = await fetch("http://localhost:5000/api/users/addowner",{
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        router.push('/login/owner');
      } else {
        const errorData = await response.json();
        setError(errorData.message || 'Registration failed.');
      }
    } catch (error) {
      console.error('Registration failed:', error);
      setError('An unexpected error occurred. Please try again later.');
    }
  };

  return (
    <div className="login-container">
      <div className="login-box register-box">
        <h1 className="login-title">Pet Owner Registration</h1>
        {error && <p className="error-message">{error}</p>}
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="firstName">First Name</label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
              required
              placeholder="Enter your first name"
            />
          </div>
          <div className="form-group">
            <label htmlFor="lastName">Last Name</label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
              required
              placeholder="Enter your last name"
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
            <h3>Pet Details</h3>
            <label htmlFor="petName">Pet Name</label>
            <input
              type="text"
              id="petName"
              name="petName"
              value={formData.petDetails.name}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  petDetails: { ...formData.petDetails, name: e.target.value }
                })
              }
              required
              placeholder="Enter pet's name"
            />
            <label htmlFor="breed">Breed</label>
            <input
              type="text"
              id="breed"
              name="breed"
              value={formData.petDetails.breed}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  petDetails: { ...formData.petDetails, breed: e.target.value }
                })
              }
              required
              placeholder="Enter pet's breed"
            />
            <label htmlFor="age">Age</label>
            <input
              type="number"
              id="age"
              name="age"
              value={formData.petDetails.age}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  petDetails: { ...formData.petDetails, age: e.target.value }
                })
              }
              required
              placeholder="Enter pet's age"
            />
           
           <label htmlFor="size" className="size-label">
        <i className="fas fa-paw size-icon"></i> Size
    </label>
    <select
        id="size"
        name="size"
        value={formData.petDetails.size}
        onChange={(e) =>
            setFormData({
                ...formData,
                petDetails: { ...formData.petDetails, size: e.target.value }
            })
        }
        required
        className="size-select"
    >
        <option value="">Select size</option>
        <option value="small">Small</option>
        <option value="medium">Medium</option>
        <option value="large">Large</option>
    </select>
            <label htmlFor="specialNeeds">Special Needs</label>
            <input
              type="text"
              id="specialNeeds"
              name="specialNeeds"
              value={formData.petDetails.specialNeeds}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  petDetails: { ...formData.petDetails, specialNeeds: e.target.value }
                })
              }
              placeholder="Enter any special needs"
            />
          </div>
          <button type="submit" className="auth-button">
            Register as Pet Owner
          </button>
        </form>
        <div className="register-link">
          Already have an account?{' '}
          <Link href="/login/owner">Login here</Link>
        </div>
      </div>
    </div>
  );
}
