import User from '../models/User.js';
import Shop from '../models/Shop.js';
import Product from '../models/Product.js';

// @desc    Get all users (customers)
// @route   GET /api/admin/users
// @access  Private/Admin
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ role: 'customer' }).select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all vendors
// @route   GET /api/admin/vendors
// @access  Private/Admin
export const getAllVendors = async (req, res) => {
  try {
    const vendors = await User.find({ role: 'vendor' }).select('-password');
    res.json(vendors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all shops
// @route   GET /api/admin/shops
// @access  Private/Admin
export const getAllShops = async (req, res) => {
  try {
    const shops = await Shop.find({}).populate('vendorId', 'name email isApproved');
    res.json(shops);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Approve or reject a vendor
// @route   PUT /api/admin/vendors/:id/approve
// @access  Private/Admin
export const approveVendor = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user || user.role !== 'vendor') {
      return res.status(404).json({ message: 'Vendor not found' });
    }

    user.isApproved = req.body.isApproved !== undefined ? req.body.isApproved : !user.isApproved;
    await user.save();

    res.json({
      message: user.isApproved ? 'Vendor approved' : 'Vendor rejected',
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        isApproved: user.isApproved,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a shop
// @route   DELETE /api/admin/shops/:id
// @access  Private/Admin
export const deleteShop = async (req, res) => {
  try {
    const shop = await Shop.findById(req.params.id);
    if (!shop) {
      return res.status(404).json({ message: 'Shop not found' });
    }

    // Delete all products for this shop
    await Product.deleteMany({ shopId: shop._id });
    await Shop.findByIdAndDelete(req.params.id);

    res.json({ message: 'Shop and its products deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a product (admin)
// @route   DELETE /api/admin/products/:id
// @access  Private/Admin
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get platform statistics
// @route   GET /api/admin/stats
// @access  Private/Admin
export const getStats = async (req, res) => {
  try {
    const totalCustomers = await User.countDocuments({ role: 'customer' });
    const totalVendors = await User.countDocuments({ role: 'vendor' });
    const approvedVendors = await User.countDocuments({ role: 'vendor', isApproved: true });
    const pendingVendors = await User.countDocuments({ role: 'vendor', isApproved: false });
    const totalShops = await Shop.countDocuments();
    const openShops = await Shop.countDocuments({ status: 'open' });
    const totalProducts = await Product.countDocuments();
    const inStockProducts = await Product.countDocuments({ stockStatus: 'Available' });

    res.json({
      totalCustomers,
      totalVendors,
      approvedVendors,
      pendingVendors,
      totalShops,
      openShops,
      totalProducts,
      inStockProducts,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
