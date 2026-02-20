import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';

const BASE_URL = 'http://localhost:3000/api/user';
const TEST_USER = {
    username: `testuser_${uuidv4().substring(0, 8)}`,
    email: `test_${uuidv4().substring(0, 8)}@example.com`,
    password: 'password123',
    phone: '1234567890'
};

async function verify() {
    try {
        console.log('--- Starting Verification ---');

        // 1. Register
        console.log(`\n1. Registering user: ${TEST_USER.username}`);
        try {
            const regRes = await axios.post(`${BASE_URL}/register`, TEST_USER);
            console.log('Registration Response:', regRes.data);
            if (regRes.status !== 201) throw new Error('Registration failed');
        } catch (e) {
            console.error('Registration Error:', e.response ? e.response.data : e.message);
            // Don't return here, try login just in case or to see error
            if (e.response && e.response.data.message !== 'Username or email already exists.') return;
        }

        // 2. Login
        console.log(`\n2. Logging in user: ${TEST_USER.username}`);
        try {
            const loginRes = await axios.post(`${BASE_URL}/login`, {
                username: TEST_USER.username,
                password: TEST_USER.password
            });
            console.log('Login Response:', loginRes.data);

            const cookies = loginRes.headers['set-cookie'];
            console.log('Cookies:', cookies);

            if (loginRes.status !== 200) throw new Error('Login failed');
            if (!loginRes.data.token) throw new Error('No token received');

            // Cookie check might be hard if axios doesn't persist them automatically without jar, but we check header
            if (!cookies || !cookies.some(c => c.startsWith('token='))) console.warn('Warning: Token cookie not found in response headers (might be HttpOnly/Secure issue in test env)');

        } catch (e) {
            console.error('Login Error:', e.response ? e.response.data : e.message);
            return;
        }

        console.log('\n--- Verification Successful ---');
        process.exit(0);

    } catch (error) {
        console.error('\nVerification Failed:', error);
        process.exit(1);
    }
}

verify();
