const { Queue } = require(
   "bullmq"
);

const redisConnection = require(
   "../config/redis"
);

const taskQueue = new Queue(
   "taskQueue",
   {
      connection: redisConnection
   }
);

module.exports = taskQueue;