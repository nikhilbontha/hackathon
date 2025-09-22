const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const uuid = require('uuid');

// simple register
router.get('/register', (req, res)=> res.render('register'));
router.post('/register', async (req, res)=>{
  try{
    const { firstName, lastName, email, password, phone } = req.body;
    const hash = await bcrypt.hash(password, 10);
    let u = new User({ firstName, lastName, email, phone, passwordHash: hash });
    await u.save();
    req.flash('success','Registered. Please login.');
    res.redirect('/login');
  }catch(e){
    console.error(e);
    req.flash('error','Registration failed - email maybe used');
    res.redirect('/register');
  }
});

router.get('/login', (req, res)=> res.render('login'));
router.post('/login', async (req, res)=>{
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if(!user){ req.flash('error','Invalid credentials'); return res.redirect('/login'); }
  const ok = await bcrypt.compare(password, user.passwordHash);
  if(!ok){ req.flash('error','Invalid credentials'); return res.redirect('/login'); }
  req.session.user = { id: user._id, name: user.firstName, email: user.email };
  res.redirect('/dashboard');
});

router.get('/logout', (req, res)=>{
  req.session.destroy(()=> res.redirect('/'));
});

router.get('/dashboard', async (req, res)=>{
  if(!req.session.user) return res.redirect('/login');
  const user = await User.findById(req.session.user.id);
  res.render('dashboard', { user });
});

module.exports = router;