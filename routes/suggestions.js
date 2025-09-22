const express = require('express');
const router = express.Router();
const { getCityInfo } = require('../utils/cityMappings');

// Common product categories and terms for demo
const productSuggestions = [
    'Jeans', 'T-Shirts', 'Shoes', 'Watches', 'Bags', 'Laptops', 'Phones',
    'Black Jeans', 'Blue Jeans', 'White Shirt', 'Running Shoes', 'Smart Watch',
    'Leather Bag', 'Gaming Laptop', 'Smartphone'
];

// Common Indian cities
const cities = [
    'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata',
    'Pune', 'Ahmedabad', 'Jaipur', 'Surat', 'Lucknow', 'Kanpur',
    'Nagpur', 'Indore', 'Thane', 'Bhopal', 'Visakhapatnam', 'Patna',
    'Vadodara', 'Ghaziabad', 'Ludhiana', 'Agra', 'Nashik', 'Faridabad',
    'Meerut', 'Rajkot', 'Varanasi', 'Srinagar', 'Aurangabad', 'Dhanbad',
    'Amritsar', 'Navi Mumbai', 'Allahabad', 'Ranchi', 'Howrah', 'Coimbatore',
    'Jabalpur', 'Gwalior', 'Vijayawada', 'Jodhpur', 'Madurai', 'Raipur'
];

router.get('/api/suggestions', (req, res) => {
    const { q, type } = req.query;
    const query = (q || '').toLowerCase();
    let suggestions = [];

    if (!query) {
        return res.json([]);
    }

    if (type === 'product') {
        suggestions = productSuggestions
            .filter(item => item.toLowerCase().includes(query))
            .slice(0, 5);
    } else if (['bus', 'train', 'flight', 'movie'].includes(type)) {
        suggestions = cities
            .filter(city => city.toLowerCase().includes(query))
            .slice(0, 5);
    }

    res.json(suggestions);
});

module.exports = router;