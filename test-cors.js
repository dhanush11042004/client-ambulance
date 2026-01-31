const axios = require('axios');

const API_BASE_URL = 'https://emergency-care-system.onrender.com/api';

async function testCORS() {
  console.log('Testing CORS policy...\n');

  try {
    // Test with custom headers to trigger preflight
    const config = {
      headers: {
        'Content-Type': 'application/json',
        'Origin': 'http://localhost:3000'
      }
    };

    console.log('1. Testing simple GET request (no preflight)');
    const response1 = await axios.get(`${API_BASE_URL}/ambulances/AMB001/status`, config);
    console.log('✅ GET Status:', response1.status);
    console.log('📊 CORS Headers:', {
      'Access-Control-Allow-Origin': response1.headers['access-control-allow-origin'],
      'Access-Control-Allow-Methods': response1.headers['access-control-allow-methods'],
      'Access-Control-Allow-Headers': response1.headers['access-control-allow-headers']
    });
    console.log('');

    console.log('2. Testing POST request (triggers preflight)');
    const testData = {
      location: { latitude: 40.7128, longitude: -74.0060 },
      severity: 1,
      peopleInvolved: 1,
      description: 'CORS Test'
    };
    
    const response2 = await axios.post(`${API_BASE_URL}/accidents`, testData, config);
    console.log('✅ POST Status:', response2.status);
    console.log('📊 Response:', response2.data);

  } catch (error) {
    if (error.response) {
      console.error('❌ HTTP Error:', error.response.status);
      console.error('📝 Message:', error.response.data);
      console.error('🔍 CORS Headers:', {
        'Access-Control-Allow-Origin': error.response.headers['access-control-allow-origin'],
        'Access-Control-Allow-Methods': error.response.headers['access-control-allow-methods']
      });
    } else {
      console.error('❌ Network Error:', error.message);
    }
  }
}

testCORS();