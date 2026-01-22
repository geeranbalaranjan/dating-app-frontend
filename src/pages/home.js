import React from 'react';
import { useNavigate } from 'react-router-dom';
import wluLogo from '../assets/wlu-logo.png';
import heroCouple from '../assets/hero-couple-v2.jpg';

const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="home-page" style={{ backgroundColor: '#fff' }}>
            {/* Transparent/Minimal Navbar */}
            <nav className="nav-transparent" style={{ position: 'absolute', width: '100%', zIndex: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 2rem', boxSizing: 'border-box' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <img src={wluLogo} alt="WLU Logo" style={{ height: '50px' }} />
                    {/* Hidden on mobile, visible on desktop */}
                    <div style={{ display: 'flex', gap: '1.5rem', marginLeft: '2rem' }}>
                        <span className="nav-link">About</span>
                        <span className="nav-link">Safety</span>
                        <span className="nav-link">Contact Us</span>
                    </div>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button
                        onClick={() => navigate('/signin')}
                        style={{ background: 'transparent', border: 'none', fontWeight: 'bold', color: 'var(--wlu-purple)', cursor: 'pointer', fontSize: '1rem' }}
                    >
                        Sign in
                    </button>
                    <button
                        onClick={() => navigate('/onboarding')}
                        className="btn btn-primary"
                        style={{ borderRadius: '50px', padding: '0.8rem 2rem' }}
                    >
                        Join
                    </button>
                </div>
            </nav>

            {/* Bumble-Style Hero Section */}
            <header className="bumble-hero">
                <div className="hero-content">
                    {/* Left: Text */}
                    <div>
                        <h1 className="hero-title-large">
                            GOLDEN<br />
                            MATCH.
                        </h1>
                        <p className="hero-subtitle">
                            The dating app exclusively for Wilfrid Laurier University. Verified students. Real connections. Purple & Gold.
                        </p>
                        <button
                            onClick={() => navigate('/onboarding')}
                            className="btn btn-primary"
                            style={{
                                padding: '1rem 3rem',
                                fontSize: '1.2rem',
                                borderRadius: '50px',
                                boxShadow: '0 10px 20px rgba(51, 0, 114, 0.2)'
                            }}
                        >
                            Get Started
                        </button>
                    </div>

                    {/* Right: Floating Visuals */}
                    <div className="hero-visuals">
                        {/* Card 1 */}
                        <div className="floating-card card-1" style={{ '--r': '-6deg' }}>
                            <img src="/assets/hero-couple-1.jpg" alt="Student Couple" />
                        </div>
                        {/* Card 2 */}
                        <div className="floating-card card-2" style={{ '--r': '8deg' }}>
                            <img src="/assets/hero-couple-2.jpg" alt="Student Couple" />
                        </div>
                        {/* Card 3 */}
                        <div className="floating-card card-3" style={{ '--r': '-12deg' }}>
                            <img src="/assets/testimonial-couple.jpg" alt="Student Couple" />
                        </div>
                    </div>
                </div>
            </header>

            {/* "How it Works" / Value Props - Simplified Strip */}
            <section style={{ padding: '6rem 0' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', fontSize: '3rem', marginBottom: '4rem', color: 'var(--wlu-purple)' }}>
                        Make the first move.
                    </h2>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '4rem' }}>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <img
                                    src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80"
                                    alt="Verified"
                                    style={{ width: '120px', height: '120px', borderRadius: '50%', objectFit: 'cover', boxShadow: '0 8px 20px rgba(0,0,0,0.1)' }}
                                />
                            </div>
                            <h3>Verified Students</h3>
                            <p>We verify every account with a @mylaurier.ca email.</p>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <img
                                    src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80"
                                    alt="Vibe"
                                    style={{ width: '120px', height: '120px', borderRadius: '50%', objectFit: 'cover', boxShadow: '0 8px 20px rgba(0,0,0,0.1)' }}
                                />
                            </div>
                            <h3>Campus Vibe</h3>
                            <p>Find a study buddy for the library, or your future partner.</p>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <img
                                    src="https://images.unsplash.com/photo-1543269865-cbf427effbad?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80"
                                    alt="Safety"
                                    style={{ width: '120px', height: '120px', borderRadius: '50%', objectFit: 'cover', boxShadow: '0 8px 20px rgba(0,0,0,0.1)' }}
                                />
                            </div>
                            <h3>Safety First</h3>
                            <p>Block or report easily. We take harassment seriously so you can date with confidence.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Success Stories / Testimonial Section */}
            <section className="testimonial-section">
                <div className="container">
                    <div className="testimonial-card">
                        <div className="testimonial-content">
                            <div style={{ fontSize: '4rem', color: 'var(--wlu-gold)', lineHeight: 0.5, marginBottom: '1rem', fontFamily: 'serif' }}>"</div>
                            <blockquote className="testimonial-quote">
                                Meeting someone who actually understood what it's like to pull late nights at Laz made everything easier.
                            </blockquote>
                            <div className="testimonial-author">
                                Sarah & Mike, BBA '25
                            </div>
                            <button className="btn btn-outline" style={{
                                marginTop: '3rem',
                                alignSelf: 'flex-start',
                                borderRadius: '50px',
                                borderColor: 'var(--wlu-purple)',
                                color: 'var(--wlu-purple)',
                                padding: '0.8rem 2rem',
                                fontWeight: 'bold'
                            }} onClick={() => navigate('/onboarding')}>
                                Read more stories
                            </button>
                        </div>
                        <div className="testimonial-image-container" style={{ flex: 1, minHeight: '300px', backgroundColor: '#eee' }}>
                            <img
                                src="/assets/testimonial-couple.jpg"
                                alt="Sarah & Mike"
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Simple Footer */}
            <footer style={{ backgroundColor: '#fafafa', padding: '3rem 0', textAlign: 'center', borderTop: '1px solid #eee' }}>
                <div className="container">
                    <div style={{ fontWeight: 'bold', color: 'var(--wlu-purple)', fontSize: '1.5rem', marginBottom: '1rem' }}>
                        GoldenMatch
                    </div>
                    <br></br>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '2rem', color: '#666' }}>
                        <span>About</span>
                        <span>Guidelines</span>
                        <span>Safety</span>
                        <span>Terms</span>
                        <span>Privacy</span>
                    </div>
                    <div style={{ fontSize: '0.9rem', color: '#999' }}>
                        &copy; 2026 GoldenMatch. Not officially affiliated with WLU.
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default Home;
