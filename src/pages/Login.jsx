import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const [formData, setFormData] = useState({ username: '', password: '' });
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await login(formData.username, formData.password);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
        }
    };

    return (
        <div className="container">
            <div className="glass-panel auth-card">
                {/* Visual Side */}
                <div className="auth-visual">
                    <div className="visual-content">
                        <h2>Secure Access</h2>
                        <p>Manage your finances with confidence using our state-of-the-art security.</p>
                        <div className="visual-icon">🛡️</div>
                        <div className="bonus-badge">🎁 Get instant <strong>₹100000 bonus</strong> on sign up!</div>
                    </div>
                </div>

                {/* Form Side */}
                <div className="auth-form-container">
                    <h2 className="title">Welcome Back</h2>
                    <p className="subtitle">Sign in to your account</p>
                    {error && <div className="error-msg">{error}</div>}
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Username</label>
                            <input className="input-field" name="username" placeholder="Enter your username" onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>Password</label>
                            <input className="input-field" name="password" type="password" placeholder="Enter your password" onChange={handleChange} required />
                        </div>
                        <button type="submit" className="btn-primary" style={{ marginTop: '1.5rem' }}>Login</button>
                    </form>
                    <Link to="/register" className="link">Don't have an account? <span className="link-highlight">Register</span></Link>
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
                    min-height: 550px;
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
                    padding: 3rem;
                    border-right: 1px solid rgba(255,255,255,0.1);
                    position: relative;
                }
                .visual-content { text-align: center; color: white; }
                .visual-content h2 { font-size: 2rem; margin-bottom: 1rem; }
                .visual-content p { opacity: 0.7; line-height: 1.6; max-width: 300px; margin: 0 auto 2rem; }
                .visual-icon { font-size: 5rem; opacity: 0.8; filter: drop-shadow(0 0 20px rgba(76, 161, 175, 0.4)); }

                /* Form Side */
                .auth-form-container {
                    flex: 1;
                    padding: 4rem 3rem;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                }
                .title {
                    text-align: left;
                    margin-bottom: 0.5rem;
                    color: white;
                    font-weight: 700;
                    font-size: 2rem;
                }
                .subtitle {
                    color: rgba(255,255,255,0.5);
                    margin-bottom: 2.5rem;
                    font-size: 0.95rem;
                }
                
                .form-group { margin-bottom: 1rem; }
                .form-group label {
                    display: block;
                    color: rgba(255,255,255,0.8);
                    margin-bottom: 0.5rem;
                    font-size: 0.9rem;
                    font-weight: 500;
                }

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

                .bonus-note {
                    background: linear-gradient(135deg, rgba(120, 255, 214, 0.1), rgba(168, 255, 120, 0.06));
                    border: 1px solid rgba(120, 255, 214, 0.2);
                    color: #78ffd6;
                    padding: 0.6rem 1rem;
                    border-radius: 10px;
                    font-size: 0.85rem;
                    margin-bottom: 1.5rem;
                }
                .bonus-note strong { color: white; }

                @keyframes bonusPulse {
                    0%, 100% { box-shadow: 0 0 8px rgba(120, 255, 214, 0.1); }
                    50% { box-shadow: 0 0 18px rgba(120, 255, 214, 0.3); }
                }

                @media (max-width: 768px) {
                    .auth-card { flex-direction: column; max-width: 450px; min-height: auto; }
                    .auth-visual { display: none; }
                    .auth-form-container { padding: 3rem 2rem; }
                }
            `}</style>
        </div>
    );
};

export default Login;
