import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LoadingSpinner from '../components/LoadingSpinner';
import StatsCard from '../components/StatsCard';
import { getAdminStatsAPI, getAdminUsersAPI, getAdminVendorsAPI, getAdminShopsAPI, approveVendorAPI, adminDeleteShopAPI } from '../services/api';
import { Users, Store, Package, ShieldCheck, CheckCircle, XCircle, Trash2, BarChart3 } from 'lucide-react';
import './Dashboard.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [shops, setShops] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchAll(); }, []);

  const fetchAll = async () => {
    try {
      const [statsRes, usersRes, vendorsRes, shopsRes] = await Promise.all([
        getAdminStatsAPI(), getAdminUsersAPI(), getAdminVendorsAPI(), getAdminShopsAPI()
      ]);
      setStats(statsRes.data);
      setUsers(usersRes.data);
      setVendors(vendorsRes.data);
      setShops(shopsRes.data);
    } catch (err) {
      console.error('Failed to fetch admin data');
    }
    setLoading(false);
  };

  const handleApprove = async (id, approve) => {
    try {
      await approveVendorAPI(id, approve);
      fetchAll();
    } catch (err) { alert('Failed to update vendor'); }
  };

  const handleDeleteShop = async (id) => {
    if (!confirm('Delete this shop and all its products?')) return;
    try {
      await adminDeleteShopAPI(id);
      fetchAll();
    } catch (err) { alert('Failed to delete shop'); }
  };

  if (loading) return <><Navbar /><LoadingSpinner /></>;

  return (
    <div className="page-wrapper">
      <Navbar />
      <main className="page-content">
        <div className="container">
          <div className="dashboard-header">
            <div>
              <h1 className="dashboard-title">Admin Dashboard</h1>
              <p className="dashboard-subtitle">Manage the SmartShop platform</p>
            </div>
          </div>

          <div className="tabs">
            <button className={`tab ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
              <BarChart3 size={16} /> Overview
            </button>
            <button className={`tab ${activeTab === 'customers' ? 'active' : ''}`} onClick={() => setActiveTab('customers')}>
              <Users size={16} /> Customers
            </button>
            <button className={`tab ${activeTab === 'vendors' ? 'active' : ''}`} onClick={() => setActiveTab('vendors')}>
              <ShieldCheck size={16} /> Vendors
            </button>
            <button className={`tab ${activeTab === 'shops' ? 'active' : ''}`} onClick={() => setActiveTab('shops')}>
              <Store size={16} /> Shops
            </button>
          </div>

          {activeTab === 'overview' && stats && (
            <div className="grid grid-4">
              <StatsCard icon={<Users size={24} />} label="Total Customers" value={stats.totalCustomers} color="primary" />
              <StatsCard icon={<ShieldCheck size={24} />} label="Total Vendors" value={stats.totalVendors} color="success" />
              <StatsCard icon={<Store size={24} />} label="Total Shops" value={stats.totalShops} color="warning" />
              <StatsCard icon={<Package size={24} />} label="Total Products" value={stats.totalProducts} color="danger" />
              <StatsCard icon={<CheckCircle size={24} />} label="Approved Vendors" value={stats.approvedVendors} color="success" />
              <StatsCard icon={<XCircle size={24} />} label="Pending Vendors" value={stats.pendingVendors} color="warning" />
              <StatsCard icon={<Store size={24} />} label="Open Shops" value={stats.openShops} color="primary" />
              <StatsCard icon={<Package size={24} />} label="In-Stock Products" value={stats.inStockProducts} color="success" />
            </div>
          )}

          {activeTab === 'customers' && (
            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th><th>Email</th><th>Phone</th><th>Joined</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u._id}>
                      <td style={{ fontWeight: 500 }}>{u.name}</td>
                      <td>{u.email}</td>
                      <td>{u.phone}</td>
                      <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                  {users.length === 0 && (
                    <tr><td colSpan="4" style={{ textAlign: 'center', padding: '32px', color: 'var(--text-muted)' }}>No customers yet</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'vendors' && (
            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th><th>Email</th><th>Phone</th><th>Status</th><th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {vendors.map(v => (
                    <tr key={v._id}>
                      <td style={{ fontWeight: 500 }}>{v.name}</td>
                      <td>{v.email}</td>
                      <td>{v.phone}</td>
                      <td>
                        <span className={`badge ${v.isApproved ? 'badge-open' : 'badge-pending'}`}>
                          {v.isApproved ? 'Approved' : 'Pending'}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '4px' }}>
                          {!v.isApproved ? (
                            <button className="btn btn-primary btn-sm" onClick={() => handleApprove(v._id, true)}>
                              <CheckCircle size={14} /> Approve
                            </button>
                          ) : (
                            <button className="btn btn-outline btn-sm" onClick={() => handleApprove(v._id, false)}>
                              <XCircle size={14} /> Revoke
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                  {vendors.length === 0 && (
                    <tr><td colSpan="5" style={{ textAlign: 'center', padding: '32px', color: 'var(--text-muted)' }}>No vendors yet</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'shops' && (
            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr>
                    <th>Shop Name</th><th>Category</th><th>Vendor</th><th>Status</th><th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {shops.map(s => (
                    <tr key={s._id}>
                      <td style={{ fontWeight: 500 }}>{s.shopName}</td>
                      <td>{s.category}</td>
                      <td>{s.vendorId?.name || 'Unknown'}</td>
                      <td>
                        <span className={`badge ${s.status === 'open' ? 'badge-open' : 'badge-closed'}`}>
                          {s.status}
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-outline btn-sm btn-icon" onClick={() => handleDeleteShop(s._id)} style={{ color: 'var(--danger)' }}>
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {shops.length === 0 && (
                    <tr><td colSpan="5" style={{ textAlign: 'center', padding: '32px', color: 'var(--text-muted)' }}>No shops yet</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AdminDashboard;
