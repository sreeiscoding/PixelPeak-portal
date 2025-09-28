const express = require('express');
const router = express.Router();
const { getAnalytics, getDesigners, fetchSocialData } = require('../controllers/adminController');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/analytics', authenticate, authorize('admin'), getAnalytics);
router.get('/designers', authenticate, authorize('admin'), getDesigners);
router.get('/social/fetch', authenticate, authorize('admin'), fetchSocialData);

module.exports = router;
