import React, { useEffect, useState } from 'react';
import { Container, Typography, Grid, Card, CardContent } from '@mui/material';
import { Bar, Pie } from 'react-chartjs-2';
import axios from 'axios';

const AdminDashboard = () => {
  const [analytics, setAnalytics] = useState({});
  const [designers, setDesigners] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const analyticsRes = await axios.get('/api/admin/analytics');
        setAnalytics(analyticsRes.data);

        const designersRes = await axios.get('/api/admin/designers');
        setDesigners(designersRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, []);

  const clientSourcesData = {
    labels: analytics.clientSources?.map(item => item._id) || [],
    datasets: [{
      label: 'Client Sources',
      data: analytics.clientSources?.map(item => item.count) || [],
      backgroundColor: 'rgba(75, 192, 192, 0.6)',
    }],
  };

  const earningsData = {
    labels: analytics.earningsByPeriod?.map(item => item._id) || [],
    datasets: [{
      label: 'Earnings',
      data: analytics.earningsByPeriod?.map(item => item.totalEarnings) || [],
      backgroundColor: 'rgba(153, 102, 255, 0.6)',
    }],
  };

  return (
    <Container>
      <Typography variant="h4" gutterBottom>Admin Dashboard</Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6">Designer Count</Typography>
              <Typography variant="h4">{analytics.designerCount || 0}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6">Client Sources</Typography>
              <Pie data={clientSourcesData} />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6">Earnings Breakdown</Typography>
              <Bar data={earningsData} />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6">Social Analytics</Typography>
              {analytics.socialAnalytics ? (
                <div>
                  <Typography>Twitter: {analytics.socialAnalytics.twitter?.tweetCount || 0} tweets, {analytics.socialAnalytics.twitter?.mentionCount || 0} mentions</Typography>
                  <Typography>Reddit: {analytics.socialAnalytics.reddit?.postCount || 0} posts</Typography>
                  <Typography>Total Clients: {analytics.socialAnalytics.totalClients || 0}</Typography>
                </div>
              ) : (
                <Typography>No social data available</Typography>
              )}
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6">Designers</Typography>
              <ul>
                {designers.map(designer => (
                  <li key={designer._id}>{designer.name} - {designer.email}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default AdminDashboard;
