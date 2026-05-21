const Task = require("../task/taskModel");

const createTask = async ({ title, description, status, userId }) => {
   const task = await Task.create({
      title,
      description,
      status,
      userId
   });

   return task.get({ plain: true });
};

// FIND TASKS (pagination + filter)
const findTasks = async ({ userId, where, limit, offset }) => {
   const result = await Task.findAndCountAll({
      where: {
         userId,
         ...where
      },
      limit,
      offset,
      order: [["createdAt", "DESC"]]
   });

   return {
      tasks: result.rows.map(t => t.get({ plain: true })),
      total: result.count
   };
};

const findTaskById = async ({ taskId, userId }) => {
   const task = await Task.findOne({
      where: {
         id: taskId,
         userId
      }
   });

   return task ? task.get({ plain: true }) : null;
};

const updateTask = async ({ taskId, userId, data }) => {
   const task = await Task.findOne({
      where: { id: taskId, userId }
   });

   if (!task) return null;

   await task.update(data);

   return task.get({ plain: true });
};

const deleteTask = async ({ taskId, userId }) => {
   const deleted = await Task.destroy({
      where: { id: taskId, userId }
   });

   return deleted > 0;
};

const markCompleted = async ({ taskId, userId }) => {
   const task = await Task.findOne({
      where: {
         id: taskId,
         userId
      }
   });

   if (!task) return null;

   await task.update({ status: "completed" });

   return task.get({ plain: true });
};

module.exports = {
   createTask,
   findTasks,
   findTaskById,
   updateTask,
   deleteTask,
   markCompleted
};