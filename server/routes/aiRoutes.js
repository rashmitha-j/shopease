
import express from 'express';
import mongoose from 'mongoose';
import rateLimit from 'express-rate-limit';
import { protect } from '../middleware/auth.js';
import { getShoppingRecommendations } from '../services/geminiService.js';
import Product from '../models/Product.js';
import AppError from '../utils/AppError.js';

const router = express.Router();

const aiLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many AI requests. Please try again in a minute.',
  },
});

router.post(
  '/recommend',
  protect,
  aiLimiter,
  async (req, res, next) => {
    try {
      const {
        message,
        history = [],
        previousProducts = [],
      } = req.body;

      if (
        typeof message !== 'string' ||
        !message.trim() ||
        message.trim().length > 500
      ) {
        throw new AppError(
          'Please provide a shopping message between 1 and 500 characters.',
          400
        );
      }

      if (
        !Array.isArray(history) ||
        history.length > 6 ||
        history.some(
          (item) =>
            !item ||
            !['user', 'assistant'].includes(item.role) ||
            typeof item.content !== 'string' ||
            item.content.length > 1000
        )
      ) {
        throw new AppError('Invalid conversation history.', 400);
      }

      if (
        !Array.isArray(previousProducts) ||
        previousProducts.length > 10 ||
        previousProducts.some(
          (id) =>
            typeof id !== 'string' ||
            !mongoose.isValidObjectId(id)
        )
      ) {
        throw new AppError('Invalid previous product information.', 400);
      }

      // Retrieve genuine product information from MongoDB
      const previousProductDetails = previousProducts.length
        ? await Product.find({
            _id: { $in: previousProducts },
          })
            .select('price category')
            .lean()
        : [];
      console.log('Previous product details:', previousProductDetails);


      const result = await getShoppingRecommendations(
        message.trim(),
        history,
        previousProductDetails
      );

      res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }
);

export default router;