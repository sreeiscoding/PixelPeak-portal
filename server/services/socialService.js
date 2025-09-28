const { TwitterApi } = require('twitter-api-v2');
const snoowrap = require('snoowrap');
const SocialAnalytics = require('../models/SocialAnalytics');

// Initialize Twitter API client
let twitterClient;
if (process.env.TWITTER_BEARER_TOKEN || (process.env.TWITTER_APP_KEY && process.env.TWITTER_APP_SECRET)) {
  if (process.env.TWITTER_BEARER_TOKEN) {
    twitterClient = new TwitterApi(process.env.TWITTER_BEARER_TOKEN);
  } else {
    twitterClient = new TwitterApi({
      appKey: process.env.TWITTER_APP_KEY,
      appSecret: process.env.TWITTER_APP_SECRET,
      accessToken: process.env.TWITTER_ACCESS_TOKEN,
      accessSecret: process.env.TWITTER_ACCESS_SECRET,
    });
  }
}

// Initialize Reddit client
let redditClient;
if (process.env.REDDIT_CLIENT_ID && process.env.REDDIT_CLIENT_SECRET && process.env.REDDIT_USERNAME && process.env.REDDIT_PASSWORD) {
  redditClient = new snoowrap({
    userAgent: 'PixelPeakPortal/1.0',
    clientId: process.env.REDDIT_CLIENT_ID,
    clientSecret: process.env.REDDIT_CLIENT_SECRET,
    username: process.env.REDDIT_USERNAME,
    password: process.env.REDDIT_PASSWORD,
  });
}

async function fetchTwitterData() {
  if (!twitterClient) {
    console.log('Twitter client not configured');
    return { tweetCount: 0, mentionCount: 0 };
  }
  try {
    // Example: Get recent tweets mentioning the brand (replace with actual query)
    const tweets = await twitterClient.v2.searchRecentTweets({
      query: 'PixelPeakPortal OR @PixelPeakPortal', // Adjust query as needed
      max_results: 100,
    });

    const tweetCount = tweets.data ? tweets.data.length : 0;
    const mentionCount = tweetCount; // Simplified, could count mentions

    return {
      tweetCount,
      mentionCount,
    };
  } catch (error) {
    console.error('Error fetching Twitter data:', error);
    return { tweetCount: 0, mentionCount: 0 };
  }
}

async function fetchRedditData() {
  if (!redditClient) {
    console.log('Reddit client not configured');
    return { postCount: 0 };
  }
  try {
    // Example: Get posts from specific subreddits
    const subreddits = ['webdev', 'javascript', 'reactjs']; // Adjust as needed
    let totalPosts = 0;

    for (const subreddit of subreddits) {
      const posts = await redditClient.getSubreddit(subreddit).getHot({ limit: 10 });
      totalPosts += posts.length;
    }

    return {
      postCount: totalPosts,
    };
  } catch (error) {
    console.error('Error fetching Reddit data:', error);
    return { postCount: 0 };
  }
}

async function fetchAndStoreSocialData() {
  const twitterData = await fetchTwitterData();
  const redditData = await fetchRedditData();

  // Aggregate client counts (example: total engagements)
  const aggregatedData = {
    twitter: twitterData,
    reddit: redditData,
    totalClients: twitterData.tweetCount + redditData.postCount, // Simplified aggregation
  };

  // Save to database
  const socialAnalytics = new SocialAnalytics({
    source: 'aggregated',
    data: aggregatedData,
    fetchedAt: new Date(),
  });

  await socialAnalytics.save();
  console.log('Social analytics data stored successfully');
}

module.exports = {
  fetchAndStoreSocialData,
};
