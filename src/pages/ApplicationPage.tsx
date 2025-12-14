import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

export const ApplicationPage: React.FC = () => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="app-container">
      <div className="app-header">
        <div className="header-content">
          <h1 className="app-title">Gate Portal</h1>
          <div className="user-info">
            <span className="user-name">Welcome, {user?.firstName} {user?.lastName}!</span>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleLogout}
            >
              Logout
            </Button>
          </div>
        </div>
      </div>
      
      <main className="app-main">
        <div className="dashboard-container">
          <Card>
            <div className="profile-header">
              <div className="profile-avatar">
                <div className="avatar-circle">
                  {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
                </div>
              </div>
              <div className="profile-info">
                <h2 className="profile-name">{user?.firstName} {user?.lastName}</h2>
                <p className="profile-email">{user?.email}</p>
                <span className="profile-status">Active</span>
              </div>
            </div>
          </Card>

          <div className="dashboard-grid">
            <Card>
              <div className="stat-card">
                <div className="stat-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                    <circle cx="8.5" cy="7" r="4"/>
                    <path d="m22 2l-5 10-5-5 5-10"/>
                  </svg>
                </div>
                <div className="stat-content">
                  <h3 className="stat-title">Account ID</h3>
                  <p className="stat-value">{user?.id?.slice(-8) || '1001'}</p>
                </div>
              </div>
            </Card>

            <Card>
              <div className="stat-card">
                <div className="stat-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <polygon points="10,8 16,12 10,16 10,8"/>
                  </svg>
                </div>
                <div className="stat-content">
                  <h3 className="stat-title">Session Status</h3>
                  <p className="stat-value">Active</p>
                </div>
              </div>
            </Card>

            <Card>
              <div className="stat-card">
                <div className="stat-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                    <line x1="16" y1="2" x2="16" y2="6"/>
                    <line x1="8" y1="2" x2="8" y2="6"/>
                    <line x1="3" y1="10" x2="21" y2="10"/>
                  </svg>
                </div>
                <div className="stat-content">
                  <h3 className="stat-title">Member Since</h3>
                  <p className="stat-value">Today</p>
                </div>
              </div>
            </Card>
          </div>

          <Card>
            <div className="welcome-section">
              <h3 className="section-title">Welcome to Gate Portal</h3>
              <p className="section-description">
                You have successfully authenticated and gained access to your secure dashboard. 
                This production-ready application demonstrates modern React TypeScript architecture 
                with comprehensive user authentication and session management.
              </p>
              
              <div className="features-grid">
                <div className="feature-item">
                  <div className="feature-icon">🔐</div>
                  <div className="feature-text">
                    <h4>Secure Authentication</h4>
                    <p>JWT-based authentication with localStorage persistence</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">⚡</div>
                  <div className="feature-text">
                    <h4>Fast Performance</h4>
                    <p>Built with Vite and optimized for production deployment</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">🎨</div>
                  <div className="feature-text">
                    <h4>Modern Design</h4>
                    <p>Beautiful glassmorphism UI with smooth animations</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">🔧</div>
                  <div className="feature-text">
                    <h4>TypeScript Ready</h4>
                    <p>Full type safety and developer experience</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
};