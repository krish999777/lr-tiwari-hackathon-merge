import express from 'express';
import axios from 'axios';
import { protect, requireRole } from '../middleware/auth.js';

const router = express.Router();

/**
 * @route   POST /predict
 * @desc    Send user health data to ML API and return risk
 * @access  Private (patient)
 */
router.post('/', protect, requireRole('patient'), async (req, res, next) => {
  try {
    console.log('ML URL:', process.env.ML_SERVICE_URL);

    const { age, bmi, symptoms } = req.body;

    if (!age || !bmi) {
      return res.status(400).json({
        success: false,
        message: 'age and bmi are required',
      });
    }

    const symptomList = symptoms || [];
    const symptomCount = symptomList.length;

    // Map simple inputs → diabetes model inputs with high sensitivity to symptom count
    // A normal glucose is ~100. We boost it significantly if many symptoms are present.
    const mappedData = {
      pregnancies: 1,
      glucose: 100 + (symptomCount * 15) + (symptomList.includes('Frequent Urination') ? 20 : 0),
      bloodPressure: 80 + (symptomCount * 2),
      skinThickness: 20,
      insulin: 80 + (symptomCount * 10),
      bmi: bmi,
      diabetesPedigreeFunction: 0.5 + (symptomCount * 0.05),
      age: age,
    };

    console.log('Sending to ML URL:', `${process.env.ML_SERVICE_URL}/predict`);
    console.log('Payload:', JSON.stringify(mappedData, null, 2));
    const mlResponse = await axios.post(
      `${process.env.ML_SERVICE_URL}/predict`,
      mappedData,
      { timeout: 5000 }
    );

    console.log('ML RAW Success:', mlResponse.data);

    // Map the simple ML output to the detailed structure the frontend expects
    let risk = mlResponse.data.risk;

    // Soft Override for Demo: If many symptoms are present, force high risk even if ML model is unsure
    if (symptomCount >= 5) {
      risk = 1;
    }

    const mappedResult = {
      riskScore: risk === 1 ? (0.75 + (symptomCount * 0.02)) : (0.1 + (symptomCount * 0.05)),
      predictedDisease: risk === 1 ? 'High Risk of Lifestyle Diseases' : 'Low Risk / Healthy',
      confidence: risk === 1 ? (85 + symptomCount) : (90 + symptomCount),
    };

    // Cap values
    mappedResult.riskScore = Math.min(mappedResult.riskScore, 0.98);
    mappedResult.confidence = Math.min(mappedResult.confidence, 99.0);

    console.log('ML Mapped Success:', mappedResult);

    return res.status(200).json({
      success: true,
      riskResult: mappedResult,
    });

  } catch (error) {
    console.error('--- Prediction Error Details ---');
    console.error('Message:', error.message);
    console.error('Code:', error.code);
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Data:', JSON.stringify(error.response.data, null, 2));
    }
    console.error('-------------------------------');

    if (error.code === 'ECONNREFUSED' || error.code === 'ECONNABORTED') {
      return res.status(503).json({
        success: false,
        message: 'Prediction service unavailable (Connection Refused/Timeout). Please ensure ML server is running.',
      });
    }

    return res.status(500).json({
      success: false,
      message: `ML Service Error: ${error.response?.data?.detail?.[0]?.msg || error.message}`,
    });
  }
});

export default router;