
import express from 'express'
import ResponseHandler from '../utils/responseHandler.js'
const router = express.Router()
router.get('/health', (req, res) => {
  const response = new ResponseHandler(res, 200, "Health check successful", {
    timestamp: new Date().toISOString(),
    status: 'OK'
  });
  return response.send(); // You need to call .send() method
});

export default router;

