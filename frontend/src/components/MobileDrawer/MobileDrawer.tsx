import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import styles from './MobileDrawer.module.css';
import { useAuth } from '../../contexts/AuthContext';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthAction?: (action: 'none' | 'login' | 'signup') => void;
}

const MobileDrawer: React.FC<MobileDrawerProps> = ({ isOpen, onClose, onAuthAction }) => {
  const { pathname } = useLocation();
  const { isAuthenticated, username, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    onAuthAction?.('none');
    onClose();
    navigate('/', { replace: true });
  };

  const handleAuthAction = (action: 'login' | 'signup') => {
    onAuthAction?.(action);
    onClose();
  };

  return (
    <>
      {/* Overlay */}
      <div 
        className={`${styles.overlay} ${isOpen ? styles.overlayOpen : ''}`}
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className={`${styles.drawer} ${isOpen ? styles.drawerOpen : ''}`}>
        {/* Header */}
        <div className={styles.drawerHeader}>
          <h2 className={styles.drawerTitle}>Sportify</h2>
          <button className={styles.closeButton} onClick={onClose}>
            <span className={styles.closeIcon}>×</span>
          </button>
        </div>

        {/* User Section */}
        {isAuthenticated && (
          <div className={styles.userSection}>
            <div className={styles.welcomeMessage}>
              Welcome{username ? `, ${username}` : ''}!
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className={styles.drawerNav}>
          <Link 
            to="/" 
            className={`${styles.drawerLink} ${pathname === '/' ? styles.drawerLinkActive : ''}`} 
            onClick={onClose}
          >
            Home
          </Link>
          <Link 
            to="/teams" 
            className={`${styles.drawerLink} ${pathname === '/teams' ? styles.drawerLinkActive : ''}`} 
            onClick={onClose}
          >
            Teams
          </Link>
          <Link 
            to="/matches" 
            className={`${styles.drawerLink} ${pathname === '/matches' ? styles.drawerLinkActive : ''}`} 
            onClick={onClose}
          >
            Matches
          </Link>
          <Link 
            to="/grounds" 
            className={`${styles.drawerLink} ${pathname === '/grounds' ? styles.drawerLinkActive : ''}`} 
            onClick={onClose}
          >
            Grounds
          </Link>
          <Link 
            to="/discussions" 
            className={`${styles.drawerLink} ${pathname === '/discussions' ? styles.drawerLinkActive : ''}`} 
            onClick={onClose}
          >
            Discussions
          </Link>
          <Link 
            to="/shop" 
            className={`${styles.drawerLink} ${pathname === '/shop' ? styles.drawerLinkActive : ''}`} 
            onClick={onClose}
          >
            Shop
          </Link>
          <Link 
            to="/tracking" 
            className={`${styles.drawerLink} ${pathname === '/tracking' ? styles.drawerLinkActive : ''}`} 
            onClick={onClose}
          >
            Tracking
          </Link>
          
          {/* Authenticated-only links */}
          {isAuthenticated && (
            <>
              <Link 
                to="/products" 
                className={`${styles.drawerLink} ${pathname === '/products' ? styles.drawerLinkActive : ''}`} 
                onClick={onClose}
              >
                Products
              </Link>
              <Link 
                to="/financial-statistics" 
                className={`${styles.drawerLink} ${pathname === '/financial-statistics' ? styles.drawerLinkActive : ''}`} 
                onClick={onClose}
              >
                Financial Reports
              </Link>
              <Link 
                to="/notifications" 
                className={`${styles.drawerLink} ${pathname === '/notifications' ? styles.drawerLinkActive : ''}`} 
                onClick={onClose}
              >
                Notifications
              </Link>
            </>
          )}
        </nav>

        {/* Auth Section */}
        <div className={styles.authSection}>
          {!isAuthenticated ? (
            <>
              <button
                className={`${styles.authButton} ${styles.signupBtn}`}
                onClick={() => handleAuthAction('signup')}
                type="button"
              >
                Create Account
              </button>
              <button
                className={`${styles.authButton} ${styles.loginBtn}`}
                onClick={() => handleAuthAction('login')}
                type="button"
              >
                Login
              </button>
            </>
          ) : (
            <button
              className={`${styles.authButton} ${styles.logoutBtn}`}
              onClick={handleLogout}
              type="button"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default MobileDrawer;