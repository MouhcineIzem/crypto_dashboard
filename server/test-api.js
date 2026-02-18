import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api/crypto';

async function testEndpoints() {
    console.log('🧪 Testing API endpoints...\n');

    try {
        // Test 1: Top cryptos
        console.log('1️⃣ Testing /top...');
        const top = await axios.get(`${BASE_URL}/top?limit=5`);
        console.log(`✅ Got ${top.data.count} cryptos`);
        console.log(`   First crypto: ${top.data.data[0].name} - $${top.data.data[0].current_price}\n`);

        // Test 2: Details
        console.log('2️⃣ Testing /details/bitcoin...');
        const details = await axios.get(`${BASE_URL}/details/bitcoin`);
        console.log(`✅ Bitcoin price: $${details.data.data.current_price}`);
        console.log(`   24h change: ${details.data.data.price_change_percentage_24h.toFixed(2)}%\n`);

        // Test 3: History
        console.log('3️⃣ Testing /history/ethereum...');
        const history = await axios.get(`${BASE_URL}/history/ethereum?days=7`);
        console.log(`✅ Got ${history.data.data.prices.length} price points\n`);

        // Test 4: Trending
        console.log('4️⃣ Testing /trending...');
        const trending = await axios.get(`${BASE_URL}/trending`);
        console.log(`✅ Trending coins: ${trending.data.data.map(c => c.name).join(', ')}\n`);

        console.log('🎉 All tests passed!');
    } catch (error) {
        console.error('❌ Test failed:', error.message);
    }
}

testEndpoints();