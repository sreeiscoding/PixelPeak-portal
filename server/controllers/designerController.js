const Project = require('../models/Project');
const Earnings = require('../models/Earnings');
const cloudinary = require('cloudinary').v2;

// Configure Cloudinary
if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
  });
}

const getProjects = async (req, res) => {
  try {
    const projects = await Project.find({ designerId: req.user.id });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getEarnings = async (req, res) => {
  try {
    const earnings = await Earnings.aggregate([
      { $match: { userId: req.user.id } },
      {
        $group: {
          _id: '$projectId',
          totalEarnings: { $sum: '$amount' }
        }
      },
      {
        $lookup: {
          from: 'projects',
          localField: '_id',
          foreignField: '_id',
          as: 'project'
        }
      },
      { $unwind: '$project' },
      {
        $project: {
          projectId: '$_id',
          totalEarnings: 1,
          clientSource: '$project.clientSource',
          status: '$project.status'
        }
      }
    ]);
    res.json(earnings);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const uploadFile = async (req, res) => {
  try {
    const { projectId } = req.body;
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    // Find the project and ensure it belongs to the logged-in designer
    const project = await Project.findOne({ _id: projectId, designerId: req.user.id });
    if (!project) {
      return res.status(404).json({ message: 'Project not found or access denied' });
    }

    // Upload to Cloudinary
    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          resource_type: 'auto',
          quality: 'auto'
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );
      stream.end(req.file.buffer);
    });

    // Add the URL to the project's fileUrls array
    project.fileUrls.push(result.secure_url);
    await project.save();

    res.json({ message: 'File uploaded successfully', url: result.secure_url });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ message: 'Server error during upload' });
  }
};

module.exports = { getProjects, getEarnings, uploadFile };
