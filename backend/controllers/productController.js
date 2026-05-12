import Product from '../models/Product.js';
import Shop from '../models/Shop.js';
import Notification from '../models/Notification.js';

// @desc    Get products for a shop
// @route   GET /api/products/shop/:shopId
// @access  Public
export const getProductsByShop = async (req, res) => {
  try {
    const products = await Product.find({ shopId: req.params.shopId });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add a product
// @route   POST /api/products
// @access  Private/Vendor
export const addProduct = async (req, res) => {
  try {
    const shop = await Shop.findOne({ vendorId: req.user._id });

    if (!shop) {
      return res.status(404).json({ message: 'Create a shop first before adding products' });
    }

    const { name, category, price, stockStatus, description, imageUrl, offer } = req.body;

    const product = await Product.create({
      shopId: shop._id,
      name,
      category,
      price,
      stockStatus: stockStatus || 'Available',
      description: description || '',
      imageUrl: imageUrl || '',
      offer: offer || '',
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Vendor
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Verify vendor owns the shop that owns the product
    const shop = await Shop.findById(product.shopId);
    if (!shop || (shop.vendorId.toString() !== req.user._id.toString() && req.user.role !== 'admin')) {
      return res.status(403).json({ message: 'Not authorized to update this product' });
    }

    const { name, category, price, stockStatus, description, imageUrl, offer } = req.body;

    product.name = name || product.name;
    product.category = category || product.category;
    product.price = price !== undefined ? price : product.price;
    product.stockStatus = stockStatus || product.stockStatus;
    product.description = description !== undefined ? description : product.description;
    product.imageUrl = imageUrl !== undefined ? imageUrl : product.imageUrl;
    product.offer = offer !== undefined ? offer : product.offer;

    const updatedProduct = await product.save();

    // Create notification for offer
    if (offer && offer !== '') {
      await Notification.create({
        type: 'offer',
        message: `New offer on ${updatedProduct.name}: ${offer}`,
        relatedShopId: product.shopId,
        relatedProductId: updatedProduct._id,
      });
    }

    // Create notification for restock
    if (stockStatus === 'Available' && product.stockStatus === 'Out of Stock') {
      await Notification.create({
        type: 'restock',
        message: `${updatedProduct.name} is back in stock!`,
        relatedShopId: product.shopId,
        relatedProductId: updatedProduct._id,
      });
    }

    res.json(updatedProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Vendor
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Verify vendor owns the shop
    const shop = await Shop.findById(product.shopId);
    if (!shop || (shop.vendorId.toString() !== req.user._id.toString() && req.user.role !== 'admin')) {
      return res.status(403).json({ message: 'Not authorized to delete this product' });
    }

    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Toggle stock status
// @route   PUT /api/products/:id/stock
// @access  Private/Vendor
export const toggleStock = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const shop = await Shop.findById(product.shopId);
    if (!shop || (shop.vendorId.toString() !== req.user._id.toString() && req.user.role !== 'admin')) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const oldStatus = product.stockStatus;
    product.stockStatus = product.stockStatus === 'Available' ? 'Out of Stock' : 'Available';
    const updatedProduct = await product.save();

    // Notification when product back in stock
    if (oldStatus === 'Out of Stock' && updatedProduct.stockStatus === 'Available') {
      await Notification.create({
        type: 'restock',
        message: `${updatedProduct.name} is back in stock!`,
        relatedShopId: product.shopId,
        relatedProductId: updatedProduct._id,
      });
    }

    res.json(updatedProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
