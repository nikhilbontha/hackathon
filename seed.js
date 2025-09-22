/**
 * Run `npm run seed` to seed a demo user and some sample wishlist/notifications.
 */
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Ticket = require('./models/Ticket');
const bcrypt = require('bcryptjs');

async function run(){
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/smart_ai_agent');
  
  // Clear existing data
  await User.deleteMany({});
  await Ticket.deleteMany({});
  
  // Create demo user
  const hash = await bcrypt.hash('Password123', 10);
  const u = new User({
    firstName: 'Nikhil',
    lastName: 'Bontha',
    email: 'nikhil@example.com',
    passwordHash: hash,
    phone: '9000000000',
    profilePhoto: '/images/avatar.png',
    notifications: [{ message: 'Demo: price dropped for Blue Jeans', date: new Date(), read:false }],
    wishlist: []
  });
  u.setUPI('nikhil@upi');
  await u.save();
  console.log('Seeded user: nikhil@example.com with password Password123');

  // Sample data for different ticket types
  const cities = ['Hyderabad', 'Bangalore', 'Mumbai', 'Delhi', 'Chennai', 'Pune'];
  
  // Bus operators and types
  const busOperators = ['RedBus Premier', 'Orange Tours', 'KPN Travels', 'SRS Travels'];
  const busTypes = ['Express', 'Luxury Sleeper', 'AC Volvo', 'Super Deluxe'];
  
  // Train operators and types
  const trainOperators = ['Indian Railways', 'IRCTC Special'];
  const trainNames = ['Rajdhani Express', 'Shatabdi Express', 'Duronto Express', 'Vande Bharat'];
  
  // Flight operators
  const flightOperators = ['IndiGo', 'Air India', 'SpiceJet', 'Vistara'];
  
  // Movie theaters and movies
  const theaters = ['PVR Cinemas', 'INOX', 'Cinepolis', 'AMB Cinemas'];
  const movies = ['Inception 2', 'Avatar 3', 'Mission Impossible 8', 'Fast & Furious 12'];

  // Create sample tickets
  for (let i = 0; i < 80; i++) {
    const sourceIdx = Math.floor(Math.random() * cities.length);
    let destIdx = Math.floor(Math.random() * cities.length);
    while (destIdx === sourceIdx) {
      destIdx = Math.floor(Math.random() * cities.length);
    }

    const ticketType = ['bus', 'train', 'flight', 'movie'][Math.floor(i/20)]; // 20 tickets each
    let ticket;

    switch(ticketType) {
      case 'bus':
        ticket = {
          type: 'bus',
          source: cities[sourceIdx],
          destination: cities[destIdx],
          operator: busOperators[Math.floor(Math.random() * busOperators.length)],
          busType: busTypes[Math.floor(Math.random() * busTypes.length)],
          departureDate: new Date(Date.now() + Math.random() * 30 * 24 * 60 * 60 * 1000),
          price: 500 + Math.floor(Math.random() * 2000),
          availableSeats: Math.floor(Math.random() * 30) + 10,
          amenities: ['Wi-Fi', 'USB Charging', 'Water Bottle']
        };
        break;

      case 'train':
        ticket = {
          type: 'train',
          source: cities[sourceIdx],
          destination: cities[destIdx],
          operator: trainOperators[Math.floor(Math.random() * trainOperators.length)],
          trainName: trainNames[Math.floor(Math.random() * trainNames.length)],
          trainNumber: '12' + Math.floor(Math.random() * 900 + 100),
          departureDate: new Date(Date.now() + Math.random() * 30 * 24 * 60 * 60 * 1000),
          class: ['1A', '2A', '3A', 'SL'][Math.floor(Math.random() * 4)],
          price: 1000 + Math.floor(Math.random() * 3000),
          availableSeats: Math.floor(Math.random() * 50) + 20,
          amenities: ['Pantry Car', 'Bedroll', 'E-Catering']
        };
        break;

      case 'flight':
        ticket = {
          type: 'flight',
          source: cities[sourceIdx],
          destination: cities[destIdx],
          operator: flightOperators[Math.floor(Math.random() * flightOperators.length)],
          flightNumber: ['6E', 'AI', 'SG', 'UK'][Math.floor(Math.random() * 4)] + Math.floor(Math.random() * 9000 + 1000),
          departureDate: new Date(Date.now() + Math.random() * 30 * 24 * 60 * 60 * 1000),
          price: 3000 + Math.floor(Math.random() * 7000),
          availableSeats: Math.floor(Math.random() * 20) + 5,
          amenities: ['Meal', 'Extra Legroom', 'Priority Boarding']
        };
        break;

      case 'movie':
        ticket = {
          type: 'movie',
          source: cities[sourceIdx], // city where movie is showing
          theater: theaters[Math.floor(Math.random() * theaters.length)],
          movieName: movies[Math.floor(Math.random() * movies.length)],
          showTime: new Date(Date.now() + Math.random() * 7 * 24 * 60 * 60 * 1000),
          screen: 'Screen ' + (Math.floor(Math.random() * 5) + 1),
          price: 200 + Math.floor(Math.random() * 300),
          availableSeats: Math.floor(Math.random() * 100) + 50,
          amenities: ['4K Projection', 'Dolby Atmos', 'Recliner Seats']
        };
        break;
    }

    ticket.user = u._id;
    ticket.bookingStatus = 'pending';
    await new Ticket(ticket).save();
  }
  
  console.log('Seeded 20 tickets each for bus, train, flight, and movie bookings');
  process.exit(0);
}

run().catch(e=>{ console.error(e); process.exit(1); });