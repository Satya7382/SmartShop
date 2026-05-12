import Favorite from '../models/Favorite.js';

// @desc    Get user's favorite shops
// @route   GET /api/favorites
// @access  Private
export const getFavorites = async (req, res) => {
  try {
    const favorites = await Favorite.find({ userId: req.user._id }).populate({
      path: 'shopId',
      populate: { path: 'vendorId', select: 'name email' },
    });

    res.json(favorites);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Toggle favorite (add/remove)
// @route   POST /api/favorites/:shopId
// @access  Private
export const toggleFavorite = async (req, res) => {
  try {
    const existing = await Favorite.findOne({
      userId: req.user._id,
      shopId: req.params.shopId,
    });

    if (existing) {
      await Favorite.findByIdAndDelete(existing._id);
      res.json({ message: 'Removed from favorites', isFavorite: false });
    } else {
      await Favorite.create({
        userId: req.user._id,
        shopId: req.params.shopId,
      });
      res.json({ message: 'Added to favorites', isFavorite: true });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Check if a shop is favorited by user
// @route   GET /api/favorites/check/:shopId
// @access  Private
export const checkFavorite = async (req, res) => {
  try {
    const existing = await Favorite.findOne({
      userId: req.user._id,
      shopId: req.params.shopId,
    });

    res.json({ isFavorite: !!existing });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
