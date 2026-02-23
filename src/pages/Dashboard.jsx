import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import confetti from 'canvas-confetti';

const DUMMY_TRANSACTIONS = [
    { id: 1, type: 'credit', description: 'Salary Deposit', amount: 4500.00, date: '2026-02-22', category: 'Income' },
    { id: 2, type: 'debit', description: 'Netflix Subscription', amount: 15.99, date: '2026-02-21', category: 'Entertainment' },
    { id: 3, type: 'debit', description: 'Grocery Store', amount: 87.34, date: '2026-02-20', category: 'Food' },
    { id: 4, type: 'credit', description: 'Freelance Payment', amount: 1200.00, date: '2026-02-19', category: 'Income' },
    { id: 5, type: 'debit', description: 'Electric Bill', amount: 142.50, date: '2026-02-18', category: 'Utilities' },
    { id: 6, type: 'debit', description: 'Coffee Shop', amount: 6.75, date: '2026-02-17', category: 'Food' },
    { id: 7, type: 'credit', description: 'Refund - Amazon', amount: 34.99, date: '2026-02-16', category: 'Shopping' },
    { id: 8, type: 'debit', description: 'Gas Station', amount: 55.20, date: '2026-02-15', category: 'Transport' },
    { id: 9, type: 'debit', description: 'Gym Membership', amount: 29.99, date: '2026-02-14', category: 'Health' },
    { id: 10, type: 'credit', description: 'Interest Earned', amount: 12.45, date: '2026-02-13', category: 'Income' },
];

const Dashboard = () => {
    const { user, logout, loading } = useAuth();
    const navigate = useNavigate();
    const [balance, setBalance] = useState(null);
    const [showBalance, setShowBalance] = useState(false);
    const [activeView, setActiveView] = useState('overview');
    const [txFilter, setTxFilter] = useState('all');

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
        const x = (rect.x + rect.width / 2) / window.innerWidth;
        const y = (rect.y + rect.height / 2) / window.innerHeight;
        confetti({ particleCount: 150, spread: 100, origin: { x, y } });
    };

    const filteredTransactions = txFilter === 'all'
        ? DUMMY_TRANSACTIONS
        : DUMMY_TRANSACTIONS.filter(tx => tx.type === txFilter);

    if (loading) return <div>Loading...</div>;
    if (!user) return null;

    const pageTitles = { overview: 'Dashboard', transactions: 'Transactions', settings: 'Settings' };

    const renderOverview = () => (
        <>
            {/* Stats Row */}
            <div className="stats-row">
                <div className="glass-panel stat-card">
                    <div className="stat-icon" style={{ background: 'rgba(120, 255, 214, 0.15)', color: '#78ffd6' }}>↑</div>
                    <div className="stat-info">
                        <span className="stat-label">Income</span>
                        <span className="stat-value">₹5,747.44</span>
                    </div>
                </div>
                <div className="glass-panel stat-card">
                    <div className="stat-icon" style={{ background: 'rgba(255, 107, 107, 0.15)', color: '#ff6b6b' }}>↓</div>
                    <div className="stat-info">
                        <span className="stat-label">Expenses</span>
                        <span className="stat-value">₹337.77</span>
                    </div>
                </div>
                <div className="glass-panel stat-card">
                    <div className="stat-icon" style={{ background: 'rgba(165, 216, 255, 0.15)', color: '#a5d8ff' }}>★</div>
                    <div className="stat-info">
                        <span className="stat-label">Savings</span>
                        <span className="stat-value">₹2,140.00</span>
                    </div>
                </div>
            </div>

            {/* Balance Card */}
            <div className="glass-panel balance-card">
                <div className="card-header">
                    <h2>Total Balance</h2>
                    <span className="badge">Primary Account</span>
                </div>
                <div id="balance-display" className="balance-area">
                    {showBalance ? (
                        <div className="balance-amount fade-in">
                            <span className="currency">₹</span>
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


            {/* Quick Info Row */}
            <div className="info-row">
                <div className="glass-panel info-card">
                    <h3>Account Details</h3>
                    <div className="info-list">
                        <div className="info-item"><span className="label">Account No.</span><span className="value">XXXX-XXXX-4821</span></div>
                        <div className="info-item"><span className="label">Account Type</span><span className="value">Savings</span></div>
                        <div className="info-item"><span className="label">Branch</span><span className="value">Bengaluru Main</span></div>
                        <div className="info-item"><span className="label">IFSC Code</span><span className="value">TINY0001234</span></div>
                    </div>
                </div>
                <div className="glass-panel info-card">
                    <h3>Card Details</h3>
                    <div className="info-list">
                        <div className="info-item"><span className="label">Card Number</span><span className="value">**** **** **** 7892</span></div>
                        <div className="info-item"><span className="label">Card Type</span><span className="value">Visa Platinum</span></div>
                        <div className="info-item"><span className="label">Valid Thru</span><span className="value">08/2028</span></div>
                        <div className="info-item"><span className="label">Status</span><span className="value" style={{ color: '#78ffd6' }}>Active ✓</span></div>
                    </div>
                </div>
            </div>
        </>
    );

    const renderTransactions = () => (
        <div className="glass-panel tx-full-card">
            <div className="card-header">
                <h2>All Transactions</h2>
                <div className="tx-filters">
                    <button className={`filter-btn ${txFilter === 'all' ? 'active' : ''}`} onClick={() => setTxFilter('all')}>All</button>
                    <button className={`filter-btn ${txFilter === 'credit' ? 'active' : ''}`} onClick={() => setTxFilter('credit')}>Income</button>
                    <button className={`filter-btn ${txFilter === 'debit' ? 'active' : ''}`} onClick={() => setTxFilter('debit')}>Expenses</button>
                </div>
            </div>
            <div className="tx-table-header">
                <span>Description</span>
                <span>Category</span>
                <span>Date</span>
                <span style={{ textAlign: 'right' }}>Amount</span>
            </div>
            <div className="tx-list">
                {filteredTransactions.map(tx => (
                    <div key={tx.id} className="tx-row fade-in">
                        <div className="tx-left" style={{ flex: 1 }}>
                            <div className={`tx-icon ${tx.type}`}>
                                {tx.type === 'credit' ? '↑' : '↓'}
                            </div>
                            <span className="tx-desc">{tx.description}</span>
                        </div>
                        <span className="tx-category">{tx.category}</span>
                        <span className="tx-date-col">{tx.date}</span>
                        <span className={`tx-amount ${tx.type}`}>
                            {tx.type === 'credit' ? '+' : '-'}${tx.amount.toFixed(2)}
                        </span>
                    </div>
                ))}
            </div>
            <div className="tx-summary">
                <div className="summary-item">
                    <span className="label">Total Credits</span>
                    <span className="value" style={{ color: '#78ffd6' }}>+₹5,747.44</span>
                </div>
                <div className="summary-item">
                    <span className="label">Total Debits</span>
                    <span className="value" style={{ color: '#ff6b6b' }}>-₹337.77</span>
                </div>
                <div className="summary-item">
                    <span className="label">Net</span>
                    <span className="value">₹5,409.67</span>
                </div>
            </div>
        </div>
    );

    const renderSettings = () => (
        <div className="settings-grid">
            <div className="glass-panel settings-card">
                <h2>Profile Settings</h2>
                <div className="settings-form">
                    <div className="form-group">
                        <label>Username</label>
                        <input type="text" className="form-input" value={user.username} readOnly />
                    </div>
                    <div className="form-group">
                        <label>Email</label>
                        <input type="text" className="form-input" value={user.email} readOnly />
                    </div>
                    <div className="form-group">
                        <label>Phone</label>
                        <input type="text" className="form-input" defaultValue="+91 98765 43210" />
                    </div>
                    <div className="form-group">
                        <label>Address</label>
                        <input type="text" className="form-input" defaultValue="123, MG Road, Bengaluru" />
                    </div>
                </div>
            </div>
            <div className="glass-panel settings-card">
                <h2>Preferences</h2>
                <div className="pref-list">
                    <div className="pref-item">
                        <div className="pref-info">
                            <span className="pref-title">Email Notifications</span>
                            <span className="pref-desc">Receive emails for transactions</span>
                        </div>
                        <label className="toggle"><input type="checkbox" defaultChecked /><span className="slider"></span></label>
                    </div>
                    <div className="pref-item">
                        <div className="pref-info">
                            <span className="pref-title">SMS Alerts</span>
                            <span className="pref-desc">Get SMS for large transactions</span>
                        </div>
                        <label className="toggle"><input type="checkbox" defaultChecked /><span className="slider"></span></label>
                    </div>
                    <div className="pref-item">
                        <div className="pref-info">
                            <span className="pref-title">Two-Factor Auth</span>
                            <span className="pref-desc">Extra security for your account</span>
                        </div>
                        <label className="toggle"><input type="checkbox" /><span className="slider"></span></label>
                    </div>
                    <div className="pref-item">
                        <div className="pref-info">
                            <span className="pref-title">Dark Mode</span>
                            <span className="pref-desc">Use dark theme</span>
                        </div>
                        <label className="toggle"><input type="checkbox" defaultChecked /><span className="slider"></span></label>
                    </div>
                    <div className="pref-item">
                        <div className="pref-info">
                            <span className="pref-title">Monthly Statement</span>
                            <span className="pref-desc">Auto-generate monthly reports</span>
                        </div>
                        <label className="toggle"><input type="checkbox" defaultChecked /><span className="slider"></span></label>
                    </div>
                </div>
            </div>
            <div className="glass-panel settings-card">
                <h2>Security</h2>
                <div className="settings-form">
                    <div className="form-group">
                        <label>Current Password</label>
                        <input type="password" className="form-input" placeholder="••••••••" />
                    </div>
                    <div className="form-group">
                        <label>New Password</label>
                        <input type="password" className="form-input" placeholder="Enter new password" />
                    </div>
                    <div className="form-group">
                        <label>Confirm Password</label>
                        <input type="password" className="form-input" placeholder="Confirm new password" />
                    </div>
                    <button className="btn-save">Update Password</button>
                </div>
            </div>
        </div>
    );

    return (
        <div className="dashboard-layout">
            {/* Sidebar */}
            <aside className="glass-panel sidebar">
                <div className="logo">TinyBank</div>
                <nav className="nav-links">
                    <a href="#" className={`nav-item ${activeView === 'overview' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setActiveView('overview'); }}>
                        <span className="nav-icon">📊</span> Overview
                    </a>
                    <a href="#" className={`nav-item ${activeView === 'transactions' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setActiveView('transactions'); }}>
                        <span className="nav-icon">💸</span> Transactions
                    </a>
                    <a href="#" className={`nav-item ${activeView === 'settings' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setActiveView('settings'); }}>
                        <span className="nav-icon">⚙️</span> Settings
                    </a>
                </nav>

                <div className="sidebar-actions">
                    <h4 className="sidebar-section-title">Quick Actions</h4>
                    <button className="sidebar-action-btn ai-btn" onClick={() => window.open('https://quick-code-six.vercel.app/', '_self')}>💬 Chat with AI</button>
                    <button className="sidebar-action-btn">🔄 Transfer Funds</button>
                    <button className="sidebar-action-btn">📥 Deposit Check</button>
                    <button className="sidebar-action-btn">📄 View Statement</button>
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
                    <h1 className="page-title">{pageTitles[activeView]}</h1>
                    <button onClick={logout} className="btn-logout">
                        Logout <span className="icon">→</span>
                    </button>
                </header>

                <div className="content-area">
                    {activeView === 'overview' && renderOverview()}
                    {activeView === 'transactions' && renderTransactions()}
                    {activeView === 'settings' && renderSettings()}
                </div>
            </main>

            <style>{`
                .dashboard-layout {
                    display: grid;
                    grid-template-columns: 280px 1fr;
                    min-height: 100vh;
                }

                /* Sidebar */
                .sidebar {
                    margin: 1rem;
                    display: flex;
                    flex-direction: column;
                    padding: 2rem;
                    border-radius: 24px;
                    align-self: start;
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
                    display: flex;
                    flex-direction: column;
                    gap: 0.5rem;
                    margin-bottom: 1.5rem;
                }

                .nav-item {
                    color: rgba(255,255,255,0.6);
                    text-decoration: none;
                    padding: 0.8rem 1rem;
                    border-radius: 12px;
                    transition: all 0.2s;
                    font-weight: 500;
                    display: flex;
                    align-items: center;
                    gap: 0.6rem;
                }

                .nav-icon { font-size: 1.1rem; }

                .nav-item:hover, .nav-item.active {
                    background: rgba(255,255,255,0.1);
                    color: white;
                }

                .nav-item.active {
                    border-left: 3px solid #78ffd6;
                    padding-left: calc(1rem - 3px);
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

                .ai-btn {
                    position: relative;
                    background: linear-gradient(135deg, rgba(120, 255, 214, 0.15), rgba(168, 255, 120, 0.08));
                    border: none;
                    color: #78ffd6;
                    font-weight: 600;
                    z-index: 1;
                    overflow: hidden;
                }

                .ai-btn::before {
                    content: '';
                    position: absolute;
                    inset: 0;
                    border-radius: 12px;
                    padding: 2px;
                    background: conic-gradient(
                        from var(--angle, 0deg),
                        #78ffd6, #a8ff78, #78ffd6, transparent, #78ffd6
                    );
                    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
                    mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
                    -webkit-mask-composite: xor;
                    mask-composite: exclude;
                    animation: rotateBorder 3s linear infinite;
                    z-index: -1;
                }

                @property --angle {
                    syntax: '<angle>';
                    initial-value: 0deg;
                    inherits: false;
                }

                @keyframes rotateBorder {
                    to { --angle: 360deg; }
                }

                .ai-btn:hover {
                    background: linear-gradient(135deg, rgba(120, 255, 214, 0.25), rgba(168, 255, 120, 0.15));
                    color: white;
                    box-shadow: 0 0 20px rgba(120, 255, 214, 0.3);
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
                    padding: 2rem 2rem 4rem;
                    overflow-y: auto;
                    min-height: 0;
                }

                .top-bar {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 2rem;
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

                .content-area {
                    display: flex;
                    flex-direction: column;
                    gap: 1.5rem;
                }

                /* Stats Row */
                .stats-row {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 1.5rem;
                }

                .stat-card {
                    padding: 1.5rem;
                    border-radius: 18px;
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                }

                .stat-icon {
                    width: 48px;
                    height: 48px;
                    border-radius: 14px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 1.4rem;
                    font-weight: bold;
                    flex-shrink: 0;
                }

                .stat-info { display: flex; flex-direction: column; }
                .stat-label { font-size: 0.8rem; color: rgba(255,255,255,0.5); margin-bottom: 0.3rem; }
                .stat-value { font-size: 1.4rem; font-weight: 700; }

                /* Balance Card */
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
                    margin-bottom: 1.5rem;
                    position: relative;
                    z-index: 1;
                }

                .card-header h2 { margin: 0; font-weight: 500; font-size: 1.2rem; }

                .badge {
                    background: rgba(76, 161, 175, 0.2);
                    color: #78ffd6;
                    padding: 0.4rem 0.8rem;
                    border-radius: 20px;
                    font-size: 0.75rem;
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

                /* Transaction List */
                .recent-tx-card, .tx-full-card {
                    padding: 2rem;
                    border-radius: 24px;
                }

                .tx-list {
                    display: flex;
                    flex-direction: column;
                }

                .tx-row {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 1rem 0;
                    border-bottom: 1px solid rgba(255,255,255,0.06);
                }

                .tx-row:last-child { border-bottom: none; }

                .tx-left {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                }

                .tx-icon {
                    width: 38px;
                    height: 38px;
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: bold;
                    font-size: 1rem;
                    flex-shrink: 0;
                }

                .tx-icon.credit {
                    background: rgba(120, 255, 214, 0.12);
                    color: #78ffd6;
                }

                .tx-icon.debit {
                    background: rgba(255, 107, 107, 0.12);
                    color: #ff6b6b;
                }

                .tx-details { display: flex; flex-direction: column; }
                .tx-desc { font-weight: 500; font-size: 0.95rem; }
                .tx-date { font-size: 0.8rem; color: rgba(255,255,255,0.4); margin-top: 2px; }
                .tx-category { color: rgba(255,255,255,0.5); font-size: 0.85rem; min-width: 100px; }
                .tx-date-col { color: rgba(255,255,255,0.5); font-size: 0.85rem; min-width: 110px; }

                .tx-amount {
                    font-weight: 600;
                    font-size: 1rem;
                    min-width: 100px;
                    text-align: right;
                }

                .tx-amount.credit { color: #78ffd6; }
                .tx-amount.debit { color: #ff6b6b; }

                .btn-view-all {
                    width: 100%;
                    margin-top: 1rem;
                    padding: 0.8rem;
                    background: rgba(255,255,255,0.05);
                    border: 1px solid rgba(255,255,255,0.1);
                    color: rgba(255,255,255,0.7);
                    border-radius: 12px;
                    cursor: pointer;
                    font-family: inherit;
                    font-size: 0.9rem;
                    transition: all 0.2s;
                }

                .btn-view-all:hover {
                    background: rgba(255,255,255,0.1);
                    color: white;
                }

                /* Transaction Filters */
                .tx-filters {
                    display: flex;
                    gap: 0.5rem;
                }

                .filter-btn {
                    background: rgba(255,255,255,0.05);
                    border: 1px solid rgba(255,255,255,0.1);
                    color: rgba(255,255,255,0.6);
                    padding: 0.4rem 1rem;
                    border-radius: 20px;
                    cursor: pointer;
                    font-family: inherit;
                    font-size: 0.8rem;
                    transition: all 0.2s;
                }

                .filter-btn.active, .filter-btn:hover {
                    background: rgba(120, 255, 214, 0.15);
                    color: #78ffd6;
                    border-color: rgba(120, 255, 214, 0.3);
                }

                .tx-table-header {
                    display: grid;
                    grid-template-columns: 2fr 1fr 1fr 1fr;
                    padding: 0.8rem 0;
                    border-bottom: 1px solid rgba(255,255,255,0.1);
                    color: rgba(255,255,255,0.4);
                    font-size: 0.75rem;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                }

                .tx-full-card .tx-row {
                    display: grid;
                    grid-template-columns: 2fr 1fr 1fr 1fr;
                }

                .tx-summary {
                    display: flex;
                    gap: 2rem;
                    padding-top: 1.5rem;
                    margin-top: 1rem;
                    border-top: 1px solid rgba(255,255,255,0.1);
                }

                .summary-item { display: flex; flex-direction: column; gap: 0.3rem; }

                /* Info Row */
                .info-row {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 1.5rem;
                }

                .info-card {
                    padding: 2rem;
                    border-radius: 24px;
                }

                .info-card h3 {
                    margin: 0 0 1.5rem 0;
                    font-weight: 500;
                    font-size: 1.1rem;
                }

                .info-list {
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                }

                .info-item {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                /* Settings */
                .settings-grid {
                    display: flex;
                    flex-direction: column;
                    gap: 1.5rem;
                }

                .settings-card {
                    padding: 2rem;
                    border-radius: 24px;
                }

                .settings-card h2 {
                    margin: 0 0 1.5rem 0;
                    font-weight: 500;
                    font-size: 1.2rem;
                }

                .settings-form {
                    display: flex;
                    flex-direction: column;
                    gap: 1.2rem;
                }

                .form-group {
                    display: flex;
                    flex-direction: column;
                    gap: 0.4rem;
                }

                .form-group label {
                    font-size: 0.8rem;
                    color: rgba(255,255,255,0.5);
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                }

                .form-input {
                    background: rgba(255,255,255,0.06);
                    border: 1px solid rgba(255,255,255,0.1);
                    color: white;
                    padding: 0.8rem 1rem;
                    border-radius: 12px;
                    font-family: inherit;
                    font-size: 0.95rem;
                    transition: border-color 0.2s;
                }

                .form-input:focus {
                    outline: none;
                    border-color: rgba(120, 255, 214, 0.4);
                }

                .btn-save {
                    background: linear-gradient(135deg, #78ffd6, #a8ff78);
                    border: none;
                    color: #1a1a1a;
                    padding: 0.8rem 2rem;
                    border-radius: 12px;
                    font-family: inherit;
                    font-weight: 600;
                    font-size: 0.95rem;
                    cursor: pointer;
                    transition: all 0.2s;
                    align-self: flex-start;
                }

                .btn-save:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 8px 20px rgba(120, 255, 214, 0.3);
                }

                /* Preferences */
                .pref-list {
                    display: flex;
                    flex-direction: column;
                }

                .pref-item {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 1rem 0;
                    border-bottom: 1px solid rgba(255,255,255,0.06);
                }

                .pref-item:last-child { border-bottom: none; }
                .pref-info { display: flex; flex-direction: column; }
                .pref-title { font-weight: 500; font-size: 0.95rem; }
                .pref-desc { font-size: 0.8rem; color: rgba(255,255,255,0.4); margin-top: 2px; }

                /* Toggle Switch */
                .toggle {
                    position: relative;
                    width: 48px;
                    height: 26px;
                    cursor: pointer;
                }

                .toggle input { opacity: 0; width: 0; height: 0; }

                .slider {
                    position: absolute;
                    inset: 0;
                    background: rgba(255,255,255,0.15);
                    border-radius: 26px;
                    transition: 0.3s;
                }

                .slider::before {
                    content: '';
                    position: absolute;
                    width: 20px;
                    height: 20px;
                    bottom: 3px;
                    left: 3px;
                    background: white;
                    border-radius: 50%;
                    transition: 0.3s;
                }

                .toggle input:checked + .slider {
                    background: linear-gradient(135deg, #78ffd6, #a8ff78);
                }

                .toggle input:checked + .slider::before {
                    transform: translateX(22px);
                }

                .fade-in { animation: fadeIn 0.5s ease-out; }
                @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
            `}</style>
        </div>
    );
};

export default Dashboard;
