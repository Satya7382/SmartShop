import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { MapPin, Eye, Tag, Store, ArrowRight, Search, ShieldCheck } from 'lucide-react';
import './Home.css';

const Home = () => {
  const { user } = useAuth();

  const getDashboardPath = () => {
    if (!user) return '/register';
    switch (user.role) {
      case 'vendor': return '/vendor';
      case 'admin': return '/admin';
      default: return '/customer';
    }
  };

  return (
    <div className="page-wrapper">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="hero-section">
          <div className="container hero-content">
            <div className="hero-badge">🏪 Local Shop Discovery Platform</div>
            <h1 className="hero-title">
              Find <span className="text-gradient">Nearby Shops</span>,<br />
              Check Live Status
            </h1>
            <p className="hero-subtitle">
              Discover local shops within 5 km, check if they're open, view products
              and grab the best offers — all before you step out.
            </p>
            <div className="hero-actions">
              <Link to={getDashboardPath()} className="btn btn-primary btn-lg">
                {user ? 'Go to Dashboard' : 'Get Started'}
                <ArrowRight size={18} />
              </Link>
              <Link to="/about" className="btn btn-outline btn-lg">
                Learn More
              </Link>
            </div>
            <div className="hero-stats">
              <div className="hero-stat">
                <span className="hero-stat-value">5 km</span>
                <span className="hero-stat-label">Radius Search</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-value">Live</span>
                <span className="hero-stat-label">Shop Status</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-value">Free</span>
                <span className="hero-stat-label">To Use</span>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="features-section">
          <div className="container">
            <h2 className="section-title">How SmartShop Works</h2>
            <p className="section-subtitle">Simple steps to discover local businesses</p>
            <div className="grid grid-3 features-grid">
              <div className="feature-card animate-in">
                <div className="feature-icon">
                  <MapPin size={28} />
                </div>
                <h3>Enable Location</h3>
                <p>Allow location access and we'll find shops within 5 km of you automatically.</p>
              </div>
              <div className="feature-card animate-in">
                <div className="feature-icon">
                  <Eye size={28} />
                </div>
                <h3>Check Live Status</h3>
                <p>See which shops are open or closed right now. No wasted trips.</p>
              </div>
              <div className="feature-card animate-in">
                <div className="feature-icon">
                  <Tag size={28} />
                </div>
                <h3>View Products & Offers</h3>
                <p>Browse available products, check stock, and find the best deals nearby.</p>
              </div>
            </div>
          </div>
        </section>

        {/* For Vendors Section */}
        <section className="vendors-section">
          <div className="container">
            <div className="vendor-cta-card">
              <div className="vendor-cta-content">
                <h2>Are you a local vendor?</h2>
                <p>Register your shop, manage products, update status, and reach customers nearby — completely free.</p>
                <div className="vendor-features-list">
                  <div className="vendor-feature"><ShieldCheck size={16} /> Easy shop management</div>
                  <div className="vendor-feature"><Store size={16} /> Real-time status toggle</div>
                  <div className="vendor-feature"><Search size={16} /> Get discovered by nearby customers</div>
                </div>
                {!user && (
                  <Link to="/register" className="btn btn-primary">
                    Register as Vendor <ArrowRight size={16} />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Home;
