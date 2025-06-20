import { config as conf } from "dotenv";
conf();

const _config = {
  PORT: process.env.PORT || 3000,
  MONGO_URL_STRING: process.env.MONGO_URL_STRING,
  env: process.env.NODE_ENV,
  jwt_secret : process.env.JWT_SECRET
};

export const config = Object.freeze(_config);
