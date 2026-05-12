import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LoadingSpinner from '../components/LoadingSpinner';
import { getShopByIdAPI, toggleFavoriteAPI, checkFavoriteAPI } from '../services/api';
import { MapPin, Clock, Tag, Package, Heart, ArrowLeft, Phone, Mail } from 'lucide-react';
import './ShopDetails.css';

const ShopDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [shop, setShop] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    fetchShop();
    if (user) checkFav();
  }, [id, user]);

  const fetchShop = async () => {
    try {
      const { data } = await getShopByIdAPI(id);
      setShop(data);
    } catch (err) {
      console.error('Failed to fetch shop');
    }
    setLoading(false);
  };

  const checkFav = async () => {
    try {
      const { data } = await checkFavoriteAPI(id);
      setIsFav(data.isFavorite);
    } catch (err) { /* silent */ }
  };

  const handleToggleFav = async () => {
    try {
      const { data } = await toggleFavoriteAPI(id);
      setIsFav(data.isFavorite);
    } catch (err) { /* silent */ }
  };

  if (loading) return <><Navbar /><LoadingSpinner /></>;
  if (!shop) return <><Navbar /><div className="container" style={{ padding: '60px 0', textAlign: 'center' }}><h2>Shop not found</h2></div></>;

  const isOpen = shop.computedStatus === 'open' || shop.status === 'open';

  return (
    <div className="page-wrapper">
      <Navbar />
      <main className="page-content">
        <div className="container">
          <Link to={user?.role === 'customer' ? '/customer' : '/'} className="back-link">
            <ArrowLeft size={16} /> Back
          </Link>

          <div className="shop-detail-header">
            <div className="shop-detail-info">
              <div className="shop-detail-icon">🏪</div>
              <div>
                <h1>{shop.shopName}</h1>
                <p className="shop-detail-category">{shop.category}</p>
              </div>
            </div>
            <div className="shop-detail-actions">
              <span className={`badge ${isOpen ? 'badge-open' : 'badge-closed'}`} style={{ fontSize: '14px', padding: '8px 16px' }}>
                <span className={`status-dot ${isOpen ? 'status-dot-open' : 'status-dot-closed'}`}></span>
                {isOpen ? 'Open Now' : 'Closed'}
              </span>
              {user && (
                <button className={`btn ${isFav ? 'btn-danger' : 'btn-outline'} btn-sm`} onClick={handleToggleFav}>
                  <Heart size={16} fill={isFav ? 'currentColor' : 'none'} />
                  {isFav ? 'Favorited' : 'Favorite'}
                </button>
              )}
            </div>
          </div>

          <div className="shop-detail-grid">
            <div className="shop-detail-main">
              {shop.description && (
                <div className="card" style={{ marginBottom: '24px' }}>
                  <div className="card-body">
                    <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '8px' }}>About</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>{shop.description}</p>
                  </div>
                </div>
              )}

              {shop.offer && (
                <div className="shop-detail-offer">
                  <Tag size={18} />
                  <div>
                    <strong>Current Offer</strong>
                    <p>{shop.offer}</p>
                  </div>
                </div>
              )}

              <h2 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Package size={20} /> Products ({shop.products?.length || 0})
              </h2>

              {(!shop.products || shop.products.length === 0) ? (
                <div className="empty-state">
                  <Package size={40} />
                  <h3>No products listed</h3>
                  <p>This shop hasn't added any products yet</p>
                </div>
              ) : (
                <div className="product-grid">
                  {shop.products.map(p => (
                    <div key={p._id} className="product-card card">
                      <div className="card-body">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <div>
                            <h4 className="product-name">{p.name}</h4>
                            <p className="product-category-tag">{p.category}</p>
                          </div>
                          <span className={`badge ${p.stockStatus === 'Available' ? 'badge-available' : 'badge-out-of-stock'}`}>
                            {p.stockStatus}
                          </span>
                        </div>
                        {p.description && <p className="product-desc">{p.description}</p>}
                        <div className="product-footer">
                          <span className="product-price">₹{p.price}</span>
                          {p.offer && <span className="product-offer"><Tag size={12} /> {p.offer}</span>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="shop-detail-sidebar">
              <div className="card">
                <div className="card-body">
                  <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '16px' }}>Shop Info</h3>
                  <div className="info-row"><MapPin size={16} /><span>{shop.address}</span></div>
                  <div className="info-row"><Clock size={16} /><span>{shop.openingTime} — {shop.closingTime}</span></div>
                  {shop.vendorId?.email && <div className="info-row"><Mail size={16} /><span>{shop.vendorId.email}</span></div>}
                  {shop.vendorId?.phone && <div className="info-row"><Phone size={16} /><span>{shop.vendorId.phone}</span></div>}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ShopDetails;
