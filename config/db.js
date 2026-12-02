const db = require('../models');

async function connectDatabase() {
  try {
    await db.sequelize.authenticate();
    console.log('Database Connected successfully.');

    await db.sequelize.sync({ force: true });
    console.log('Database synchronized successfully.');

  } catch (error) {
    console.error('Database connection failed', error.message);
    process.exit(1); 
  }
}

module.exports = connectDatabase;