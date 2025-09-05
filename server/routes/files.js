const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs').promises;
const { auth } = require('../middleware/auth');
const File = require('../models/File');
const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    // Allow common file types - check extension OR mimetype
    const allowedExtensions = /\.(jpeg|jpg|png|gif|bmp|webp|svg|pdf|doc|docx|txt|rtf|mp4|mp3|wav|avi|mov|zip|rar)$/i;
    const allowedMimeTypes = /^(image\/|application\/pdf|application\/msword|application\/vnd\.openxmlformats-officedocument\.wordprocessingml\.document|text\/|audio\/|video\/|application\/zip|application\/x-rar-compressed)/;
    
    const hasValidExtension = allowedExtensions.test(file.originalname);
    const hasValidMimeType = allowedMimeTypes.test(file.mimetype);

    if (hasValidExtension || hasValidMimeType) {
      return cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only images, documents, and media files are allowed.'));
    }
  }
});

// Enhanced file management (from node folder functionality)
// GET /api/files - List all files
router.get('/', auth, async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const files = await File.find({ uploadedBy: req.user._id })
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await File.countDocuments({ uploadedBy: req.user._id });

    res.json({
      success: true,
      data: files,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    next(error);
  }
});

// POST /api/files/upload - Upload file
router.post('/upload', auth, upload.single('file'), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded'
      });
    }

    const file = new File({
      filename: req.file.filename,
      originalName: req.file.originalname,
      mimetype: req.file.mimetype,
      size: req.file.size,
      path: req.file.path,
      uploadedBy: req.user._id
    });

    await file.save();

    res.status(201).json({
      success: true,
      message: 'File uploaded successfully',
      data: file
    });
  } catch (error) {
    // Clean up uploaded file if database save fails
    if (req.file) {
      try {
        await fs.unlink(req.file.path);
      } catch (unlinkError) {
        console.error('Error deleting uploaded file:', unlinkError);
      }
    }
    next(error);
  }
});

// GET /api/files/:id - Download file
router.get('/:id', auth, async (req, res, next) => {
  try {
    const file = await File.findOne({ 
      _id: req.params.id, 
      uploadedBy: req.user._id 
    });

    if (!file) {
      return res.status(404).json({
        success: false,
        message: 'File not found'
      });
    }

    // Check if file exists on disk
    try {
      await fs.access(file.path);
    } catch (error) {
      return res.status(404).json({
        success: false,
        message: 'File not found on disk'
      });
    }

    res.download(file.path, file.originalName);
  } catch (error) {
    next(error);
  }
});

// DELETE /api/files/:id - Delete file
router.delete('/:id', auth, async (req, res, next) => {
  try {
    const file = await File.findOne({ 
      _id: req.params.id, 
      uploadedBy: req.user._id 
    });

    if (!file) {
      return res.status(404).json({
        success: false,
        message: 'File not found'
      });
    }

    // Delete file from disk
    try {
      await fs.unlink(file.path);
    } catch (error) {
      console.error('Error deleting file from disk:', error);
    }

    // Delete file record from database
    await File.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'File deleted successfully'
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/files/content/:id - Read file content (for text files)
router.get('/content/:id', auth, async (req, res, next) => {
  try {
    const file = await File.findOne({ 
      _id: req.params.id, 
      uploadedBy: req.user._id 
    });

    if (!file) {
      return res.status(404).json({
        success: false,
        message: 'File not found'
      });
    }

    // Only allow text files
    const textTypes = ['text/plain', 'application/json', 'text/html', 'text/css', 'text/javascript'];
    if (!textTypes.includes(file.mimetype)) {
      return res.status(400).json({
        success: false,
        message: 'File type not supported for content reading'
      });
    }

    const content = await fs.readFile(file.path, 'utf8');

    res.json({
      success: true,
      data: {
        filename: file.originalName,
        content: content,
        size: file.size,
        mimetype: file.mimetype
      }
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;



