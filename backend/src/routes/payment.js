const experss = require('express');
const router = experss.Router();
const paymentController = require('../controllers/paymentController');
const { protect } = require('../middlewares/auth');

// Define the routes that point to the controller functions
router.post('/create-order', protect, paymentController.createOrder);
router.post('/verify', protect, paymentController.verifyPayment);

module.exports = router;