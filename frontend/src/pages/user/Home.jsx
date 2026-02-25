
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import ProductCard from '../../components/ProductCard';
import api from '../../utils/api';
import './Home.css';

// Hero Slides Data
const HERO_SLIDES = [
  {
    tag: 'New Arrivals 2025',
    title: ['Next-Gen', 'Electronics'],
    subtitle: 'Premium Raspberry Pi, Arduino, ESP32 & IoT components — curated for makers, engineers, and innovators.',
    gradient: 'linear-gradient(135deg, #fdfbf7 0%, #f5f0e8 50%, #e8dcc4 100%)'
  },
  {
    tag: 'IoT Essentials',
    title: ['Build The', 'Future Today'],
    subtitle: 'From microcontrollers to complete development boards — everything you need to bring your ideas to life.',
    gradient: 'linear-gradient(135deg, #ffffff 0%, #fdfbf7 50%, #f4e4c1 100%)'
  },
  {
    tag: 'Best Deals',
    title: ['Up to 40%', 'Off Today'],
    subtitle: 'Limited-time offers on ESP32, Arduino Mega, Raspberry Pi 5, sensors and much more.',
    gradient: 'linear-gradient(135deg, #f5f0e8 0%, #e8dcc4 50%, #f4e4c1 100%)'
  }
];

// Ticker Items
const TICKER_ITEMS = [
  'Raspberry Pi 5 — Now In Stock',
  'Free Shipping on Orders Over ₹999',
  'New Arduino Uno R4 Available',
  'ESP32 Starter Kits — 20% Off',
  'Same-Day Dispatch Before 3PM',
  '1000+ Electronics Components',
  'Genuine Products Only',
  'COD Available Nationwide'
];

// Features Data
const FEATURES = [
  {
    icon: 'bi-rocket-takeoff-fill',
    title: 'Fast Dispatch',
    description: 'Orders placed before 3 PM dispatched same day.'
  },
  {
    icon: 'bi-patch-check-fill',
    title: 'Genuine Products',
    description: '100% authentic from certified manufacturers.'
  },
  {
    icon: 'bi-shield-fill-check',
    title: 'Warranty & Support',
    description: 'Manufacturer warranty on all products. 24/7 support.'
  },
  {
    icon: 'bi-currency-rupee',
    title: 'Best Prices',
    description: 'Competitive pricing with deals for bulk & students.'
  },
  {
    icon: 'bi-box-seam-fill',
    title: 'Secure Packaging',
    description: 'Anti-static, shock-proof packaging every time.'
  },
  {
    icon: 'bi-arrow-repeat',
    title: 'Easy Returns',
    description: 'Hassle-free 7-day return and replacement policy.'
  }
];

// Testimonials Data
const TESTIMONIALS = [
  {
    stars: 5,
    text: 'Got my Raspberry Pi 5 in 24 hours — perfectly packaged. Best electronics store online!',
    name: 'Arjun Sharma',
    role: 'Electronics Engineer, Bangalore'
  },
  {
    stars: 5,
    text: 'Incredible variety of IoT components. Support helped me pick the right sensors for my project.',
    name: 'Priya Nair',
    role: 'IoT Developer, Pune'
  },
  {
    stars: 4,
    text: 'Prices are competitive and delivery is super fast. Arduino order was dispatched same day.',
    name: 'Rohit Verma',
    role: 'Student Maker, Delhi'
  }
];

// Contact Info
const CONTACT_INFO = [
  {
    icon: 'bi-envelope-fill',
    label: 'Email',
    value: 'support@softprinnovation.com'
  },
  {
    icon: 'bi-telephone-fill',
    label: 'Phone',
    value: '+91 98765 43210'
  },
  {
    icon: 'bi-geo-alt-fill',
    label: 'Location',
    value: 'Tech Park, Lucknow, UP, India'
  },
  {
    icon: 'bi-clock-fill',
    label: 'Hours',
    value: 'Mon–Sat: 9AM – 7PM IST'
  }
];

// Hero Stats
const HERO_STATS = [
  { number: '1K+', label: 'Products' },
  { number: '10K+', label: 'Customers' },
  { number: '99%', label: 'Satisfaction' },
  { number: '24h', label: 'Support' }
];

// Social Links
const SOCIAL_LINKS = [
  { icon: 'bi-facebook', href: '#', label: 'Facebook' },
  { icon: 'bi-instagram', href: '#', label: 'Instagram' },
  { icon: 'bi-twitter', href: '#', label: 'Twitter' },
  { icon: 'bi-youtube', href: '#', label: 'YouTube' },
  { icon: 'bi-linkedin', href: '#', label: 'LinkedIn' }
];

export default function Home() {
  // State Management
  const [currentSlide, setCurrentSlide] = useState(0);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  // Auto Slide Effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Fetch Categories
  useEffect(() => {
    api.get('/api/category')
      .then((response) => {
        setCategories(response.data.categories || []);
        setLoadingCategories(false);
      })
      .catch(() => setLoadingCategories(false));
  }, []);

  // Fetch Products
  useEffect(() => {
    api.get('/api/product?limit=8&status=active')
      .then((response) => {
        setProducts(response.data.products || []);
        setLoadingProducts(false);
      })
      .catch(() => setLoadingProducts(false));
  }, []);

  // Contact Form Handler
  const handleContactSubmit = () => {
    alert('Message sent! We will reply within 24 hours.');
    setContactForm({ name: '', email: '', subject: '', message: '' });
  };

  const currentSlideData = HERO_SLIDES[currentSlide];

  return (
    <div className="luxury-home-wrapper">
      {/* Decorative Particles */}
      <div className="luxury-particles"></div>

      <Navbar />

      {/* ══════════════════════════════════════════════════════════════
          HERO SECTION
      ══════════════════════════════════════════════════════════════ */}
      <section className="luxury-hero">
        {/* Background Slides */}
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={index}
            className={`hero-slide-bg ${index === currentSlide ? 'active' : ''}`}
            style={{ background: slide.gradient }}
          />
        ))}

        {/* Decorative Grid Overlay */}
        <div className="hero-grid-overlay"></div>

        <div className="container h-100">
          <div className="row align-items-center h-100">
            {/* Hero Content */}
            <div className="col-lg-7">
              <div className="hero-content">
                <div className="hero-eyebrow d-flex align-items-center mb-3">
                  <span className="eyebrow-line"></span>
                  <span className="eyebrow-text">{currentSlideData.tag}</span>
                </div>

                <h1 className="hero-title mb-4">
                  {currentSlideData.title[0]}
                  <br />
                  <span className="gradient-gold">{currentSlideData.title[1]}</span>
                </h1>

                <p className="hero-subtitle mb-4">
                  {currentSlideData.subtitle}
                </p>

                <div className="d-flex gap-3 mb-5 flex-wrap">
                  <Link to="/products" className="btn btn-gold">
                    Explore Products
                  </Link>
                  <Link to="/products" className="btn btn-outline-gold">
                    Browse Categories
                  </Link>
                </div>

                {/* Hero Stats */}
                <div className="hero-stats-wrapper d-flex gap-4 flex-wrap">
                  {HERO_STATS.map((stat, index) => (
                    <div key={index} className="hero-stat-item">
                      <div className="stat-number">{stat.number}</div>
                      <div className="stat-label">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="col-lg-5 mt-5 mt-lg-0">
              <div className="hero-circuit-card card-luxury p-4">
                <svg viewBox="0 0 400 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-100">
                  <rect width="400" height="260" fill="#fdfbf7" rx="8"/>
                  <path d="M20 130 H90 V70 H190" stroke="#d4af37" strokeWidth="2" opacity="0.4"/>
                  <path d="M20 150 H70 V190 H170 V230" stroke="#b8941f" strokeWidth="2" opacity="0.35"/>
                  <path d="M190 130 H280 V90 H380" stroke="#d4af37" strokeWidth="2" opacity="0.35"/>
                  <rect x="140" y="80" width="120" height="100" fill="#f5f0e8" stroke="#d4af37" strokeWidth="2" rx="4"/>
                  <text x="200" y="126" fill="#8b7355" fontSize="9" textAnchor="middle" fontFamily="Montserrat" fontWeight="600">RASPBERRY</text>
                  <text x="200" y="140" fill="#8b7355" fontSize="9" textAnchor="middle" fontFamily="Montserrat" fontWeight="600">Pi 5</text>
                  <text x="200" y="154" fill="#b8941f" fontSize="7" textAnchor="middle" opacity="0.7">BCM2712</text>
                  <rect x="20" y="50" width="88" height="58" fill="#ffffff" stroke="#b87333" strokeWidth="2" rx="4"/>
                  <text x="64" y="75" fill="#8b7355" fontSize="8" textAnchor="middle" fontFamily="Montserrat" fontWeight="600">ARDUINO</text>
                  <text x="64" y="88" fill="#8b7355" fontSize="7" textAnchor="middle" fontFamily="Montserrat" fontWeight="600">MEGA 2560</text>
                  <rect x="295" y="68" width="80" height="50" fill="#f5f0e8" stroke="#d4af37" strokeWidth="2" rx="4"/>
                  <text x="335" y="90" fill="#8b7355" fontSize="8" textAnchor="middle" fontFamily="Montserrat" fontWeight="600">ESP32</text>
                  <text x="335" y="103" fill="#b8941f" fontSize="7" textAnchor="middle" fontFamily="Montserrat" fontWeight="500">WiFi+BT</text>
                  <circle cx="40" cy="150" r="5" fill="#d4af37" opacity="0.9">
                    <animate attributeName="opacity" values="0.9;0.3;0.9" dur="1.4s" repeatCount="indefinite"/>
                  </circle>
                  <circle cx="60" cy="150" r="5" fill="#b87333" opacity="0.8">
                    <animate attributeName="opacity" values="0.8;0.3;0.8" dur="2s" repeatCount="indefinite"/>
                  </circle>
                  <circle cx="80" cy="150" r="5" fill="#d4af37" opacity="0.85">
                    <animate attributeName="opacity" values="0.85;0.3;0.85" dur="2.5s" repeatCount="indefinite"/>
                  </circle>
                  <circle r="3" fill="#d4af37" opacity="0.9">
                    <animateMotion path="M20,130 H90 V70 H190" dur="2s" repeatCount="indefinite"/>
                  </circle>
                  <circle r="3" fill="#b8941f" opacity="0.9">
                    <animateMotion path="M190,130 H280 V90 H380" dur="2.5s" repeatCount="indefinite"/>
                  </circle>
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="hero-indicators d-flex gap-2 justify-content-center">
          {HERO_SLIDES.map((_, index) => (
            <button
              key={index}
              className={`indicator-dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          TICKER SECTION
      ══════════════════════════════════════════════════════════════ */}
      <div className="luxury-ticker">
        <div className="ticker-track">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, index) => (
            <span key={index} className="ticker-item d-inline-flex align-items-center">
              <span className="ticker-dot"></span>
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          CATEGORIES SECTION
      ══════════════════════════════════════════════════════════════ */}
      <section className="luxury-section py-5">
        <div className="container">
          <div className="text-center mb-5">
            <div className="section-eyebrow d-inline-flex align-items-center mb-3">
              <span className="eyebrow-line"></span>
              <span className="eyebrow-text">Shop By Category</span>
              <span className="eyebrow-line"></span>
            </div>
            <h2 className="section-title mb-3">
              Browse <span className="gradient-gold">All Categories</span>
            </h2>
            <p className="section-subtitle mx-auto">
              From embedded systems to IoT sensors — find every component you need.
            </p>
          </div>

          {loadingCategories ? (
            <div className="row g-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="col-6 col-md-4 col-lg-2">
                  <div className="skeleton category-skeleton"></div>
                </div>
              ))}
            </div>
          ) : categories.length === 0 ? (
            <div className="empty-state py-5">
              <div className="empty-icon">
                <i className="bi bi-folder2-open"></i>
              </div>
              <h3>No Categories Yet</h3>
              <p>Admin can add categories from the dashboard.</p>
            </div>
          ) : (
            <div className="row g-3">
              {categories.map((category) => (
                <div key={category._id} className="col-6 col-md-4 col-lg-2">
                  <Link
                    to={`/products?category=${category._id}`}
                    className="category-card card-luxury text-decoration-none d-block h-100"
                  >
                    <div className="category-icon-wrapper mx-auto mb-3">
                      {category.picture ? (
                        <img
                          src={`http://localhost:5000/${category.picture}`}
                          alt={category.category}
                          className="category-icon-img"
                        />
                      ) : (
                        <i className="bi bi-box-seam"></i>
                      )}
                    </div>
                    <div className="category-name text-center">{category.category}</div>
                    <div className="category-link text-center">View Products →</div>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          FEATURED PRODUCTS SECTION
      ══════════════════════════════════════════════════════════════ */}
      <section className="luxury-section py-5">
        <div className="container">
          <div className="d-flex align-items-end justify-content-between mb-4 flex-wrap gap-3">
            <div>
              <div className="section-eyebrow d-inline-flex align-items-center mb-2">
                <span className="eyebrow-line"></span>
                <span className="eyebrow-text">Featured</span>
              </div>
              <h2 className="section-title mb-0">
                Top <span className="gradient-gold">Products</span>
              </h2>
            </div>
            <Link to="/products" className="btn btn-outline-gold btn-sm">
              View All <i className="bi bi-arrow-right ms-1"></i>
            </Link>
          </div>

          {loadingProducts ? (
            <div className="row g-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="col-6 col-md-6 col-lg-3">
                  <div className="skeleton product-skeleton"></div>
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="empty-state py-5">
              <div className="empty-icon">
                <i className="bi bi-bag-x"></i>
              </div>
              <h3>No Products Yet</h3>
              <p>Admin can add products from the dashboard.</p>
            </div>
          ) : (
            <div className="row g-4">
              {products.map((product) => (
                <div key={product._id} className="col-6 col-md-6 col-lg-3">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          FEATURES SECTION
      ══════════════════════════════════════════════════════════════ */}
      <section className="luxury-section py-5 bg-beige">
        <div className="container">
          <div className="text-center mb-5">
            <div className="section-eyebrow d-inline-flex align-items-center mb-3">
              <span className="eyebrow-line"></span>
              <span className="eyebrow-text">Why Choose Us</span>
              <span className="eyebrow-line"></span>
            </div>
            <h2 className="section-title mb-0">
              The <span className="gradient-gold">SoftproInnovation</span> Advantage
            </h2>
          </div>

          <div className="row g-4">
            {FEATURES.map((feature, index) => (
              <div key={index} className="col-md-6 col-lg-4">
                <div className="feature-card card-luxury d-flex align-items-start gap-3 h-100 p-4">
                  <div className="feature-icon">
                    <i className={`bi ${feature.icon}`}></i>
                  </div>
                  <div className="feature-content">
                    <h3 className="feature-title mb-2">{feature.title}</h3>
                    <p className="feature-description mb-0">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          CTA BANNER
      ══════════════════════════════════════════════════════════════ */}
      <section className="luxury-section py-5">
        <div className="container">
          <div className="cta-banner card-gold text-center p-5">
            <div className="cta-icon mb-3">⚡</div>
            <h2 className="cta-title mb-3">Ready to Start Building?</h2>
            <p className="cta-subtitle mb-4">
              Join thousands of engineers, students, and makers who trust SoftproInnovation.
            </p>
            <div className="d-flex gap-3 justify-content-center flex-wrap">
              <Link to="/products" className="btn btn-gold">
                Shop Now
              </Link>
              <Link to="/login?tab=register" className="btn btn-outline-gold">
                Create Account
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          TESTIMONIALS SECTION
      ══════════════════════════════════════════════════════════════ */}
      <section className="luxury-section py-5 bg-beige">
        <div className="container">
          <div className="text-center mb-5">
            <div className="section-eyebrow d-inline-flex align-items-center mb-3">
              <span className="eyebrow-line"></span>
              <span className="eyebrow-text">Reviews</span>
              <span className="eyebrow-line"></span>
            </div>
            <h2 className="section-title mb-0">
              What <span className="gradient-gold">Makers Say</span>
            </h2>
          </div>

          <div className="row g-4">
            {TESTIMONIALS.map((testimonial, index) => (
              <div key={index} className="col-md-6 col-lg-4">
                <div className="testimonial-card card-luxury p-4 h-100">
                  <div className="testimonial-stars mb-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <i
                        key={i}
                        className={`bi ${i < testimonial.stars ? 'bi-star-fill' : 'bi-star'}`}
                      ></i>
                    ))}
                  </div>
                  <p className="testimonial-text mb-4">"{testimonial.text}"</p>
                  <div className="testimonial-author">
                    <div className="author-name">{testimonial.name}</div>
                    <div className="author-role">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          CONTACT SECTION
      ══════════════════════════════════════════════════════════════ */}
      <section className="luxury-section py-5" id="contact">
        <div className="container">
          <div className="row g-5 align-items-center">
            {/* Contact Info */}
            <div className="col-lg-5">
              <div className="section-eyebrow d-inline-flex align-items-center mb-3">
                <span className="eyebrow-line"></span>
                <span className="eyebrow-text">Get In Touch</span>
              </div>
              <h2 className="section-title mb-3">
                Contact <span className="gradient-gold">Us</span>
              </h2>
              <p className="text-muted mb-4">
                Have a question about a product? Need bulk pricing? We're here to help.
              </p>

              {CONTACT_INFO.map((info, index) => (
                <div key={index} className="contact-info-item d-flex align-items-center gap-3 mb-3">
                  <div className="contact-icon">
                    <i className={`bi ${info.icon}`}></i>
                  </div>
                  <div className="contact-details">
                    <div className="contact-label">{info.label}</div>
                    <div className="contact-value">{info.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Contact Form */}
            <div className="col-lg-7">
              <div className="contact-form-wrapper card-luxury p-4">
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label-luxury">Full Name</label>
                    <input
                      type="text"
                      className="form-control form-control-luxury"
                      placeholder="John Doe"
                      value={contactForm.name}
                      onChange={(e) =>
                        setContactForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label-luxury">Email</label>
                    <input
                      type="email"
                      className="form-control form-control-luxury"
                      placeholder="you@example.com"
                      value={contactForm.email}
                      onChange={(e) =>
                        setContactForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label-luxury">Subject</label>
                    <input
                      type="text"
                      className="form-control form-control-luxury"
                      placeholder="Product inquiry..."
                      value={contactForm.subject}
                      onChange={(e) =>
                        setContactForm((prev) => ({ ...prev, subject: e.target.value }))
                      }
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label-luxury">Message</label>
                    <textarea
                      className="form-control form-control-luxury"
                      rows="5"
                      placeholder="Describe your requirement..."
                      value={contactForm.message}
                      onChange={(e) =>
                        setContactForm((prev) => ({ ...prev, message: e.target.value }))
                      }
                    ></textarea>
                  </div>
                  <div className="col-12">
                    <button
                      className="btn btn-gold w-100"
                      onClick={handleContactSubmit}
                    >
                      Send Message <i className="bi bi-send ms-2"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          FOOTER
      ══════════════════════════════════════════════════════════════ */}
      <footer className="luxury-footer">
        <div className="container">
          <div className="row g-4 pb-4 border-bottom border-gold">
            {/* Brand Column */}
            <div className="col-lg-4">
              <div className="footer-brand mb-3">
                Softpro<span className="text-gold">Innovation</span>
              </div>
              <p className="footer-description mb-4">
                Your one-stop shop for premium electronics — Raspberry Pi, Arduino, ESP32,
                sensors, modules, and everything in between.
              </p>
              
              {/* Social Links */}
              <div className="d-flex gap-2 mb-4">
                {SOCIAL_LINKS.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="social-link"
                    aria-label={social.label}
                  >
                    <i className={`bi ${social.icon}`}></i>
                  </a>
                ))}
              </div>

              {/* Newsletter */}
              <div className="newsletter-box">
                <label className="form-label-luxury mb-2">Newsletter</label>
                <div className="d-flex gap-2">
                  <input
                    type="email"
                    className="form-control form-control-luxury"
                    placeholder="Enter your email..."
                  />
                  <button className="btn btn-gold">Subscribe</button>
                </div>
              </div>
            </div>

            {/* Navigation Column */}
            <div className="col-6 col-lg-2">
              <h6 className="footer-heading mb-3">Navigation</h6>
              <ul className="footer-links list-unstyled">
                <li><Link to="/home">Home</Link></li>
                <li><Link to="/products">Products</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>

            {/* Account Column */}
            <div className="col-6 col-lg-2">
              <h6 className="footer-heading mb-3">Account</h6>
              <ul className="footer-links list-unstyled">
                <li><Link to="/login">Login</Link></li>
                <li><Link to="/login?tab=register">Register</Link></li>
                <li><Link to="/dashboard">Dashboard</Link></li>
                <li><Link to="/cart">My Cart</Link></li>
                <li><Link to="/orders">My Orders</Link></li>
              </ul>
            </div>

            {/* Products Column */}
            <div className="col-6 col-lg-2">
              <h6 className="footer-heading mb-3">Products</h6>
              <ul className="footer-links list-unstyled">
                <li><Link to="/products">Raspberry Pi</Link></li>
                <li><Link to="/products">Arduino</Link></li>
                <li><Link to="/products">ESP32</Link></li>
                <li><Link to="/products">Sensors</Link></li>
                <li><Link to="/products">Modules</Link></li>
              </ul>
            </div>

            {/* Support Column */}
            <div className="col-6 col-lg-2">
              <h6 className="footer-heading mb-3">Support</h6>
              <ul className="footer-links list-unstyled">
                <li><Link to="/contact">Contact</Link></li>
                <li><Link to="#">FAQ</Link></li>
                <li><Link to="#">Shipping</Link></li>
                <li><Link to="#">Returns</Link></li>
                <li><Link to="#">Privacy</Link></li>
              </ul>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="footer-bottom d-flex justify-content-between align-items-center flex-wrap gap-3 py-4">
            <div className="footer-copyright">
              © 2025 SoftproInnovation. All rights reserved.
            </div>
            <div className="d-flex align-items-center gap-3">
              <span className="text-gold fw-semibold">Made in India 🇮🇳</span>
              <span className="text-muted">|</span>
              <span className="text-muted">Powering Makers Everywhere</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}