const User = require('../models/User');
const Project = require('../models/Project');
const Earnings = require('../models/Earnings');
const SocialAnalytics = require('../models/SocialAnalytics');
const { fetchAndStoreSocialData } = require('../services/socialService');

const getAnalytics = async (req, res) => {
  try {
    // Aggregate client sources
    const clientSources = await Project.aggregate([
      {
        $group: {
          _id: '$clientSource',
          count: { $sum: 1 }
        }
      }
    ]);

    // Count designers
    const designerCount = await User.countDocuments({ role: 'designer' });

    // Aggregate earnings by period
    const earningsByPeriod = await Earnings.aggregate([
      {
        $group: {
          _id: '$period',
          totalEarnings: { $sum: '$amount' }
        }
      }
    ]);

    // Get latest social analytics
    const latestSocialAnalytics = await SocialAnalytics.findOne().sort({ fetchedAt: -1 });

    res.json({
      clientSources,
      designerCount,
      earningsByPeriod,
      socialAnalytics: latestSocialAnalytics ? latestSocialAnalytics.data : null
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getDesigners = async (req, res) => {
  try {
    const designers = await User.find({ role: 'designer' }).select('name email');
    res.json(designers);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const fetchSocialData = async (req, res) => {
  try {
    await fetchAndStoreSocialData();
    res.json({ message: 'Social data fetched and stored successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching social data' });
  }
};

module.exports = { getAnalytics, getDesigners, fetchSocialData };
