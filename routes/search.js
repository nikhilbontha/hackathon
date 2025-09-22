const express = require('express');
const router = express.Router();
const querystring = require('querystring');
const BusBooking = require('../models/BusBooking');
const { getCityInfo } = require('../utils/cityMappings');
const { getStationInfo } = require('../utils/trainStations');

// helper: create platform search URLs
function platformSearchLinks(q, type, destination, date) {
  // q: search query string (source city)
  const source = encodeURIComponent(q);
  const dest = encodeURIComponent(destination || '');
  
  // Safely parse and format the date
  let searchDate = '';
  if (date) {
    try {
      // Handle date array or string
      const dateStr = Array.isArray(date) ? date[0] : date;
      if (dateStr) {
        const dateParts = dateStr.split('-');
        if (dateParts.length === 3) {
          const [year, month, day] = dateParts;
          const dateObj = new Date(year, month - 1, day);
          if (!isNaN(dateObj.getTime())) {
            searchDate = dateObj.toISOString().split('T')[0];
          }
        }
      }
    } catch (err) {
      console.error('Date parsing error:', err);
      searchDate = '';
    }
  }
  const links = [];
  
  if (type === 'product') {
    // Clean and format the search query
    const searchQuery = source.trim();
    
    // Properly encode search terms for each platform
    const amazonSearch = encodeURIComponent(searchQuery + ' jeans');
    const flipkartSearch = encodeURIComponent(searchQuery + ' jeans');
    const myntraSearch = searchQuery.toLowerCase().replace(/\s+/g, '-');
    const ajioSearch = encodeURIComponent(searchQuery + ' jeans');

    links.push({ 
      platform: 'Amazon', 
      url: `https://www.amazon.in/s?k=${amazonSearch}&rh=n%3A1571271031&dc&qid=1631234567&ref=sr_nr_n_1`
    });
    links.push({ 
      platform: 'Flipkart', 
      url: `https://www.flipkart.com/clothing/bottomwear/jeans/pr?q=${flipkartSearch}`
    });
    links.push({ 
      platform: 'Myntra', 
      url: `https://www.myntra.com/men-jeans?q=${myntraSearch}`
    });
    links.push({ 
      platform: 'Ajio', 
      url: `https://www.ajio.com/search/?text=${ajioSearch}&query=${ajioSearch}&category=1314`
    });
  } else if (type === 'bus') {
    // Format date as DD-MMM-YYYY for RedBus
    const formattedDate = date ? new Date(date).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }).replace(/ /g, '-') : '';

    const fromCity = getCityInfo(source);
    const toCity = getCityInfo(destination);
    links.push({ 
      platform: 'RedBus', 
      url: `https://www.redbus.in/bus-tickets/${source.toLowerCase()}-to-${destination.toLowerCase()}?fromCityName=${fromCity.name}&fromCityId=${fromCity.id}&srcCountry=${fromCity.country}&fromCityType=${fromCity.type}&toCityName=${toCity.name}&toCityId=${toCity.id}&destCountry=${toCity.country}&toCityType=${toCity.type}&onward=${formattedDate}&doj=${formattedDate}&ref=home`
    });
    links.push({ 
      platform: 'AbhiBus', 
      url: `https://www.abhibus.com/${source.toLowerCase()}-to-${dest.toLowerCase()}-bus-tickets`
    });
    links.push({ 
      platform: 'MakeMyTrip', 
      url: `https://www.makemytrip.com/bus/search/${source.toLowerCase()}-to-${dest.toLowerCase()}`
    });
  } else if (type === 'train') {
    // Format date for train bookings (dd-mm-yyyy)
    const formattedDate = date ? new Date(date).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }).replace(/\//g, '-') : '';

    // Clean up city names
    const fromCity = source.toLowerCase().trim();
    const toCity = destination.toLowerCase().trim();

    // IRCTC - Using their main train search page
    links.push({ 
      platform: 'IRCTC', 
      url: `https://www.irctc.co.in/nget/train-search`
    });
    
    // ConfirmTkt - Using their main search URL with date
    links.push({ 
      platform: 'ConfirmTkt', 
      url: `https://www.confirmtkt.com/rbooking/`
    });
    
    // RailYatri - Using their train search URL with date
    links.push({ 
      platform: 'RailYatri', 
      url: `https://www.railyatri.in/time-table/${fromCity}-to-${toCity}?date=${formattedDate}`
    });
  } else if (type === 'flight') {
    links.push({ platform: 'MakeMyTrip', url: `https://www.makemytrip.com/flight/search?fromCity=${source}&toCity=${dest}&date=${searchDate}` });
    links.push({ platform: 'Skyscanner', url: `https://www.skyscanner.co.in/transport/flights/${source}/${dest}/${searchDate}/` });
    links.push({ platform: 'Kayak', url: `https://www.kayak.co.in/flights/${source}-${dest}/${searchDate}` });
  } else if (type === 'movie') {
    // Clean up city name and format
    const cityName = source.toLowerCase().trim().replace(/\s+/g, '-');
    
    // District - First option
    links.push({ 
      platform: 'District', 
      url: 'https://www.district.in/movies/?utm_source=paytm_redirection'
    });
    
    // BookMyShow - Second option
    links.push({ 
      platform: 'BookMyShow', 
      url: `https://in.bookmyshow.com/explore/movies-${cityName}?cat=MT`
    });
    
    // TicketNew
    links.push({ 
      platform: 'TicketNew', 
      url: `https://ticketnew.com/movies/${cityName}`
    });
  }
  return links;
}

// Get bus booking data from MongoDB
async function getBusBookings(source, destination) {
  try {
    const bookings = await BusBooking.find({
      source: new RegExp(source, 'i'),
      destination: new RegExp(destination || '.*', 'i'),
      departureDate: { $gte: new Date() },
      availableSeats: { $gt: 0 }
    }).sort('price').limit(8);

    return bookings.map(booking => ({
      title: `${booking.operator} - ${booking.busType}`,
      image: `/images/demo${Math.floor(Math.random() * 4) + 1}.jpg`,
      platform: booking.operator,
      price: booking.price,
      stock: booking.availableSeats,
      url: platformSearchLinks(booking.source, 'ticket')[0].url,
      source: booking.source,
      destination: booking.destination,
      departureDate: booking.departureDate
    }));
  } catch (err) {
    console.error('Error fetching bus bookings:', err);
    return [];
  }
}

// simulated product metadata for demo (in real app replace with scrapers/APIs)
function simulatedProducts(q, type) {
  let base;
  if (type === 'product') {
    const searchQuery = q.toLowerCase().trim();
    
    // Create more specific product data
    base = [
      { title: `${searchQuery} - Slim Fit Men's Jeans`, platform: 'Amazon', basePrice: 599 },
      { title: `${searchQuery} - Regular Fit Denim Jeans`, platform: 'Flipkart', basePrice: 849 },
      { title: `${searchQuery} - Stretch Comfort Jeans`, platform: 'Myntra', basePrice: 1099 },
      { title: `${searchQuery} - Fashion Denim Collection`, platform: 'Ajio', basePrice: 1349 }
    ];
    
    // Generate product-specific search URLs
    const links = platformSearchLinks(q, 'product');
    
    return base.map((item, idx) => {
      // Find the matching platform URL
      const platformLink = links.find(link => link.platform === item.platform);
      
      return {
        title: `${q} - ${item.title}`,
        image: `/images/demo${(idx%4)+1}.jpg`,
        platform: item.platform,
        price: item.basePrice,
        stock: 5 + idx*3,
        url: platformLink ? platformLink.url : '#'
      };
    });
  }
  // For tickets, data will be handled by getBusBookings
  return [];
}

router.get('/search', async (req, res) => {
  const source = ((req.query.from || req.query.source || req.query.q || '') + '').trim();
  const destination = ((req.query.to || req.query.destination || '') + '').trim();
  
  // Handle date with proper formatting
  let date = '';
  try {
    if (req.query.date) {
      // If date is provided in the query, use it
      date = req.query.date;
    } else {
      // Otherwise use today's date in YYYY-MM-DD format
      const today = new Date();
      date = today.getFullYear() + '-' + 
             String(today.getMonth() + 1).padStart(2, '0') + '-' + 
             String(today.getDate()).padStart(2, '0');
    }
  } catch (err) {
    console.error('Error formatting date:', err);
    date = '';
  }
  
  const type = (req.query.type || 'product'); // product, bus, train, flight, movie
  const sort = req.query.sort || 'relevance';
  const rating = req.query.rating || 'any';
  
  console.log('Search params:', { source, destination, type, date }); // Debug log
  
  // For demo - build 3+ references using platformSearchLinks
  const links = platformSearchLinks(source, type, destination, date);
  
  let products;
  if (type === 'bus') {
    // Handle bus ticket search
    products = await getBusBookings(source, destination);
  } else {
    // Handle product search
    products = simulatedProducts(source, type);
  }
  
  res.render('search_results', { 
    source,
    destination,
    type, 
    links, 
    products, 
    sort, 
    rating,
    isTicketSearch: type === 'ticket'
  });
});

module.exports = router;