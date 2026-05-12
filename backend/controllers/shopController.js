import Shop from '../models/Shop.js';
import Product from '../models/Product.js';
import Notification from '../models/Notification.js';

// Haversine formula to calculate distance between two coordinates (in km)
const haversineDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth's radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

// Helper: determine shop status from opening/closing time
const getComputedStatus = (shop) => {
  if (shop.status === 'open') return 'open';
  if (shop.status === 'closed') return 'closed';

  // Optionally compute from hours
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const [openH, openM] = shop.openingTime.split(':').map(Number);
  const [closeH, closeM] = shop.closingTime.split(':').map(Number);
  const openMinutes = openH * 60 + openM;
  const closeMinutes = closeH * 60 + closeM;

  if (currentMinutes >= openMinutes && currentMinutes <= closeMinutes) {
    return 'open';
  }
  return 'closed';
};

// @desc    Get all shops (approved vendors only)
// @route   GET /api/shops
// @access  Public
export const getShops = async (req, res) => {
  try {
    const shops = await Shop.find({}).populate('vendorId', 'name email isApproved');

    // Filter only approved vendor shops
    const approvedShops = shops.filter(
      (shop) => shop.vendorId && shop.vendorId.isApproved
    );

    // Add computed status and products count
    const shopsWithDetails = await Promise.all(
      approvedShops.map(async (shop) => {
        const productCount = await Product.countDocuments({ shopId: shop._id });
        const topProducts = await Product.find({ shopId: shop._id }).limit(3).select('name price stockStatus');
        return {
          ...shop.toObject(),
          computedStatus: getComputedStatus(shop),
          productCount,
          topProducts,
        };
      })
    );

    res.json(shopsWithDetails);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get nearby shops within radius
// @route   GET /api/shops/nearby?lat=&lng=&radius=5
// @access  Public
export const getNearbyShops = async (req, res) => {
  try {
    const { lat, lng, radius = 5 } = req.query;

    if (!lat || !lng) {
      return res.status(400).json({ message: 'Latitude and longitude are required' });
    }

    const userLat = parseFloat(lat);
    const userLng = parseFloat(lng);
    const maxRadius = parseFloat(radius);

    const shops = await Shop.find({}).populate('vendorId', 'name email isApproved');

    // Filter approved vendors and within radius
    const nearbyShops = [];

    for (const shop of shops) {
      if (!shop.vendorId || !shop.vendorId.isApproved) continue;

      const distance = haversineDistance(userLat, userLng, shop.latitude, shop.longitude);

      if (distance <= maxRadius) {
        const productCount = await Product.countDocuments({ shopId: shop._id });
        const topProducts = await Product.find({ shopId: shop._id }).limit(3).select('name price stockStatus');

        nearbyShops.push({
          ...shop.toObject(),
          distance: Math.round(distance * 100) / 100,
          computedStatus: getComputedStatus(shop),
          productCount,
          topProducts,
        });
      }
    }

    // Sort by distance
    nearbyShops.sort((a, b) => a.distance - b.distance);

    res.json(nearbyShops);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single shop by ID with products
// @route   GET /api/shops/:id
// @access  Public
export const getShopById = async (req, res) => {
  try {
    const shop = await Shop.findById(req.params.id).populate('vendorId', 'name email phone');

    if (!shop) {
      return res.status(404).json({ message: 'Shop not found' });
    }

    const products = await Product.find({ shopId: shop._id });

    res.json({
      ...shop.toObject(),
      computedStatus: getComputedStatus(shop),
      products,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get vendor's own shop
// @route   GET /api/shops/my-shop
// @access  Private/Vendor
export const getMyShop = async (req, res) => {
  try {
    const shop = await Shop.findOne({ vendorId: req.user._id });

    if (!shop) {
      return res.status(404).json({ message: 'No shop found for this vendor' });
    }

    const products = await Product.find({ shopId: shop._id });

    res.json({
      ...shop.toObject(),
      computedStatus: getComputedStatus(shop),
      products,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update shop details
// @route   PUT /api/shops/:id
// @access  Private/Vendor
export const updateShop = async (req, res) => {
  try {
    const shop = await Shop.findById(req.params.id);

    if (!shop) {
      return res.status(404).json({ message: 'Shop not found' });
    }

    // Ensure vendor owns the shop
    if (shop.vendorId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update this shop' });
    }

    const { shopName, category, address, latitude, longitude, openingTime, closingTime, offer, description } = req.body;

    shop.shopName = shopName || shop.shopName;
    shop.category = category || shop.category;
    shop.address = address || shop.address;
    shop.latitude = latitude !== undefined ? latitude : shop.latitude;
    shop.longitude = longitude !== undefined ? longitude : shop.longitude;
    shop.openingTime = openingTime || shop.openingTime;
    shop.closingTime = closingTime || shop.closingTime;
    shop.offer = offer !== undefined ? offer : shop.offer;
    shop.description = description !== undefined ? description : shop.description;

    const updatedShop = await shop.save();
    res.json(updatedShop);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Toggle shop open/closed status
// @route   PUT /api/shops/:id/status
// @access  Private/Vendor
export const updateShopStatus = async (req, res) => {
  try {
    const shop = await Shop.findById(req.params.id);

    if (!shop) {
      return res.status(404).json({ message: 'Shop not found' });
    }

    if (shop.vendorId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { status } = req.body;
    shop.status = status || (shop.status === 'open' ? 'closed' : 'open');

    const updatedShop = await shop.save();

    // Create notification when shop opens
    if (updatedShop.status === 'open') {
      await Notification.create({
        type: 'shop_open',
        message: `${updatedShop.shopName} is now open!`,
        relatedShopId: updatedShop._id,
      });
    }

    res.json({ message: 'Shop status updated', status: updatedShop.status });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
