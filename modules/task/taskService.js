const taskRepository = require("../task/taskRepository");
//const taskQueue = require("../../jobs/taskQueqe");

const createTaskService = async (body, userId) => {
   const task = await taskRepository.createTask({
      ...body,
      userId
   });

   // background job
   // await taskQueue.add("sendNotification", {
   //    taskId: task.id,
   //    title: task.title,
   //    userId
   // });

   // synchronous notification (temporary for testing)
   console.log("Notification sent immediately:", {
      taskId: task.id,
      title: task.title,
      userId
   });

   return task;
};

// GET TASKS (pagination + filter)
const getTasksService = async (userId, query) => {
   const page = Number(query.page) || 1;
   const limit = Number(query.limit) || 10;
   const offset = (page - 1) * limit;

   const where = {};

   if (query.status) {
      where.status = query.status;
   }

   const result = await taskRepository.findTasks({
      userId,
      where,
      limit,
      offset
   });

   return {
      tasks: result.tasks,
      pagination: {
         total: result.total,
         currentPage: page,
         totalPages: Math.ceil(result.total / limit),
         limit
      }
   };
};

const getSingleTaskService = async (taskId, userId) => {
   const task = await taskRepository.findTaskById({
      taskId,
      userId
   });

   if (!task) {
      throw new Error("Task not found");
   }

   return task;
};

const updateTaskService = async (taskId, userId, body) => {
   const updated = await taskRepository.updateTask({
      taskId,
      userId,
      data: body
   });

   if (!updated) {
      throw new Error("Task not found");
   }

   return updated;
};

const deleteTaskService = async (taskId, userId) => {
   const deleted = await taskRepository.deleteTask({
      taskId,
      userId
   });

   if (!deleted) {
      throw new Error("Task not found");
   }

   return true;
};

const markTaskCompletedService = async (taskId, userId) => {
   const task = await taskRepository.findTaskById({
      taskId,
      userId
   });

   if (!task) {
      throw new Error("Task not found");
   }

   const updated = await taskRepository.updateTask({
      taskId,
      userId,
      data: {
         status: "completed"
      }
   });

   return updated;
};

module.exports = {
   createTaskService,
   getTasksService,
   getSingleTaskService,
   updateTaskService,
   deleteTaskService,
   markTaskCompletedService
};