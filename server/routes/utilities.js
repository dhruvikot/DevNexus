const express = require('express');
const { body, validationResult } = require('express-validator');
const { auth, optionalAuth } = require('../middleware/auth');
const nodemailer = require('nodemailer');
const router = express.Router();

// Enhanced utilities (from factorial.js and other utilities)
// POST /api/utils/factorial - Calculate factorial
router.post('/factorial', [
  body('number').isInt({ min: 0, max: 100 }).withMessage('Number must be between 0 and 100')
], async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { number } = req.body;
    
    // Calculate factorial (from original factorial.js)
    function factorial(n) {
      let factorialValue = 1;
      if (n === 0 || n === 1) {
        return factorialValue;
      } else {
        for (let i = n; i >= 1; i--) {
          factorialValue = factorialValue * i;
        }
        return factorialValue;
      }
    }

    const result = factorial(number);
    const calculation = `${number}! = ${result}`;

    res.json({
      success: true,
      data: {
        input: number,
        result: result,
        calculation: calculation,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    next(error);
  }
});

// POST /api/utils/email - Send email
router.post('/email', [
  auth,
  body('to').isEmail().withMessage('Valid recipient email is required'),
  body('subject').notEmpty().withMessage('Subject is required'),
  body('text').notEmpty().withMessage('Message text is required')
], async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { to, subject, text, html } = req.body;

    // Create transporter (using Gmail as example)
    const transporter = nodemailer.createTransporter({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: to,
      subject: subject,
      text: text,
      html: html || text
    };

    await transporter.sendMail(mailOptions);

    res.json({
      success: true,
      message: 'Email sent successfully',
      data: {
        to: to,
        subject: subject,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/utils/random - Generate random data
router.get('/random', optionalAuth, (req, res, next) => {
  try {
    const type = req.query.type || 'number';
    const min = parseInt(req.query.min) || 1;
    const max = parseInt(req.query.max) || 100;
    const count = parseInt(req.query.count) || 1;

    let data = [];

    switch (type) {
      case 'number':
        for (let i = 0; i < count; i++) {
          data.push(Math.floor(Math.random() * (max - min + 1)) + min);
        }
        break;
      case 'string':
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        for (let i = 0; i < count; i++) {
          let result = '';
          for (let j = 0; j < (req.query.length || 8); j++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
          }
          data.push(result);
        }
        break;
      case 'uuid':
        for (let i = 0; i < count; i++) {
          data.push('xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
            const r = Math.random() * 16 | 0;
            const v = c === 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
          }));
        }
        break;
      default:
        return res.status(400).json({
          success: false,
          message: 'Invalid type. Supported types: number, string, uuid'
        });
    }

    res.json({
      success: true,
      data: {
        type: type,
        count: count,
        values: data,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/utils/health - System health check
router.get('/health', (req, res) => {
  res.json({
    success: true,
    data: {
      status: 'OK',
      environment: process.env.NODE_ENV || 'development',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      memory: process.memoryUsage(),
      version: process.version,
      platform: process.platform
    }
  });
});

// POST /api/utils/validate-email - Validate email format
router.post('/validate-email', [
  body('email').isEmail().withMessage('Valid email is required')
], (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email format',
        errors: errors.array()
      });
    }

    const { email } = req.body;

    res.json({
      success: true,
      message: 'Email format is valid',
      data: {
        email: email,
        valid: true,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;


