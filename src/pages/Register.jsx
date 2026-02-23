import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        phone: ''
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('/api/user/register', formData);
            navigate('/login');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <div className="container">
            <div className="glass-panel auth-card">
                {/* Visual Side */}
                <div className="auth-visual">
                    <div className="visual-content">
                        <h2>Join TinyBank</h2>
                        <p>Start your journey towards financial freedom today.</p>
                        <div className="visual-icon">🚀</div>
                        <div className="stat-row">
                            <div className="stat">
                                <span className="stat-val">100%</span>
                                <span className="stat-label">Digital</span>
                            </div>
                            <div className="stat">
                                <span className="stat-val">24/7</span>
                                <span className="stat-label">Support</span>
                            </div>
                        </div>
                        <div className="bonus-badge">🎁 Get instant <strong>₹100000 bonus</strong> on sign up!</div>
                    </div>
                </div>

                {/* Form Side */}
                <div className="auth-form-container">
                    <div className="form-header">
                        <h2 className="title">Create Account</h2>
                        <p className="subtitle">Enter your details to get started</p>
                        <div className="role-note">ℹ️ Your account will be created as a <strong>Customer</strong> role.</div>
                    </div>
                    
                    {error && <div className="error-msg">{error}</div>}
                    
                    <form onSubmit={handleSubmit}>
                        <div className="form-grid">
                            <div className="form-group">
                                <label>Username</label>
                                <input className="input-field" name="username" placeholder="Username" onChange={handleChange} required />
                            </div>
                            <div className="form-group">
                                <label>Phone</label>
                                <input className="input-field" name="phone" placeholder="Phone" onChange={handleChange} required />
                            </div>
                            <div className="form-group full-width">
                                <label>Email</label>
                                <input className="input-field" name="email" type="email" placeholder="Email address" onChange={handleChange} required />
                            </div>
                            <div className="form-group full-width">
                                <label>Password</label>
                                <input className="input-field" name="password" type="password" placeholder="Create password" onChange={handleChange} required />
                            </div>
                        </div>
                        
                        <button type="submit" className="btn-primary" style={{ marginTop: '1.5rem' }}>Get Started</button>
                    </form>
                    
                    <Link to="/login" className="link">Already have an account? <span className="link-highlight">Login</span></Link>
                </div>
            </div>

            <style>{`
                .container { 
                    display: flex; 
                    justify-content: center; 
                    align-items: center; 
                    min-height: 100vh; 
                    padding: 1rem;
                }
                .auth-card {
                    display: flex;
                    width: 100%;
                    max-width: 900px;
                    min-height: 500px; /* Reduced height */
                    overflow: hidden;
                    padding: 0;
                }
                
                /* Visual Side */
                .auth-visual {
                    flex: 1;
                    background: linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 2rem;
                    border-right: 1px solid rgba(255,255,255,0.1);
                    position: relative;
                }
                .visual-content { text-align: center; color: white; }
                .visual-content h2 { font-size: 1.8rem; margin-bottom: 0.5rem; }
                .visual-content p { opacity: 0.7; line-height: 1.5; max-width: 250px; margin: 0 auto 1.5rem; font-size: 0.9rem; }
                .visual-icon { font-size: 3.5rem; margin-bottom: 2rem; filter: drop-shadow(0 0 20px rgba(120, 255, 214, 0.3)); }

                .stat-row { display: flex; justify-content: center; gap: 2rem; }
                .stat { display: flex; flex-direction: column; }
                .stat-val { font-size: 1.2rem; font-weight: bold; color: #78ffd6; }
                .stat-label { font-size: 0.7rem; opacity: 0.6; text-transform: uppercase; letter-spacing: 1px; }

                /* Form Side */
                .auth-form-container {
                    flex: 1.2; /* Slightly wider form area */
                    padding: 3rem 2.5rem;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                }
                .form-header { margin-bottom: 1.5rem; }
                .title {
                    text-align: left;
                    margin-bottom: 0.2rem;
                    color: white;
                    font-weight: 700;
                    font-size: 1.8rem;
                }
                .subtitle {
                    color: rgba(255,255,255,0.5);
                    font-size: 0.9rem;
                }
                
                /* Grid Layout for Form */
                .form-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 1rem;
                }
                .full-width { grid-column: span 2; }
                
                .form-group { margin-bottom: 0.5rem; }
                .form-group label {
                    display: block;
                    color: rgba(255,255,255,0.8);
                    margin-bottom: 0.3rem;
                    font-size: 0.8rem;
                    font-weight: 500;
                }
                .input-field { padding: 0.7rem; margin: 0; }

                .link-highlight { color: #78ffd6; font-weight: 600; }

                .bonus-badge {
                    margin-top: 1.5rem;
                    background: linear-gradient(135deg, rgba(120, 255, 214, 0.15), rgba(168, 255, 120, 0.1));
                    border: 1px solid rgba(120, 255, 214, 0.3);
                    color: #78ffd6;
                    padding: 0.6rem 1rem;
                    border-radius: 10px;
                    font-size: 0.85rem;
                    animation: bonusPulse 2s ease-in-out infinite;
                }
                .bonus-badge strong { color: white; }

                .role-note {
                    background: rgba(165, 216, 255, 0.1);
                    border: 1px solid rgba(165, 216, 255, 0.2);
                    color: #a5d8ff;
                    padding: 0.5rem 1rem;
                    border-radius: 10px;
                    font-size: 0.8rem;
                    margin-top: 0.5rem;
                }
                .role-note strong { color: white; }

                @keyframes bonusPulse {
                    0%, 100% { box-shadow: 0 0 8px rgba(120, 255, 214, 0.1); }
                    50% { box-shadow: 0 0 18px rgba(120, 255, 214, 0.3); }
                }

                @media (max-width: 768px) {
                    .auth-card { flex-direction: column; max-width: 450px; min-height: auto; }
                    .auth-visual { display: none; }
                    .auth-form-container { padding: 2rem; }
                    .form-grid { grid-template-columns: 1fr; }
                    .full-width { grid-column: span 1; }
                }
            `}</style>
        </div>
    );
};

export default Register;
