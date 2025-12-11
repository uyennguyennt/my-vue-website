import express from 'express';
import Post from '../models/Post.js';
import { body, validationResult } from 'express-validator';

const router = express.Router();

// GET all posts (only published)
router.get('/', async (req, res) => {
  try {
    const posts = await Post.find({ published: true })
      .sort({ date: -1 })
      .select('-__v');
    
    // Format posts for frontend
    const formattedPosts = posts.map(post => ({
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      category: post.category,
      readTime: post.readTime,
      image: post.image,
      day: new Date(post.date).getDate(),
      month: new Date(post.date).toLocaleString('vi-VN', { month: 'short' }),
      date: new Date(post.date).toLocaleDateString('vi-VN'),
      content: post.content,
    }));

    res.json({
      success: true,
      count: formattedPosts.length,
      data: formattedPosts,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching posts',
      error: error.message,
    });
  }
});

// GET single post by slug
router.get('/:slug', async (req, res) => {
  try {
    const post = await Post.findOne({ 
      slug: req.params.slug, 
      published: true 
    }).select('-__v');

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found',
      });
    }

    // Format post for frontend
    const formattedPost = {
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      category: post.category,
      readTime: post.readTime,
      image: post.image,
      day: new Date(post.date).getDate(),
      month: new Date(post.date).toLocaleString('vi-VN', { month: 'short' }),
      date: new Date(post.date).toLocaleDateString('vi-VN'),
      content: post.content,
    };

    res.json({
      success: true,
      data: formattedPost,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching post',
      error: error.message,
    });
  }
});

// POST create new post (Admin only - in production, add authentication)
router.post(
  '/',
  [
    body('slug').trim().notEmpty().withMessage('Slug is required'),
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('excerpt').trim().notEmpty().withMessage('Excerpt is required'),
    body('content').isArray().withMessage('Content must be an array'),
    body('category').trim().notEmpty().withMessage('Category is required'),
    body('readTime').isInt({ min: 1 }).withMessage('Read time must be a positive integer'),
    body('image').trim().notEmpty().withMessage('Image URL is required'),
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

      const post = new Post(req.body);
      await post.save();

      res.status(201).json({
        success: true,
        message: 'Post created successfully',
        data: post,
      });
    } catch (error) {
      if (error.code === 11000) {
        return res.status(400).json({
          success: false,
          message: 'Post with this slug already exists',
        });
      }
      res.status(500).json({
        success: false,
        message: 'Error creating post',
        error: error.message,
      });
    }
  }
);

// PUT update post (Admin only)
router.put('/:id', async (req, res) => {
  try {
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found',
      });
    }

    res.json({
      success: true,
      message: 'Post updated successfully',
      data: post,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating post',
      error: error.message,
    });
  }
});

// DELETE post (Admin only)
router.delete('/:id', async (req, res) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found',
      });
    }

    res.json({
      success: true,
      message: 'Post deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting post',
      error: error.message,
    });
  }
});

export default router;

