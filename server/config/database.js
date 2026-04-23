const { Sequelize } = require("sequelize");
const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });

// Guard: fail fast if DATABASE_URL is missing
const url = process.env.DATABASE_URL && process.env.DATABASE_URL.trim();
if (!url) {
  throw new Error(
    "❌ DATABASE_URL is missing/empty. Put it in server/.env or use discrete DB_* vars."
  );
}



// Create Sequelize using the URI form
const sequelize = new Sequelize(url, {
  dialect: "postgres",
  logging: false,
  define: { timestamps: true, underscored: true },
  pool: { max: 5, min: 0, acquire: 30000, idle: 10000 },
});

module.exports = sequelize;
