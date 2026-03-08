const { Client } = require('pg');

async function createDatabase() {
  const client = new Client({
    user: 'postgres',
    host: 'localhost',
    password: 'password',
    port: 5432,
    database: 'postgres',
  });

  try {
    await client.connect();
    console.log('Connected to PostgreSQL server.');
    
    // Check if database exists
    const res = await client.query("SELECT datname FROM pg_database WHERE datname = 'devsphere'");
    if (res.rowCount === 0) {
      console.log('Database devsphere not found, creating it...');
      await client.query('CREATE DATABASE devsphere');
      console.log('Database created successfully.');
    } else {
      console.log('Database devsphere already exists.');
    }
  } catch (err) {
    console.error('Error connecting to PostgreSQL:', err);
    process.exit(1);
  } finally {
    await client.end();
  }
}

createDatabase();
