import React, { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemText,
  Button,
  TextField,
  Box,
  Select,
  MenuItem,
  FormControl,
  InputLabel
} from '@mui/material';
import axios from 'axios';

const DesignerDashboard = () => {
  const [projects, setProjects] = useState([]);
  const [earnings, setEarnings] = useState([]);
  const [file, setFile] = useState(null);
  const [selectedProject, setSelectedProject] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const projectsRes = await axios.get('/api/designer/projects');
        setProjects(projectsRes.data);

        const earningsRes = await axios.get('/api/designer/earnings');
        setEarnings(earningsRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, []);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file || !selectedProject) return;
    const formData = new FormData();
    formData.append('file', file);
    formData.append('projectId', selectedProject);
    try {
      await axios.post('/api/designer/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      alert('File uploaded successfully');
      setFile(null);
      setSelectedProject('');
    } catch (error) {
      console.error('Upload error:', error);
      alert('Upload failed');
    }
  };

  return (
    <Container>
      <Typography variant="h4" gutterBottom>Designer Dashboard</Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6">Projects</Typography>
              <List>
                {projects.map(project => (
                  <ListItem key={project._id}>
                    <ListItemText
                      primary={`${project.clientSource} - ${project.status}`}
                      secondary={`Deadline: ${new Date(project.deadline).toLocaleDateString()}`}
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6">Earnings</Typography>
              <List>
                {earnings.map(earning => (
                  <ListItem key={earning.projectId}>
                    <ListItemText
                      primary={`${earning.clientSource} - $${earning.totalEarnings}`}
                      secondary={`Status: ${earning.status}`}
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6">File Upload</Typography>
              <Box component="form" noValidate autoComplete="off">
                <FormControl fullWidth margin="normal">
                  <InputLabel>Select Project</InputLabel>
                  <Select
                    value={selectedProject}
                    onChange={(e) => setSelectedProject(e.target.value)}
                    label="Select Project"
                  >
                    {projects.map(project => (
                      <MenuItem key={project._id} value={project._id}>
                        {project.clientSource} - {project.status}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <TextField
                  type="file"
                  onChange={handleFileChange}
                  fullWidth
                  margin="normal"
                  inputProps={{ accept: 'image/*,.pdf' }}
                />
                <Button variant="contained" onClick={handleUpload} disabled={!file || !selectedProject}>
                  Upload
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default DesignerDashboard;
