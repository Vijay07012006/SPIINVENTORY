import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import './Navbar.css';
import logo from './../assets/spi.png'
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, admin, logoutUser, logoutAdmin, cartCount } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Scroll Effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Logout Handler
  const handleLogout = () => {
    if (admin) {
      logoutAdmin();
      toast.info('Admin logged out successfully.');
    } else {
      logoutUser();
      toast.info('Logged out successfully.');
    }
    navigate('/home');
  };

  // Active Link Checker
  const isActive = (path) => location.pathname === path ? 'active' : '';

  // Navigation Links
  const navLinks = [
    { label: 'Home', path: '/home' },
    { label: 'Products', path: '/products' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' }
  ];

  return (
    <>
      {/* Main Navbar */}
      <nav className={`luxury-navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container-fluid px-4">
          <div className="row align-items-center w-100">
            
            {/* Logo Section */}
            <div className="col-auto">
              <Link to="/home" className="navbar-logo d-flex align-items-center text-decoration-none">
                <div className="logo-container position-relative">
                  <img 
                    src= {logo}
                    alt="SoftPro Innovation Logo" 
                    className="logo-img"
                    title="SOFTPRO INNOVATION"
                  />
                </div>
                <div className="logo-text-wrapper ms-3 d-none d-md-block">
                  <span className="logo-text">
                    Softpro<span className="text-gold">Innovation</span>
                  </span>
                  <div className="logo-tagline">Luxury Solutions</div>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <div className="col d-none d-lg-block">
              <ul className="nav-links-desktop d-flex align-items-center justify-content-center list-unstyled mb-0">
                {navLinks.map(({ label, path }) => (
                  <li key={path} className="nav-item">
                    <Link 
                      to={path} 
                      className={`nav-link-luxury ${isActive(path)}`}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
                {admin && (
                  <li className="nav-item">
                    <Link 
                      to="/admin/home" 
                      className={`nav-link-luxury nav-link-admin ${isActive('/admin/home')}`}
                    >
                      <i className="bi bi-gear-fill me-1"></i>
                      Admin
                    </Link>
                  </li>
                )}
              </ul>
            </div>

            {/* Desktop Actions */}
            <div className="col-auto d-none d-lg-flex align-items-center">
              <div className="navbar-actions d-flex align-items-center gap-2">
                
                {/* Cart Button */}
                <Link to="/cart" className="btn-icon-luxury position-relative">
                  <i className="bi bi-bag"></i>
                  {cartCount > 0 && (
                    <span className="cart-badge position-absolute">
                      {cartCount}
                    </span>
                  )}
                </Link>

                {/* User Actions */}
                {user || admin ? (
                  <>
                    <Link 
                      to={admin ? '/admin/home' : '/dashboard'} 
                      className="btn btn-outline-gold btn-sm"
                    >
                      <i className={`bi ${admin ? 'bi-shield-fill-check' : 'bi-person-circle'} me-1`}></i>
                      {admin ? 'Admin Panel' : user?.name?.split(' ')[0]}
                    </Link>
                    <button 
                      className="btn btn-luxury btn-sm"
                      onClick={handleLogout}
                    >
                      <i className="bi bi-box-arrow-right me-1"></i>
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/login" className="btn btn-outline-gold btn-sm">
                      Login
                    </Link>
                    <Link to="/login?tab=register" className="btn btn-gold btn-sm">
                      Register
                    </Link>
                  </>
                )}
              </div>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="col-auto d-lg-none">
              <button 
                className={`hamburger-luxury ${menuOpen ? 'open' : ''}`}
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle Menu"
              >
                <span></span>
                <span></span>
                <span></span>
              </button>
            </div>

          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu-luxury ${menuOpen ? 'open' : ''}`}>
        <div className="container py-4">
          
          {/* Mobile Navigation Links */}
          <ul className="mobile-nav-list list-unstyled mb-4">
            {navLinks.map(({ label, path }) => (
              <li key={path} className="mobile-nav-item">
                <Link 
                  to={path} 
                  className={`mobile-nav-link ${isActive(path)}`}
                >
                  {label}
                </Link>
              </li>
            ))}
            {admin && (
              <li className="mobile-nav-item">
                <Link 
                  to="/admin/home" 
                  className={`mobile-nav-link ${isActive('/admin/home')}`}
                >
                  <i className="bi bi-gear-fill me-2"></i>
                  Admin Panel
                </Link>
              </li>
            )}
            {(user || admin) && (
              <li className="mobile-nav-item">
                <Link 
                  to={admin ? '/admin/home' : '/dashboard'} 
                  className="mobile-nav-link"
                >
                  <i className="bi bi-speedometer2 me-2"></i>
                  Dashboard
                </Link>
              </li>
            )}
          </ul>

          {/* Mobile Actions */}
          <div className="mobile-actions d-flex flex-column gap-2">
            <Link to="/cart" className="btn btn-outline-gold w-100">
              <i className="bi bi-bag me-2"></i>
              Cart ({cartCount})
            </Link>
            
            {user || admin ? (
              <button 
                className="btn btn-luxury w-100"
                onClick={handleLogout}
              >
                <i className="bi bi-box-arrow-right me-2"></i>
                Logout
              </button>
            ) : (
              <>
                <Link to="/login" className="btn btn-outline-gold w-100">
                  Login
                </Link>
                <Link to="/login?tab=register" className="btn btn-gold w-100">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div 
          className="mobile-overlay"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}
    </>
  );
}