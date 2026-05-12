import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLocation } from '../context/LocationContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ShopCard from '../components/ShopCard';
import SearchBar from '../components/SearchBar';
import LocationPrompt from '../components/LocationPrompt';
import LoadingSpinner from '../components/LoadingSpinner';
import { getNearbyShopsAPI, getFavoritesAPI } from '../services/api';
import { MapPin, Heart, Store } from 'lucide-react';
import './Dashboard.css';

const CustomerDashboard = () => {
  const { user } = useAuth();
  const { latitude, longitude, locationGranted, locationError, locationLoading, requestLocation } = useLocation();

  const [shops, setShops] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [favoriteIds, setFavoriteIds] = useState(new Set());
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('nearby');

  useEffect(() => {
    if (locationGranted && latitude && longitude) {
      fetchNearbyShops();
    } else {
      setLoading(false);
    }
  }, [locationGranted, latitude, longitude]);

  useEffect(() => {
    if (user) fetchFavorites();
  }, [user]);

  const fetchNearbyShops = async () => {
    setLoading(true);
    try {
      const { data } = await getNearbyShopsAPI(latitude, longitude);
      setShops(data);
    } catch (err) {
      console.error('Failed to fetch nearby shops');
    }
    setLoading(false);
  };

  const fetchFavorites = async () => {
    try {
      const { data } = await getFavoritesAPI();
      setFavorites(data);
      setFavoriteIds(new Set(data.map(f => f.shopId?._id)));
    } catch (err) {
      // Silent fail
    }
  };

  const handleFavoriteChange = (shopId, isFav) => {
    const newIds = new Set(favoriteIds);
    if (isFav) newIds.add(shopId);
    else newIds.delete(shopId);
    setFavoriteIds(newIds);
    fetchFavorites();
  };

  const filteredShops = shops.filter(shop =>
    shop.shopName.toLowerCase().includes(search.toLowerCase()) ||
    shop.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-wrapper">
      <Navbar />
      <main className="page-content">
        <div className="container">
          <div className="dashboard-header">
            <div>
              <h1 className="dashboard-title">Welcome, {user?.name} 👋</h1>
              <p className="dashboard-subtitle">Discover shops near you and explore products</p>
            </div>
            {locationGranted && (
              <div className="location-indicator">
                <MapPin size={14} />
                <span>Location enabled</span>
              </div>
            )}
          </div>

          <div className="tabs">
            <button className={`tab ${activeTab === 'nearby' ? 'active' : ''}`} onClick={() => setActiveTab('nearby')}>
              <Store size={16} /> Nearby Shops
            </button>
            <button className={`tab ${activeTab === 'favorites' ? 'active' : ''}`} onClick={() => setActiveTab('favorites')}>
              <Heart size={16} /> Favorites ({favoriteIds.size})
            </button>
          </div>

          {activeTab === 'nearby' && (
            <>
              {locationLoading ? (
                <LoadingSpinner text="Getting your location..." />
              ) : !locationGranted ? (
                <LocationPrompt error={locationError} onRetry={requestLocation} />
              ) : (
                <>
                  <div className="dashboard-toolbar">
                    <SearchBar value={search} onChange={setSearch} />
                    <span className="shop-count">{filteredShops.length} shops found</span>
                  </div>

                  {loading ? (
                    <LoadingSpinner text="Finding nearby shops..." />
                  ) : filteredShops.length === 0 ? (
                    <div className="empty-state">
                      <Store size={48} />
                      <h3>No shops found</h3>
                      <p>{search ? 'Try a different search term' : 'No shops within 5 km of your location'}</p>
                    </div>
                  ) : (
                    <div className="grid grid-3">
                      {filteredShops.map(shop => (
                        <ShopCard
                          key={shop._id}
                          shop={shop}
                          isFavorite={favoriteIds.has(shop._id)}
                          onFavoriteChange={handleFavoriteChange}
                        />
                      ))}
                    </div>
                  )}
                </>
              )}
            </>
          )}

          {activeTab === 'favorites' && (
            <>
              {favorites.length === 0 ? (
                <div className="empty-state">
                  <Heart size={48} />
                  <h3>No favorites yet</h3>
                  <p>Heart a shop to add it to your favorites</p>
                </div>
              ) : (
                <div className="grid grid-3">
                  {favorites.map(fav => fav.shopId && (
                    <ShopCard
                      key={fav._id}
                      shop={fav.shopId}
                      isFavorite={true}
                      onFavoriteChange={handleFavoriteChange}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CustomerDashboard;
