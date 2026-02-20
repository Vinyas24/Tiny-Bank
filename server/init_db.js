import db from './db.js';

async function initDB() {
    try {
        console.log('Creating User table...');
        await db.query(`
      CREATE TABLE IF NOT EXISTS user (
        uid INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(255) NOT NULL UNIQUE,
        email VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        balance DECIMAL(10, 2) DEFAULT 100000.00,
        phone VARCHAR(20),
        role ENUM('Customer', 'Manager', 'Admin') DEFAULT 'Customer'
      )
    `);
        console.log('User table created or already exists.');

        console.log('Creating UserToken table...');
        await db.query(`
      CREATE TABLE IF NOT EXISTS usertoken (
        tid INT AUTO_INCREMENT PRIMARY KEY,
        token TEXT NOT NULL,
        uid INT NOT NULL,
        expiry DATETIME NOT NULL,
        FOREIGN KEY (uid) REFERENCES user(uid)
      )
    `);
        console.log('UserToken table created or already exists.');

        process.exit(0);
    } catch (error) {
        console.error('Error initializing database:', error);
        process.exit(1);
    }
}

initDB();
