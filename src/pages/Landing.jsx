import React from 'react';
import { Link } from 'react-router-dom';

const Landing = () => {
    return (
        <div className="landing-container">
            {/* Navbar */}
            <nav className="glass-panel navbar">
                <div className="logo">TinyBank</div>
                <div className="nav-actions">
                    <Link to="/login" className="nav-link">Login</Link>
                    <Link to="/register" className="btn-primary nav-btn">Get Started</Link>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content">
                    <h1 className="hero-title">Banking Made <span className="highlight">Simple</span> & <span className="highlight">Beautiful</span>.</h1>
                    <p className="hero-subtitle">Experience the future of finance with TinyBank. Secure, fast, and designed for you.</p>
                    <div className="bonus-banner">
                        <span className="bonus-icon">🎁</span>
                        <span>Sign up now & get an <strong>instant ₹100000 bonus!</strong></span>
                    </div>
                    <div className="hero-buttons">
                        <Link to="/register" className="btn-primary hero-btn">Open Account</Link>
                        <Link to="/login" className="btn-secondary hero-btn">Sign In</Link>
                    </div>
                </div>
                <div className="hero-visual">
                    <div className="glass-panel visual-card">
                        <div className="circle"></div>
                        <div className="card-mockup">
                            <div className="mockup-header">TinyBank Card</div>
                            <div className="mockup-chip"></div>
                            <div className="mockup-number">**** **** **** 4242</div>
                        </div>
                    </div>
                </div>
            </section>





            <style>{`
                .landing-container {
                    min-height: 100vh;
                    display: flex;
                    flex-direction: column;
                    padding: 0 5%;
                    max-width: 1200px;
                    margin: 0 auto;
                    overflow: hidden; /* Prevent scrolling */
                }

                .navbar {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 1rem 2rem;
                    margin-top: 1rem;
                    border-radius: 50px;
                }

                .nav-actions { display: flex; align-items: center; gap: 1.5rem; }
                .nav-link { color: rgba(255,255,255,0.8); text-decoration: none; font-weight: 500; transition: color 0.2s; }
                .nav-link:hover { color: white; }
                .nav-btn { padding: 0.6rem 1.5rem; font-size: 0.9rem; }

                .hero {
                    flex: 1; /* Take up remaining space */
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 0; /* Remove padding to center vertically */
                    gap: 4rem;
                }

                .hero-content { flex: 1; max-width: 600px; }
                .hero-title {
                    font-size: 4rem;
                    font-weight: 800;
                    line-height: 1.1;
                    margin-bottom: 1.5rem;
                    background: linear-gradient(to right, #fff, #a5d8ff);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }

                .highlight { color: #78ffd6; -webkit-text-fill-color: #78ffd6; }
                .hero-subtitle {
                    font-size: 1.25rem;
                    color: rgba(255,255,255,0.7);
                    margin-bottom: 2.5rem;
                    line-height: 1.6;
                }

                .bonus-banner {
                    background: linear-gradient(135deg, rgba(120, 255, 214, 0.15), rgba(168, 255, 120, 0.1));
                    border: 1px solid rgba(120, 255, 214, 0.3);
                    color: #78ffd6;
                    padding: 0.8rem 1.5rem;
                    border-radius: 12px;
                    margin-bottom: 2rem;
                    display: flex;
                    align-items: center;
                    gap: 0.6rem;
                    font-size: 1rem;
                    animation: bonusPulse 2s ease-in-out infinite;
                }

                .bonus-banner strong { color: white; }
                .bonus-icon { font-size: 1.3rem; }

                @keyframes bonusPulse {
                    0%, 100% { box-shadow: 0 0 10px rgba(120, 255, 214, 0.1); }
                    50% { box-shadow: 0 0 20px rgba(120, 255, 214, 0.3); }
                }

                .hero-buttons { display: flex; gap: 1rem; }
                .hero-btn { padding: 1rem 2.5rem; font-size: 1.1rem; width: auto; }
                .btn-secondary {
                    background: rgba(255,255,255,0.1);
                    border: 1px solid rgba(255,255,255,0.2);
                    color: white;
                    padding: 1rem 2.5rem;
                    border-radius: 8px;
                    text-decoration: none;
                    text-transform: uppercase;
                    font-weight: 600;
                    letter-spacing: 1px;
                    transition: all 0.2s;
                    display: inline-block;
                }
                .btn-secondary:hover { background: rgba(255,255,255,0.2); transform: translateY(-2px); }

                .hero-visual { flex: 1; display: flex; justify-content: center; }
                .visual-card {
                    width: 320px;
                    height: 200px;
                    position: relative;
                    padding: 2rem;
                    background: rgba(255,255,255,0.05);
                    transform: rotate(-10deg) translateY(-20px);
                    transition: transform 0.5s ease;
                }
                .visual-card:hover { transform: rotate(0deg) translateY(0); }

                .card-mockup { height: 100%; display: flex; flex-direction: column; justify-content: space-between; }
                .mockup-header { font-size: 1.5rem; font-weight: bold; opacity: 0.9; }
                .mockup-chip { width: 50px; height: 35px; background: linear-gradient(135deg, #e0e0e0, #bdbdbd); border-radius: 6px; }
                .mockup-number { font-family: monospace; font-size: 1.2rem; letter-spacing: 2px; opacity: 0.8; }

                @media (max-width: 768px) {
                    .hero { flex-direction: column; text-align: center; justify-content: center; padding: 2rem 0; }
                    .hero-buttons { justify-content: center; }
                    .visual-card { margin-top: 2rem; transform: rotate(0); }
                }
            `}</style>
        </div>
    );
};

export default Landing;
