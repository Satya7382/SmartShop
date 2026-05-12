import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Store, User, Mail, Lock, Phone, MapPin, Clock } from 'lucide-react';
import './Auth.css';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', password: '', role: 'customer',
    shopName: '', shopCategory: '', shopAddress: '',
    latitude: '', longitude: '', openingTime: '09:00', closingTime: '21:00',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setFormData({
            ...formData,
            latitude: pos.coords.latitude.toFixed(6),
            longitude: pos.coords.longitude.toFixed(6),
          });
        },
        () => alert('Unable to get location. Please enter manually.')
      );
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const payload = {
        ...formData,
        latitude: formData.latitude ? parseFloat(formData.latitude) : 0,
        longitude: formData.longitude ? parseFloat(formData.longitude) : 0,
      };
      const data = await register(payload);
      switch (data.role) {
        case 'vendor': navigate('/vendor'); break;
        case 'admin': navigate('/admin'); break;
        default: navigate('/customer');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-card" style={{ maxWidth: '520px' }}>
        <div className="auth-header">
          <Link to="/" className="auth-logo"><Store size={32} /></Link>
          <h1>Create Account</h1>
          <p>Join SmartShop as a customer or vendor</p>
        </div>

        {error && <div className="form-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <div className="form-input-icon">
              <User size={18} className="icon" />
              <input type="text" required className="form-input" placeholder="John Doe" value={formData.name} onChange={(e) => handleChange('name', e.target.value)} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <div className="form-input-icon">
              <Mail size={18} className="icon" />
              <input type="email" required className="form-input" placeholder="you@example.com" value={formData.email} onChange={(e) => handleChange('email', e.target.value)} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <div className="form-input-icon">
              <Phone size={18} className="icon" />
              <input type="tel" required className="form-input" placeholder="9876543210" value={formData.phone} onChange={(e) => handleChange('phone', e.target.value)} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <div className="form-input-icon">
              <Lock size={18} className="icon" />
              <input type="password" required minLength={6} className="form-input" placeholder="Minimum 6 characters" value={formData.password} onChange={(e) => handleChange('password', e.target.value)} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">I am a...</label>
            <div className="role-selector">
              <div className={`role-option ${formData.role === 'customer' ? 'active' : ''}`} onClick={() => handleChange('role', 'customer')}>
                🛒 Customer
              </div>
              <div className={`role-option ${formData.role === 'vendor' ? 'active' : ''}`} onClick={() => handleChange('role', 'vendor')}>
                🏪 Vendor
              </div>
            </div>
          </div>

          {formData.role === 'vendor' && (
            <div className="vendor-fields">
              <div className="vendor-fields-title"><Store size={16} /> Shop Details</div>

              <div className="form-group">
                <label className="form-label">Shop Name</label>
                <input type="text" required className="form-input" placeholder="My Awesome Shop" value={formData.shopName} onChange={(e) => handleChange('shopName', e.target.value)} />
              </div>

              <div className="form-group">
                <label className="form-label">Shop Category</label>
                <select className="form-select" value={formData.shopCategory} onChange={(e) => handleChange('shopCategory', e.target.value)} required>
                  <option value="">Select category</option>
                  <option value="Grocery">Grocery</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Clothing">Clothing</option>
                  <option value="Food & Restaurant">Food & Restaurant</option>
                  <option value="Pharmacy">Pharmacy</option>
                  <option value="Hardware">Hardware</option>
                  <option value="Stationery">Stationery</option>
                  <option value="General Store">General Store</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Shop Address</label>
                <input type="text" required className="form-input" placeholder="123 Main Street, City" value={formData.shopAddress} onChange={(e) => handleChange('shopAddress', e.target.value)} />
              </div>

              <div className="form-group">
                <label className="form-label">Shop Location</label>
                <div className="form-row">
                  <input type="number" step="any" required className="form-input" placeholder="Latitude" value={formData.latitude} onChange={(e) => handleChange('latitude', e.target.value)} />
                  <input type="number" step="any" required className="form-input" placeholder="Longitude" value={formData.longitude} onChange={(e) => handleChange('longitude', e.target.value)} />
                </div>
                <button type="button" className="btn btn-secondary btn-sm location-btn" onClick={handleGetLocation}>
                  <MapPin size={14} /> Use My Current Location
                </button>
              </div>

              <div className="form-group">
                <label className="form-label">Business Hours</label>
                <div className="form-row">
                  <div>
                    <small style={{ color: 'var(--text-muted)', fontSize: '12px' }}>Opening</small>
                    <input type="time" className="form-input" value={formData.openingTime} onChange={(e) => handleChange('openingTime', e.target.value)} />
                  </div>
                  <div>
                    <small style={{ color: 'var(--text-muted)', fontSize: '12px' }}>Closing</small>
                    <input type="time" className="form-input" value={formData.closingTime} onChange={(e) => handleChange('closingTime', e.target.value)} />
                  </div>
                </div>
              </div>
            </div>
          )}

          <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: '20px' }} disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p className="auth-footer-text">
          Already have an account? <Link to="/login" className="auth-link">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
