// Train station codes and names mapping
const stationMappings = {
    'hyderabad': { 
        code: 'SC', 
        name: 'Secunderabad Jn',
        fullName: 'secunderabad-junction'
    },
    'khammam': { 
        code: 'KMT', 
        name: 'Khammam',
        fullName: 'khammam'
    },
    'mumbai': {
        code: 'CSMT',
        name: 'Mumbai CST',
        fullName: 'mumbai-cst'
    },
    'delhi': {
        code: 'NDLS',
        name: 'New Delhi',
        fullName: 'new-delhi'
    }
};

function getStationInfo(cityName) {
    const key = cityName.toLowerCase().trim();
    return stationMappings[key] || {
        code: cityName.toUpperCase().substring(0, 4),
        name: cityName,
        fullName: cityName.toLowerCase().replace(/\s+/g, '-')
    };
}

module.exports = {
    stationMappings,
    getStationInfo
};