const { Sequelize } = require('sequelize');

let sequelize;

if (process.env.NODE_ENV === 'test') {
  sequelize = new Sequelize('sqlite::memory:', {
    logging: false
  });
} else {
  const DATABASE_URL = process.env.DATABASE_URL || 'postgres://postgres:postgres_password@db:5432/app_db';
  sequelize = new Sequelize(DATABASE_URL, {
    dialect: 'postgres',
    logging: false,
  });
}

module.exports = sequelize;