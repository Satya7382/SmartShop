import { Link } from 'react-router-dom';
import { MapPin, Package, Tag, Heart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { toggleFavoriteAPI } from '../services/api';
import { useState } from 'react';
import './ShopCard.css';

const ShopCard = ({ shop, isFavorite: initialFav = false, onFavoriteChange }) => {
  const { user } = useAuth();
  const [isFav, setIsFav] = useState(initialFav);
  const [favLoading, setFavLoading] = useState(false);

  const status = shop.computedStatus || shop.status;
  const isOpen = status === 'open';

  const handleFavorite = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user || favLoading) return;

    setFavLoading(true);
    try {
      const { data } = await toggleFavoriteAPI(shop._id);
      setIsFav(data.isFavorite);
      if (onFavoriteChange) onFavoriteChange(shop._id, data.isFavorite);
    } catch (err) {
      console.error('Favorite toggle failed');
    }
    setFavLoading(false);
  };

  return (
    <Link to={`/shop/${shop._id}`} className="shop-card card animate-in">
      <div className="card-body">
        <div className="shop-card-header">
          <div className="shop-card-icon">
            <span className="shop-category-icon">🏪</span>
          </div>
          <div className="shop-card-info">
            <h3 className="shop-card-name">{shop.shopName}</h3>
            <p className="shop-card-category">{shop.category}</p>
          </div>
          {user && (
            <button
              className={`fav-btn ${isFav ? 'fav-active' : ''}`}
              onClick={handleFavorite}
              title={isFav ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Heart size={18} fill={isFav ? 'currentColor' : 'none'} />
            </button>
          )}
        </div>

        <div className="shop-card-address">
          <MapPin size={14} />
          <span>{shop.address}</span>
        </div>

        {shop.offer && (
          <div className="shop-card-offer">
            <Tag size={14} />
            <span>{shop.offer}</span>
          </div>
        )}

        {shop.topProducts && shop.topProducts.length > 0 && (
          <div className="shop-card-products">
            {shop.topProducts.map((p) => (
              <span key={p._id} className="product-tag">
                {p.name} — ₹{p.price}
              </span>
            ))}
          </div>
        )}

        <div className="shop-card-footer">
          <div className="shop-card-status">
            <span className={`status-dot ${isOpen ? 'status-dot-open' : 'status-dot-closed'}`}></span>
            <span className={`badge ${isOpen ? 'badge-open' : 'badge-closed'}`}>
              {isOpen ? 'Open' : 'Closed'}
            </span>
          </div>

          <div className="shop-card-meta">
            {shop.distance !== undefined && (
              <span className="distance-tag">
                <MapPin size={12} /> {shop.distance} km
              </span>
            )}
            <span className="products-count">
              <Package size={12} /> {shop.productCount ?? 0}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ShopCard;
