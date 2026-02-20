import db from './server/db.js';

async function viewData() {
    try {
        console.log('--- User Table ---');
        const [users] = await db.query('SELECT * FROM user');
        console.table(users);

        console.log('\n--- UserToken Table ---');
        const [tokens] = await db.query('SELECT * FROM usertoken');
        console.table(tokens);

        process.exit(0);
    } catch (error) {
        console.error('Error fetching data:', error);
        process.exit(1);
    }
}

viewData();
