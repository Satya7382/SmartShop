import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LoadingSpinner from '../components/LoadingSpinner';
import Modal from '../components/Modal';
import { getMyShopAPI, updateShopAPI, updateShopStatusAPI, addProductAPI, updateProductAPI, deleteProductAPI, toggleStockAPI } from '../services/api';
import { Store, Package, PlusCircle, Power, Edit3, Trash2, Tag, Clock, MapPin, AlertCircle } from 'lucide-react';
import './Dashboard.css';

const VendorDashboard = () => {
  const { user } = useAuth();
  const [shop, setShop] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [offer, setOffer] = useState('');

  // Shop form
  const [shopForm, setShopForm] = useState({ shopName: '', category: '', address: '', description: '', openingTime: '09:00', closingTime: '21:00' });

  // Product form
  const [productForm, setProductForm] = useState({ name: '', category: '', price: '', stockStatus: 'Available', description: '', imageUrl: '', offer: '' });

  useEffect(() => { fetchShop(); }, []);

  const fetchShop = async () => {
    try {
      const { data } = await getMyShopAPI();
      setShop(data);
      setProducts(data.products || []);
      setOffer(data.offer || '');
      setShopForm({
        shopName: data.shopName, category: data.category, address: data.address,
        description: data.description || '', openingTime: data.openingTime, closingTime: data.closingTime,
      });
    } catch (err) {
      console.error('No shop found');
    }
    setLoading(false);
  };

  const handleUpdateShop = async (e) => {
    e.preventDefault();
    try {
      await updateShopAPI(shop._id, shopForm);
      alert('Shop details updated!');
      fetchShop();
    } catch (err) { alert('Failed to update shop'); }
  };

  const handleToggleStatus = async () => {
    try {
      const newStatus = shop.status === 'open' ? 'closed' : 'open';
      await updateShopStatusAPI(shop._id, newStatus);
      setShop({ ...shop, status: newStatus });
    } catch (err) { alert('Failed to update status'); }
  };

  const handleUpdateOffer = async () => {
    try {
      await updateShopAPI(shop._id, { offer });
      alert('Offer updated!');
      fetchShop();
    } catch (err) { alert('Failed to update offer'); }
  };

  const handleOpenProductModal = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setProductForm({ name: product.name, category: product.category, price: product.price, stockStatus: product.stockStatus, description: product.description || '', imageUrl: product.imageUrl || '', offer: product.offer || '' });
    } else {
      setEditingProduct(null);
      setProductForm({ name: '', category: '', price: '', stockStatus: 'Available', description: '', imageUrl: '', offer: '' });
    }
    setShowModal(true);
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        await updateProductAPI(editingProduct._id, { ...productForm, price: Number(productForm.price) });
      } else {
        await addProductAPI({ ...productForm, price: Number(productForm.price) });
      }
      setShowModal(false);
      fetchShop();
    } catch (err) { alert('Failed to save product'); }
  };

  const handleDeleteProduct = async (id) => {
    if (!confirm('Delete this product?')) return;
    try {
      await deleteProductAPI(id);
      fetchShop();
    } catch (err) { alert('Failed to delete product'); }
  };

  const handleToggleStock = async (id) => {
    try {
      await toggleStockAPI(id);
      fetchShop();
    } catch (err) { alert('Failed to toggle stock'); }
  };

  if (loading) return <><Navbar /><LoadingSpinner /></>;

  if (!shop) {
    return (
      <div className="page-wrapper">
        <Navbar />
        <main className="page-content">
          <div className="container">
            <div className="empty-state">
              <AlertCircle size={48} />
              <h3>No Shop Found</h3>
              <p>Your vendor account may be pending approval. Please contact admin.</p>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const inStockCount = products.filter(p => p.stockStatus === 'Available').length;

  return (
    <div className="page-wrapper">
      <Navbar />
      <main className="page-content">
        <div className="container">
          <div className="dashboard-header">
            <div>
              <h1 className="dashboard-title">Vendor Dashboard</h1>
              <p className="dashboard-subtitle">Manage your shop, products, and offers</p>
            </div>
            {!user?.isApproved && (
              <div style={{ padding: '8px 16px', background: 'var(--warning-50)', color: '#b45309', borderRadius: 'var(--radius)', fontSize: '13px', fontWeight: 500 }}>
                ⏳ Pending admin approval
              </div>
            )}
          </div>

          {/* Status Toggle */}
          <div className="status-toggle">
            <div className="status-toggle-info">
              <h3>Shop Status</h3>
              <p>Let customers know if you're open or closed</p>
            </div>
            <button className={`toggle-btn ${shop.status === 'open' ? 'toggle-btn-open' : 'toggle-btn-closed'}`} onClick={handleToggleStatus}>
              <Power size={18} />
              {shop.status === 'open' ? 'SHOP IS OPEN' : 'SHOP IS CLOSED'}
            </button>
          </div>

          {/* Quick Stats */}
          <div className="vendor-quick-stats">
            <div className="quick-stat">
              <div className="quick-stat-value">{products.length}</div>
              <div className="quick-stat-label">Total Products</div>
            </div>
            <div className="quick-stat">
              <div className="quick-stat-value">{inStockCount}</div>
              <div className="quick-stat-label">In Stock</div>
            </div>
            <div className="quick-stat">
              <div className="quick-stat-value">{products.length - inStockCount}</div>
              <div className="quick-stat-label">Out of Stock</div>
            </div>
          </div>

          <div className="vendor-grid">
            {/* Shop Profile */}
            <div className="shop-profile-card">
              <div className="card">
                <div className="card-body">
                  <h2 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Store size={18} /> Shop Profile
                  </h2>
                  <form onSubmit={handleUpdateShop}>
                    <div className="form-group">
                      <label className="form-label">Shop Name</label>
                      <input type="text" className="form-input" value={shopForm.shopName} onChange={e => setShopForm({ ...shopForm, shopName: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Category</label>
                      <input type="text" className="form-input" value={shopForm.category} onChange={e => setShopForm({ ...shopForm, category: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Address</label>
                      <input type="text" className="form-input" value={shopForm.address} onChange={e => setShopForm({ ...shopForm, address: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Description</label>
                      <textarea className="form-input" rows="2" value={shopForm.description} onChange={e => setShopForm({ ...shopForm, description: e.target.value })}></textarea>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Business Hours</label>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <input type="time" className="form-input" value={shopForm.openingTime} onChange={e => setShopForm({ ...shopForm, openingTime: e.target.value })} />
                        <input type="time" className="form-input" value={shopForm.closingTime} onChange={e => setShopForm({ ...shopForm, closingTime: e.target.value })} />
                      </div>
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Save Shop Details</button>
                  </form>

                  <div style={{ marginTop: '20px', paddingTop: '20px', borderTop: '1px solid var(--border)' }}>
                    <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Tag size={14} /> Shop Offer</label>
                    <div className="offer-input-group">
                      <input type="text" className="form-input" placeholder="e.g. 20% off on all items" value={offer} onChange={e => setOffer(e.target.value)} />
                      <button type="button" className="btn btn-secondary btn-sm" onClick={handleUpdateOffer}>Save</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Products */}
            <div>
              <div className="vendor-section">
                <div className="vendor-section-header">
                  <h2><Package size={18} /> Products</h2>
                  <button className="btn btn-primary btn-sm" onClick={() => handleOpenProductModal()}>
                    <PlusCircle size={16} /> Add Product
                  </button>
                </div>

                {products.length === 0 ? (
                  <div className="empty-state">
                    <Package size={48} />
                    <h3>No Products Yet</h3>
                    <p>Add your first product to get started</p>
                  </div>
                ) : (
                  <div className="table-wrapper">
                    <table className="table">
                      <thead>
                        <tr>
                          <th>Product</th>
                          <th>Category</th>
                          <th>Price</th>
                          <th>Status</th>
                          <th>Offer</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {products.map(p => (
                          <tr key={p._id}>
                            <td>
                              <div style={{ fontWeight: 500 }}>{p.name}</div>
                              {p.description && <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{p.description}</div>}
                            </td>
                            <td>{p.category}</td>
                            <td style={{ fontWeight: 600 }}>₹{p.price}</td>
                            <td>
                              <button className={`badge ${p.stockStatus === 'Available' ? 'badge-available' : 'badge-out-of-stock'}`} onClick={() => handleToggleStock(p._id)} style={{ cursor: 'pointer', border: 'none' }}>
                                {p.stockStatus}
                              </button>
                            </td>
                            <td>{p.offer || '—'}</td>
                            <td>
                              <div style={{ display: 'flex', gap: '4px' }}>
                                <button className="btn btn-outline btn-sm btn-icon" onClick={() => handleOpenProductModal(p)} title="Edit">
                                  <Edit3 size={14} />
                                </button>
                                <button className="btn btn-outline btn-sm btn-icon" onClick={() => handleDeleteProduct(p._id)} title="Delete" style={{ color: 'var(--danger)' }}>
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />

      {/* Product Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editingProduct ? 'Edit Product' : 'Add Product'}>
        <form onSubmit={handleSaveProduct}>
          <div className="form-group">
            <label className="form-label">Product Name</label>
            <input type="text" className="form-input" required value={productForm.name} onChange={e => setProductForm({ ...productForm, name: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Category</label>
            <input type="text" className="form-input" required value={productForm.category} onChange={e => setProductForm({ ...productForm, category: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Price (₹)</label>
            <input type="number" className="form-input" required min="0" value={productForm.price} onChange={e => setProductForm({ ...productForm, price: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Stock Status</label>
            <select className="form-select" value={productForm.stockStatus} onChange={e => setProductForm({ ...productForm, stockStatus: e.target.value })}>
              <option value="Available">Available</option>
              <option value="Out of Stock">Out of Stock</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Description (optional)</label>
            <textarea className="form-input" rows="2" value={productForm.description} onChange={e => setProductForm({ ...productForm, description: e.target.value })}></textarea>
          </div>
          <div className="form-group">
            <label className="form-label">Image URL (optional)</label>
            <input type="text" className="form-input" value={productForm.imageUrl} onChange={e => setProductForm({ ...productForm, imageUrl: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Offer (optional)</label>
            <input type="text" className="form-input" placeholder="e.g. Buy 1 Get 1 Free" value={productForm.offer} onChange={e => setProductForm({ ...productForm, offer: e.target.value })} />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            {editingProduct ? 'Update Product' : 'Add Product'}
          </button>
        </form>
      </Modal>
    </div>
  );
};

export default VendorDashboard;
