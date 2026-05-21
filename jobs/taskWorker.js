const { Worker } = require(
   "bullmq"
);

const redisConnection = require(
   "../config/redis"
);

const worker = new Worker(
   "taskQueue",

   async job => {
      console.log(
         `Notification sent for task: ${job.data.title}`
      );
   },

   {
      connection: redisConnection
   }
);

module.exports = worker;