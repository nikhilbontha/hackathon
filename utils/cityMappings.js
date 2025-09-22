// City ID mappings for RedBus
const cityMappings = {
    // Common cities with their RedBus IDs
    'hyderabad': { id: '124', name: 'Hyderabad', country: 'India', type: 'CITY' },
    'khammam': { id: '401', name: 'Khammam', country: 'IND', type: 'CITY' },
    'bangalore': { id: '122', name: 'Bangalore', country: 'India', type: 'CITY' },
    'mumbai': { id: '462', name: 'Mumbai', country: 'India', type: 'CITY' },
    'delhi': { id: '733', name: 'Delhi', country: 'India', type: 'CITY' },
    'chennai': { id: '123', name: 'Chennai', country: 'India', type: 'CITY' },
    'pune': { id: '130', name: 'Pune', country: 'India', type: 'CITY' }
};

function getCityInfo(cityName) {
    const key = cityName.toLowerCase().trim();
    return cityMappings[key] || {
        id: 'undefined',
        name: cityName,
        country: 'India',
        type: 'CITY'
    };
}

module.exports = {
    cityMappings,
    getCityInfo
};