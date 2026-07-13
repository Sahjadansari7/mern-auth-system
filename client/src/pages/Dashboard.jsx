import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getInitials = (name = '') =>
    name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric', month: 'long', day: 'numeric',
    });
  };

  const stats = [
    { icon: '🔐', label: 'Auth Method', value: 'JWT Token' },
    { icon: '🛡️', label: 'Password Hash', value: 'bcrypt (10 rounds)' },
    { icon: '⏱️', label: 'Token Expiry', value: '7 Days' },
    { icon: '📅', label: 'Member Since', value: formatDate(user?.createdAt) },
  ];

  return (
    <div className="dashboard-page">
      <div className="blob blob-1" />
      <div className="blob blob-2" />

      <div className="dashboard-container">
        {/* Welcome Hero */}
        <div className="welcome-card">
          <div className="welcome-avatar">
            {getInitials(user?.name)}
          </div>
          <div className="welcome-text">
            <p className="welcome-greeting">Welcome back 👋</p>
            <h1 className="welcome-name">{user?.name}</h1>
            <p className="welcome-email">{user?.email}</p>
          </div>
          <button
            id="dashboard-logout-btn"
            className="btn btn-outline dashboard-logout"
            onClick={handleLogout}
          >
            <span>Logout</span>
            <span>→</span>
          </button>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          {stats.map((stat, i) => (
            <div className="stat-card" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="stat-icon">{stat.icon}</div>
              <div>
                <p className="stat-label">{stat.label}</p>
                <p className="stat-value">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Security Info Card */}
        <div className="info-card">
          <h2 className="info-title">🔒 Security Overview</h2>
          <div className="info-items">
            <div className="info-item">
              <div className="info-item-dot info-dot-green" />
              <div>
                <p className="info-item-title">Password Hashed</p>
                <p className="info-item-desc">Your password is securely hashed with bcrypt (10 salt rounds) — never stored in plain text.</p>
              </div>
            </div>
            <div className="info-item">
              <div className="info-item-dot info-dot-blue" />
              <div>
                <p className="info-item-title">JWT Authentication</p>
                <p className="info-item-desc">Your session is secured using a signed JSON Web Token valid for 7 days. Stored in localStorage.</p>
              </div>
            </div>
            <div className="info-item">
              <div className="info-item-dot info-dot-purple" />
              <div>
                <p className="info-item-title">Protected Routes</p>
                <p className="info-item-desc">All sensitive pages require a valid token. Invalid or expired tokens redirect you to login automatically.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Account Details */}
        <div className="details-card">
          <h2 className="info-title">👤 Account Details</h2>
          <div className="details-grid">
            <div className="detail-item">
              <span className="detail-label">User ID</span>
              <span className="detail-value detail-mono">{user?.id || '—'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Full Name</span>
              <span className="detail-value">{user?.name || '—'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Email</span>
              <span className="detail-value">{user?.email || '—'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Joined</span>
              <span className="detail-value">{formatDate(user?.createdAt)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
