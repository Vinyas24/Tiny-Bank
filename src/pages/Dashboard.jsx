import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import confetti from 'canvas-confetti';

const Dashboard = () => {
    const { user, logout, loading } = useAuth();
    const navigate = useNavigate();
    const [balance, setBalance] = useState(null);
    const [showBalance, setShowBalance] = useState(false);

    useEffect(() => {
        if (!loading && !user) {
            navigate('/login');
        }
    }, [user, loading, navigate]);

    const handleCheckBalance = async () => {
        try {
            const res = await axios.get('/api/user/balance');
            setBalance(res.data.balance);
            setShowBalance(true);
            triggerConfetti();
        } catch (error) {
            console.error("Error fetching balance", error);
        }
    };

    const triggerConfetti = () => {
        const balanceElement = document.getElementById('balance-display');
        const rect = balanceElement ? balanceElement.getBoundingClientRect() : { x: window.innerWidth / 2, y: window.innerHeight / 2 };
        
        // Normalize coordinates to 0-1 range for confetti
        const x = (rect.x + rect.width / 2) / window.innerWidth;
        const y = (rect.y + rect.height / 2) / window.innerHeight;

        confetti({
            particleCount: 150,
            spread: 100,
            origin: { x, y }
        });
    };

    if (loading) return <div>Loading...</div>;
    if (!user) return null;

    return (
        <div className="dashboard-layout">
            {/* Sidebar */}
            <aside className="glass-panel sidebar">
                <div className="logo">TinyBank</div>
                <nav className="nav-links">
                    <a href="#" className="nav-item active">Overview</a>
                    <a href="#" className="nav-item">Transactions</a>
                    <a href="#" className="nav-item">Settings</a>
                </nav>

                <div className="sidebar-actions">
                    <h4 className="sidebar-section-title">Quick Actions</h4>
                    <button className="sidebar-action-btn">Transfer Funds</button>
                    <button className="sidebar-action-btn">Deposit Check</button>
                    <button className="sidebar-action-btn">View Statement</button>
                </div>

                <div className="user-profile">
                    <div className="avatar">{user.username.charAt(0).toUpperCase()}</div>
                    <div className="user-info">
                        <span className="name">{user.username}</span>
                        <span className="role">{user.role}</span>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="main-content">
                <header className="top-bar">
                    <h1 className="page-title">Dashboard</h1>
                    <button onClick={logout} className="btn-logout">
                        Logout <span className="icon">→</span>
                    </button>
                </header>

                <div className="content-grid">
                    <div className="glass-panel balance-card">
                        <div className="card-header">
                            <h2>Total Balance</h2>
                            <span className="badge">Primary Account</span>
                        </div>
                        
                        <div id="balance-display" className="balance-area">
                            {showBalance ? (
                                <div className="balance-amount fade-in">
                                    <span className="currency">$</span>
                                    {balance}
                                </div>
                            ) : (
                                <button onClick={handleCheckBalance} className="btn-check-balance">
                                    Reveal Balance
                                </button>
                            )}
                        </div>
                        
                        <div className="card-footer">
                            <div className="detail-item">
                                <span className="label">Account Holder</span>
                                <span className="value">{user.username}</span>
                            </div>
                             <div className="detail-item">
                                <span className="label">Email</span>
                                <span className="value">{user.email}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <style>{`
                .dashboard-layout {
                    display: grid;
                    grid-template-columns: 280px 1fr;
                    height: 100vh;
                    overflow: hidden;
                }

                /* Sidebar */
                .sidebar {
                    margin: 1rem;
                    display: flex;
                    flex-direction: column;
                    padding: 2rem;
                    border-radius: 24px;
                }

                .logo {
                    font-size: 1.8rem;
                    font-weight: 800;
                    margin-bottom: 3rem;
                    background: linear-gradient(to right, #fff, #a5d8ff);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }

                .nav-links {
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                    gap: 0.5rem;
                }

                .nav-item {
                    color: rgba(255,255,255,0.6);
                    text-decoration: none;
                    padding: 0.8rem 1rem;
                    border-radius: 12px;
                    transition: all 0.2s;
                    font-weight: 500;
                }

                .nav-item:hover, .nav-item.active {
                    background: rgba(255,255,255,0.1);
                    color: white;
                }

                 /* Sidebar Actions */
                .sidebar-actions {
                    margin-bottom: 2rem;
                    display: flex;
                    flex-direction: column;
                    gap: 0.5rem;
                    padding-top: 1.5rem;
                    border-top: 1px solid rgba(255,255,255,0.1);
                }

                .sidebar-section-title {
                    font-size: 0.75rem;
                    text-transform: uppercase;
                    color: rgba(255,255,255,0.4);
                    margin-bottom: 0.5rem;
                    padding-left: 0.5rem;
                    letter-spacing: 1px;
                }

                .sidebar-action-btn {
                    background: transparent;
                    border: 1px solid rgba(255,255,255,0.05);
                    color: rgba(255,255,255,0.8);
                    padding: 0.8rem 1rem;
                    border-radius: 12px;
                    cursor: pointer;
                    text-align: left;
                    transition: all 0.2s;
                    font-family: inherit;
                    font-size: 0.9rem;
                }

                .sidebar-action-btn:hover {
                    background: rgba(255,255,255,0.1);
                    color: white;
                    border-color: rgba(255,255,255,0.2);
                    transform: translateX(5px);
                }

                .user-profile {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    padding-top: 1rem;
                    border-top: 1px solid rgba(255,255,255,0.1);
                }

                .avatar {
                    width: 40px;
                    height: 40px;
                    background: linear-gradient(135deg, #a8ff78, #78ffd6);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: #1a1a1a;
                    font-weight: bold;
                }

                .user-info { display: flex; flex-direction: column; }
                .name { font-weight: 600; font-size: 0.9rem; }
                .role { font-size: 0.8rem; opacity: 0.7; }

                /* Main Content */
                .main-content {
                    padding: 2rem;
                    overflow-y: auto;
                }

                .top-bar {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 3rem;
                }

                .page-title {
                    font-size: 2rem;
                    font-weight: 300;
                    margin: 0;
                }

                .btn-logout {
                    background: rgba(255, 107, 107, 0.1);
                    color: #ff6b6b;
                    border: 1px solid rgba(255, 107, 107, 0.2);
                    padding: 0.6rem 1.2rem;
                    border-radius: 30px;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    transition: all 0.2s;
                    font-family: inherit;
                }

                .btn-logout:hover {
                    background: rgba(255, 107, 107, 0.2);
                    padding-right: 1.5rem;
                }

                /* Content Grid */
                .content-grid {
                    display: grid;
                    grid-template-columns: 1fr;
                    max-width: 800px;
                }

                .balance-card {
                    padding: 3rem;
                    position: relative;
                    overflow: hidden;
                    border-radius: 24px;
                }

                .balance-card::before {
                    content: '';
                    position: absolute;
                    top: -50px;
                    right: -50px;
                    width: 200px;
                    height: 200px;
                    background: radial-gradient(circle, rgba(76, 161, 175, 0.3) 0%, transparent 70%);
                    z-index: 0;
                }

                .card-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    margin-bottom: 2rem;
                    position: relative;
                    z-index: 1;
                }

                .badge {
                    background: rgba(76, 161, 175, 0.2);
                    color: #78ffd6;
                    padding: 0.4rem 0.8rem;
                    border-radius: 20px;
                    font-size: 0.8rem;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                }

                .balance-area {
                    margin: 2rem 0;
                    min-height: 100px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .balance-amount {
                    font-size: 4rem;
                    font-weight: 700;
                    background: linear-gradient(to right, #fff, #e0e0e0);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }

                .currency {
                    font-size: 2.5rem;
                    opacity: 0.6;
                    margin-right: 5px;
                    -webkit-text-fill-color: rgba(255,255,255,0.6);
                }

                .btn-check-balance {
                    background: rgba(255,255,255,0.1);
                    border: 1px solid rgba(255,255,255,0.2);
                    color: white;
                    padding: 1rem 2.5rem;
                    border-radius: 50px;
                    font-size: 1.2rem;
                    cursor: pointer;
                    backdrop-filter: blur(5px);
                    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                    font-family: inherit;
                }

                .btn-check-balance:hover {
                    background: rgba(255,255,255,0.2);
                    transform: scale(1.05);
                    box-shadow: 0 0 25px rgba(76, 161, 175, 0.4);
                }

                .card-footer {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 1rem;
                    padding-top: 2rem;
                    border-top: 1px solid rgba(255,255,255,0.1);
                }

                .detail-item { display: flex; flex-direction: column; }
                .label { font-size: 0.8rem; color: rgba(255,255,255,0.5); margin-bottom: 0.3rem; }
                .value { font-weight: 500; font-size: 1rem; }

                .fade-in { animation: fadeIn 0.5s ease-out; }
                @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
            `}</style>
        </div>
    );
};

export default Dashboard;
