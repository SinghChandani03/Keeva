const Redis = require("ioredis");

const redisConnection =
   new Redis({
      host: process.env.REDIS_HOST,
      port: process.env.REDIS_PORT
   });

module.exports =
   redisConnection;