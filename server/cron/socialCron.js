const cron = require('node-cron');
const { fetchAndStoreSocialData } = require('../services/socialService');

// Schedule the job to run daily at midnight (00:00)
cron.schedule('0 0 * * *', async () => {
  console.log('Running daily social analytics fetch...');
  try {
    await fetchAndStoreSocialData();
    console.log('Daily social analytics fetch completed.');
  } catch (error) {
    console.error('Error in daily social analytics fetch:', error);
  }
});

console.log('Social analytics cron job scheduled.');
