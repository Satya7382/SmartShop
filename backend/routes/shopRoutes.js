import express from 'express';
import {
  getShops,
  getNearbyShops,
  getShopById,
  getMyShop,
  updateShop,
  updateShopStatus,
} from '../controllers/shopController.js';
import { protect, vendor } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getShops);
router.get('/nearby', getNearbyShops);
router.get('/my-shop', protect, vendor, getMyShop);
router.get('/:id', getShopById);
router.put('/:id', protect, vendor, updateShop);
router.put('/:id/status', protect, vendor, updateShopStatus);

export default router;
