require("dotenv").config();

module.exports = {
  development: {
    url:
      process.env.DATABASE_URL ||
      "postgres://toptal_user:toptalAi@127.0.0.1:5432/toptal_ai",
    dialect: "postgres",
  },
  test: {
    url:
      process.env.DATABASE_URL ||
      "postgres://toptal_user:toptalAi@127.0.0.1:5432/toptal_ai",
    dialect: "postgres",
  },
  production: {
    url: process.env.DATABASE_URL,
    dialect: "postgres",
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false,
      },
    },
  },
};
