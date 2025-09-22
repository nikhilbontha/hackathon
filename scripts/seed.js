require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('../models/User');
const Product = require('../models/Product');
const Transport = require('../models/Transport');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/smart_ai';
mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true }).then(async () => {
  console.log('Connected to Mongo, seeding data...');
  try {
    await User.deleteMany({});
    await Product.deleteMany({});
    await Transport.deleteMany({});

    const passHash = await bcrypt.hash('Test@1234', 10);
    const demoUser = await User.create({
      name: 'Demo',
      surname: 'User',
      dob: new Date('2000-01-01'),
      email: 'test@smartai.com',
      phone: '9000000000',
      address: { pincode: '500001', city: 'Hyderabad', landmark: 'Near Mall', area: 'Banjara', state: 'Telangana', country: 'India' },
      gender: 'Male',
      avatarUrl: '/default-avatar.png',
      passwordHash: passHash,
      encryptedUPI: ''
    });
    console.log('Created demo user:', demoUser.email);

    const products = [
      { title:'Blue Jeans 34 - Amazon', price:899, platform:'Amazon', stock:10, rating:4.2, images:[], qualityTag:'Good', description:'Comfort fit blue jeans', category:'clothing' },
      { title:'Blue Jeans 34 - Ajio', price:799, platform:'Ajio', stock:5, rating:4.0, images:[], qualityTag:'Good', description:'Slim fit', category:'clothing' },
      { title:'Blue Jeans 34 - Myntra', price:849, platform:'Myntra', stock:2, rating:4.3, images:[], qualityTag:'Premium', description:'Regular fit', category:'clothing' }
    ];
    await Product.insertMany(products);
    console.log('Inserted products');

    const now = new Date();
    const transports = [
      { type:'train', provider:'ExpressRail', from:'HYD', to:'KMM', departure:new Date(now.getTime()+86400000), arrival:new Date(now.getTime()+90000000), duration:'5h', seats:[{seatNo:'A1',type:'window',price:499,availability:true}], rating:4.1 },
      { type:'bus', provider:'SuperBus', from:'HYD', to:'KMM', departure:new Date(now.getTime()+90000000), arrival:new Date(now.getTime()+126000000), duration:'7h', seats:[{seatNo:'B1',type:'side',price:299,availability:true}], rating:3.9 }
    ];
    await Transport.insertMany(transports);
    console.log('Inserted transports');

    console.log('Seeding complete.');
  } catch (e) {
    console.error('Seeding error:', e);
  } finally {
    mongoose.disconnect();
  }
}).catch(err => { console.error('Mongo connect error', err); });
