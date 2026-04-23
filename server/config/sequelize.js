const { Sequelize } = require("sequelize");
require("dotenv").config();

const dbUrl =
  process.env.DATABASE_URL || 'postgres://toptal_user:toptalAi@127.0.0.1:5432/toptal_ai';

const sequelize = new Sequelize(dbUrl, {
  dialect: "postgres",
  logging: false,
});

module.exports = sequelize;
