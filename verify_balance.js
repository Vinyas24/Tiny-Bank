import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';

const BASE_URL = 'http://localhost:3000/api/user';

async function verifyBalance() {
    try {
        console.log('--- Verifying Balance Feature ---');

        const username = `testbal_${uuidv4().substring(0, 8)}`;
        const email = `${username}@example.com`;
        const password = 'password123';

        // 1. Register
        console.log(`\n1. Registering user: ${username}`);
        await axios.post(`${BASE_URL}/register`, {
            username, email, password, phone: '1234567890'
        });

        // 2. Login
        console.log(`\n2. Logging in...`);
        const loginRes = await axios.post(`${BASE_URL}/login`, {
            username, password
        });

        const token = loginRes.data.token;
        if (!token) throw new Error('No token received');
        console.log('Token received.');

        // 3. Check Balance
        console.log(`\n3. Fetching balance...`);
        const balRes = await axios.get(`${BASE_URL}/balance`, {
            headers: { Cookie: `token=${token}` } // Simulate cookie sent by browser
        });

        console.log('Balance Response:', balRes.data);

        if (balRes.data.balance !== 100000.00 && balRes.data.balance !== "100000.00") {
            throw new Error(`Expected balance 100000.00, got ${balRes.data.balance}`);
        }

        console.log('\n--- Balance Verification Successful ---');
        process.exit(0);

    } catch (error) {
        console.error('\nVerification Failed:', error.response ? error.response.data : error.message);
        process.exit(1);
    }
}

verifyBalance();
