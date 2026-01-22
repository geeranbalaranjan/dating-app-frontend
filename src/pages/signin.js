import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SignIn = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        // Mock login logic
        if (email.endsWith('@mylaurier.ca') || email.endsWith('@wlu.ca')) {
            // Success
            navigate('/dashboard');
        } else {
            alert('Please use your valid WLU email address.');
        }
    };

    return (
        <div style={{
            minHeight: '100vh', display: 'flex', flexDirection: 'column',
            justifyContent: 'center', alignItems: 'center', backgroundColor: '#f8f9fa'
        }}>
            <div style={{
                backgroundColor: 'white', padding: '2.5rem', borderRadius: '12px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.05)', width: '100%', maxWidth: '400px'
            }}>
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <div style={{
                        color: 'var(--wlu-purple)', fontWeight: 'bold', fontSize: '1.5rem', marginBottom: '0.5rem'
                    }}>
                        Welcome Back
                    </div>
                    <p style={{ color: '#666', margin: 0 }}>Log in to your GoldenMatch account</p>
                </div>

                <form onSubmit={handleLogin}>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>WLU Email</label>
                        <input
                            type="email"
                            placeholder="username@mylaurier.ca"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            style={{
                                width: '100%', padding: '0.8rem', borderRadius: '6px',
                                border: '1px solid #ccc', fontSize: '1rem'
                            }}
                            required
                        />
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Password</label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            style={{
                                width: '100%', padding: '0.8rem', borderRadius: '6px',
                                border: '1px solid #ccc', fontSize: '1rem'
                            }}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary"
                        style={{ width: '100%' }}
                    >
                        Log In
                    </button>
                </form>

                <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.9rem' }}>
                    <span style={{ color: '#666' }}>Don't have an account? </span>
                    <span
                        onClick={() => navigate('/onboarding')}
                        style={{ color: 'var(--wlu-purple)', fontWeight: 'bold', cursor: 'pointer' }}
                    >
                        Sign Up
                    </span>
                </div>
            </div>
        </div>
    );
};

export default SignIn;
