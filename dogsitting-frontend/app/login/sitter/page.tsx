"use client"
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';


export default function SitterLogin() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const response = await fetch('http://localhost:5000/api/users/loginsitter', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });

            if (response.ok) {
                const data = await response.json();
                localStorage.setItem('sitterToken', data.token); 
                console.log(data.token);
                console.log(data._id);
                localStorage.setItem('sitterId', data._id); // Store sitter ID
                router.push('/dashboard/sitter'); // Redirect to sitter dashboard or any other page
            } else {
                const error = await response.json();
                alert(error.message); // Display error message
            }
        } catch (error) {
            console.error('Login failed:', error);
            alert('An error occurred during login.');
        }
    };

    return (
        <div className="login-container">
            <div className="login-box">
                <h1 className="login-title">Pet Sitter Login</h1>
                <form className="login-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            required
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            required
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="auth-button">
                        Login
                    </button>
                </form>
                <div className="register-link">
                    Don&apos;t have an account?{' '}
                    <Link href="/register/sitter">Register here</Link>
                </div>
            </div>
        </div>
    );
}
