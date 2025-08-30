/** @type { import("drizzle-kit").Config } */
export default {
    schema: "./configs/schema.js",
    dialect: 'postgresql',
    dbCredentials: {
      url: 'postgresql://car-marketplace_owner:9RjDcHOLy2zY@ep-round-thunder-a5qvfd0o.us-east-2.aws.neon.tech/car-marketplace?sslmode=require',
    }
  };