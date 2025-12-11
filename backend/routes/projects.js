import express from 'express';
import Project from '../models/Project.js';
import { body, validationResult } from 'express-validator';

const router = express.Router();

// GET all projects
router.get('/', async (req, res) => {
  try {
    const projects = await Project.find()
      .sort({ createdAt: -1 })
      .select('-__v');
    
    // Format projects for frontend
    const formattedProjects = projects.map(project => ({
      id: project._id,
      name: project.name,
      description: project.description,
      image: project.image,
      technologies: project.technologies,
      teamSize: project.teamSize,
      start: new Date(project.startDate).toLocaleDateString('vi-VN', { 
        month: '2-digit', 
        year: 'numeric' 
      }),
      end: new Date(project.endDate).toLocaleDateString('vi-VN', { 
        month: '2-digit', 
        year: 'numeric' 
      }),
      startDate: project.startDate,
      endDate: project.endDate,
      role: project.role,
      links: project.links,
    }));

    res.json({
      success: true,
      count: formattedProjects.length,
      data: formattedProjects,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching projects',
      error: error.message,
    });
  }
});

// GET featured projects
router.get('/featured', async (req, res) => {
  try {
    const projects = await Project.find({ featured: true })
      .sort({ createdAt: -1 })
      .select('-__v')
      .limit(6);

    const formattedProjects = projects.map(project => ({
      id: project._id,
      name: project.name,
      description: project.description,
      image: project.image,
      technologies: project.technologies,
      teamSize: project.teamSize,
      start: new Date(project.startDate).toLocaleDateString('vi-VN', { 
        month: '2-digit', 
        year: 'numeric' 
      }),
      end: new Date(project.endDate).toLocaleDateString('vi-VN', { 
        month: '2-digit', 
        year: 'numeric' 
      }),
      role: project.role,
      links: project.links,
    }));

    res.json({
      success: true,
      count: formattedProjects.length,
      data: formattedProjects,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching featured projects',
      error: error.message,
    });
  }
});

// GET single project by ID
router.get('/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id).select('-__v');

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }

    const formattedProject = {
      id: project._id,
      name: project.name,
      description: project.description,
      image: project.image,
      technologies: project.technologies,
      teamSize: project.teamSize,
      start: new Date(project.startDate).toLocaleDateString('vi-VN', { 
        month: '2-digit', 
        year: 'numeric' 
      }),
      end: new Date(project.endDate).toLocaleDateString('vi-VN', { 
        month: '2-digit', 
        year: 'numeric' 
      }),
      role: project.role,
      links: project.links,
    };

    res.json({
      success: true,
      data: formattedProject,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching project',
      error: error.message,
    });
  }
});

// POST create new project (Admin only)
router.post(
  '/',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('description').trim().notEmpty().withMessage('Description is required'),
    body('image').trim().notEmpty().withMessage('Image URL is required'),
    body('technologies').isArray().withMessage('Technologies must be an array'),
    body('teamSize').isInt({ min: 1 }).withMessage('Team size must be a positive integer'),
    body('startDate').isISO8601().withMessage('Start date must be a valid date'),
    body('endDate').isISO8601().withMessage('End date must be a valid date'),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          errors: errors.array(),
        });
      }

      const project = new Project(req.body);
      await project.save();

      res.status(201).json({
        success: true,
        message: 'Project created successfully',
        data: project,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error creating project',
        error: error.message,
      });
    }
  }
);

// PUT update project (Admin only)
router.put('/:id', async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }

    res.json({
      success: true,
      message: 'Project updated successfully',
      data: project,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating project',
      error: error.message,
    });
  }
});

// DELETE project (Admin only)
router.delete('/:id', async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }

    res.json({
      success: true,
      message: 'Project deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting project',
      error: error.message,
    });
  }
});

export default router;

