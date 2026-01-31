const axios = require('axios');

const API_BASE_URL = 'https://emergency-care-system.onrender.com/api';

async function testAPI() {
  console.log('Testing API endpoints...\n');

  try {
    // Test 1: Get ambulance status
    console.log('1. Testing GET /ambulances/AMB001/status');
    const statusResponse = await axios.get(`${API_BASE_URL}/ambulances/AMB001/status`);
    console.log('✅ Status:', statusResponse.status);
    console.log('📊 Data:', statusResponse.data);
    console.log('');

    // Test 2: Get in-route ambulances
    console.log('2. Testing GET /ambulances/in-route');
    const inRouteResponse = await axios.get(`${API_BASE_URL}/ambulances/in-route`);
    console.log('✅ Status:', inRouteResponse.status);
    console.log('📊 Data:', inRouteResponse.data);
    console.log('');

    // Test 3: Create a test accident
    console.log('3. Testing POST /accidents');
    const accidentData = {
      location: {
        latitude: 40.7128,
        longitude: -74.0060
      },
      severity: 2,
      peopleInvolved: 1,
      description: 'API Test Accident'
    };
    const accidentResponse = await axios.post(`${API_BASE_URL}/accidents`, accidentData);
    console.log('✅ Status:', accidentResponse.status);
    console.log('📊 Data:', accidentResponse.data);

  } catch (error) {
    console.error('❌ API Error:', error.response?.status || error.code);
    console.error('📝 Message:', error.response?.data || error.message);
  }
}

testAPI();