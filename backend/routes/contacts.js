import express from 'express';
import Contact from '../models/Contact.js';
import { body, validationResult } from 'express-validator';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const router = express.Router();

// Configure Nodemailer
const createTransporter = () => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    throw new Error('Email configuration missing. Please set EMAIL_USER and EMAIL_PASS in .env file.');
  }
  
  return nodemailer.createTransport({
    service: process.env.EMAIL_SERVICE || 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS.replace(/\s/g, ''), // Remove spaces from app password
    },
  });
};

// GET all contacts (Admin only)
router.get('/', async (req, res) => {
  try {
    const contacts = await Contact.find()
      .sort({ createdAt: -1 })
      .select('-__v');

    res.json({
      success: true,
      count: contacts.length,
      data: contacts,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching contacts',
      error: error.message,
    });
  }
});

// POST create new contact and send email
router.post(
  '/',
  [
    body('name')
      .trim()
      .notEmpty()
      .withMessage('Họ và tên là bắt buộc')
      .isLength({ min: 2 })
      .withMessage('Họ và tên phải có ít nhất 2 ký tự'),
    body('email')
      .trim()
      .notEmpty()
      .withMessage('Email là bắt buộc')
      .isEmail()
      .withMessage('Email không hợp lệ')
      .normalizeEmail(),
    body('subject')
      .trim()
      .notEmpty()
      .withMessage('Chủ đề là bắt buộc')
      .isLength({ min: 3 })
      .withMessage('Chủ đề phải có ít nhất 3 ký tự'),
    body('message')
      .trim()
      .notEmpty()
      .withMessage('Nội dung là bắt buộc')
      .isLength({ min: 10 })
      .withMessage('Nội dung phải có ít nhất 10 ký tự'),
  ],
  async (req, res) => {
    try {
      console.log('📧 Contact form submission received:', {
        name: req.body.name,
        email: req.body.email,
        subject: req.body.subject,
      });
      
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        console.log('❌ Validation errors:', errors.array());
        return res.status(400).json({
          success: false,
          message: 'Dữ liệu không hợp lệ. Vui lòng kiểm tra lại các trường.',
          errors: errors.array(),
        });
      }

      // Save contact to database
      const contact = new Contact(req.body);
      await contact.save();

      // Send email notification
      let emailSent = false;
      if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
        try {
          const transporter = createTransporter();
          
          const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.CONTACT_EMAIL || process.env.EMAIL_USER,
            subject: `[Portfolio Contact] ${req.body.subject}`,
            html: `
              <h2>New Contact Form Submission</h2>
              <p><strong>Name:</strong> ${req.body.name}</p>
              <p><strong>Email:</strong> ${req.body.email}</p>
              <p><strong>Subject:</strong> ${req.body.subject}</p>
              <p><strong>Message:</strong></p>
              <p>${req.body.message.replace(/\n/g, '<br>')}</p>
              <hr>
              <p><small>Submitted at: ${new Date().toLocaleString('vi-VN')}</small></p>
            `,
          };

          await transporter.sendMail(mailOptions);
          emailSent = true;
          console.log('✅ Email sent successfully to:', process.env.CONTACT_EMAIL || process.env.EMAIL_USER);
          
          // Update contact record
          contact.emailSent = true;
          await contact.save();
        } catch (emailError) {
          console.error('❌ Email sending error:', emailError.message);
          console.error('Email error details:', {
            code: emailError.code,
            command: emailError.command,
            response: emailError.response,
          });
          // Don't fail the request if email fails
        }
      } else {
        console.warn('⚠️ Email not configured. Set EMAIL_USER and EMAIL_PASS in .env to enable email notifications.');
      }

      res.status(201).json({
        success: true,
        message: 'Contact form submitted successfully',
        emailSent,
        data: {
          id: contact._id,
          name: contact.name,
          email: contact.email,
          subject: contact.subject,
        },
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error submitting contact form',
        error: error.message,
      });
    }
  }
);

// GET single contact (Admin only)
router.get('/:id', async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id).select('-__v');

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found',
      });
    }

    res.json({
      success: true,
      data: contact,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching contact',
      error: error.message,
    });
  }
});

// PUT update contact status (Admin only)
router.put('/:id', async (req, res) => {
  try {
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found',
      });
    }

    res.json({
      success: true,
      message: 'Contact updated successfully',
      data: contact,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating contact',
      error: error.message,
    });
  }
});

// DELETE contact (Admin only)
router.delete('/:id', async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found',
      });
    }

    res.json({
      success: true,
      message: 'Contact deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting contact',
      error: error.message,
    });
  }
});

export default router;

