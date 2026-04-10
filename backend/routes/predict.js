import express from 'express';
import axios from 'axios';
import { protect, requireRole } from '../middleware/auth.js';

const router = express.Router();

/**
 * @route  POST /predict
 * @access Private (patient)
 * Proxies the request to the Python ML service
 */
router.post('/', protect, requireRole('patient'), async (req, res, next) => {
  try {
    const { age, bmi, symptoms } = req.body;

    if (!age || !bmi || !symptoms) {
      return res.status(400).json({ message: 'age, bmi, and symptoms are required' });
    }

    const mlResponse = await axios.post(`${process.env.ML_SERVICE_URL}/predict`, {
      age,
      bmi,
      symptoms,
    });

    res.status(200).json({ success: true, data: mlResponse.data });
  } catch (error) {
    if (error.code === 'ECONNREFUSED') {
      return res.status(503).json({ message: 'ML service is not available. Please try again later.' });
    }
    next(error);
  }
});

export default router;
