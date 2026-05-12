import express from 'express';
import {
  getAllUsers,
  getAllVendors,
  getAllShops,
  approveVendor,
  deleteShop,
  deleteProduct,
  getStats,
} from '../controllers/adminController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/users', protect, admin, getAllUsers);
router.get('/vendors', protect, admin, getAllVendors);
router.get('/shops', protect, admin, getAllShops);
router.get('/stats', protect, admin, getStats);
router.put('/vendors/:id/approve', protect, admin, approveVendor);
router.delete('/shops/:id', protect, admin, deleteShop);
router.delete('/products/:id', protect, admin, deleteProduct);

export default router;
