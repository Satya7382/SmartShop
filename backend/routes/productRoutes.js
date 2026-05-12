import express from 'express';
import {
  getProductsByShop,
  addProduct,
  updateProduct,
  deleteProduct,
  toggleStock,
} from '../controllers/productController.js';
import { protect, vendor } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/shop/:shopId', getProductsByShop);
router.post('/', protect, vendor, addProduct);
router.put('/:id', protect, vendor, updateProduct);
router.delete('/:id', protect, vendor, deleteProduct);
router.put('/:id/stock', protect, vendor, toggleStock);

export default router;
