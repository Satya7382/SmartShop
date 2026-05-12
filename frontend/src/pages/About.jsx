import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { MapPin, Eye, Tag, Store, Users, ShieldCheck } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <div className="page-wrapper">
      <Navbar />
      <main className="page-content">
        <div className="container">
          <div className="about-hero">
            <h1>About SmartShop</h1>
            <p>A real-time shop status and inventory visibility platform for local businesses and their customers.</p>
          </div>

          <div className="about-section">
            <h2>What is SmartShop?</h2>
            <p>SmartShop is a local shop discovery platform that helps customers find nearby shops within a 5 km radius, check whether they're open or closed, view available products, and see offers — all before visiting the shop.</p>
            <p>For vendors, SmartShop provides a simple dashboard to manage their shop profile, products, stock availability, and offers in real-time.</p>
          </div>

          <div className="about-section">
            <h2>How It Works</h2>
            <div className="grid grid-3 about-steps">
              <div className="about-step">
                <div className="about-step-num">1</div>
                <h3>Sign Up</h3>
                <p>Create an account as a Customer or Vendor. Vendors set up their shop profile during registration.</p>
              </div>
              <div className="about-step">
                <div className="about-step-num">2</div>
                <h3>Enable Location</h3>
                <p>Customers enable location access to discover shops within 5 km, sorted by distance.</p>
              </div>
              <div className="about-step">
                <div className="about-step-num">3</div>
                <h3>Explore & Discover</h3>
                <p>Browse shops, check live status, view products, check stock, and find the best offers.</p>
              </div>
            </div>
          </div>

          <div className="about-section">
            <h2>Key Features</h2>
            <div className="grid grid-2 about-features">
              <div className="about-feature-item">
                <MapPin size={20} />
                <div>
                  <h4>Geolocation Search</h4>
                  <p>Find shops within 5 km using Haversine formula-based distance calculation.</p>
                </div>
              </div>
              <div className="about-feature-item">
                <Eye size={20} />
                <div>
                  <h4>Live Shop Status</h4>
                  <p>See which shops are open or closed in real-time with manual toggle and time-based status.</p>
                </div>
              </div>
              <div className="about-feature-item">
                <Tag size={20} />
                <div>
                  <h4>Products & Offers</h4>
                  <p>View product listings, prices, stock availability, and active discount offers.</p>
                </div>
              </div>
              <div className="about-feature-item">
                <Users size={20} />
                <div>
                  <h4>Role-Based Access</h4>
                  <p>Three user roles: Customer, Vendor, and Admin — each with their own dashboard.</p>
                </div>
              </div>
              <div className="about-feature-item">
                <Store size={20} />
                <div>
                  <h4>Vendor Management</h4>
                  <p>Vendors can manage shop details, add/edit/delete products, and update stock status.</p>
                </div>
              </div>
              <div className="about-feature-item">
                <ShieldCheck size={20} />
                <div>
                  <h4>Admin Dashboard</h4>
                  <p>Admins can approve vendors, manage shops, and view platform-wide statistics.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="about-section">
            <h2>Tech Stack</h2>
            <div className="tech-stack-grid">
              <div className="tech-item">React.js</div>
              <div className="tech-item">Node.js</div>
              <div className="tech-item">Express.js</div>
              <div className="tech-item">MongoDB</div>
              <div className="tech-item">JWT Auth</div>
              <div className="tech-item">Geolocation API</div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default About;
