const express = require('express');
const router = express.Router();
const User = require('../models/User');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Configure multer for avatar uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const uploadDir = 'public/uploads/avatars';
        // Create directory if it doesn't exist
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        // Use user ID and timestamp for unique filenames
        const uniqueSuffix = `${req.session.user.id}-${Date.now()}`;
        cb(null, `avatar-${uniqueSuffix}${path.extname(file.originalname)}`);
    }
});

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB limit
    },
    fileFilter: function (req, file, cb) {
        // Accept only image files
        if (!file.originalname.match(/\.(jpg|jpeg|png|gif)$/)) {
            return cb(new Error('Only image files are allowed!'), false);
        }
        cb(null, true);
    }
});

router.get('/profile', async (req, res)=>{
  if(!req.session.user) return res.redirect('/login');
  const user = await User.findById(req.session.user.id);
  res.render('profile', { user });
});

router.post('/profile', upload.single('profilePhoto'), async (req, res)=>{
  if(!req.session.user) return res.redirect('/login');
  try {
    const u = await User.findById(req.session.user.id);
    const { firstName, lastName, phone, pincode, city, area, landmark, state, country, upi } = req.body;
    
    // Update basic info
    u.firstName = firstName;
    u.lastName = lastName;
    u.phone = phone;
    u.address = { pincode, city, area, landmark, state, country };
    if(upi) u.setUPI(upi);

    // Handle profile photo upload
    if (req.file) {
      // Delete old avatar if exists
      if (u.profilePhoto) {
        const oldAvatarPath = path.join(__dirname, '..', 'public', u.profilePhoto);
        if (fs.existsSync(oldAvatarPath)) {
          fs.unlinkSync(oldAvatarPath);
        }
      }
      // Set new avatar path relative to public directory
      u.profilePhoto = '/uploads/avatars/' + req.file.filename;
    }

    await u.save();
    req.flash('success', 'Profile updated successfully');
    res.redirect('/profile');
  } catch (error) {
    console.error('Profile update error:', error);
    req.flash('error', 'Failed to update profile');
    res.redirect('/profile');
  }
});

module.exports = router;