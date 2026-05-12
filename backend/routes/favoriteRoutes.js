import express from 'express';
import { getFavorites, toggleFavorite, checkFavorite } from '../controllers/favoriteController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getFavorites);
router.post('/:shopId', protect, toggleFavorite);
router.get('/check/:shopId', protect, checkFavorite);

export default router;
