const {
   createTaskService,
   getTasksService,
   getSingleTaskService,
   updateTaskService,
   deleteTaskService
} = require("../task/taskService");

const createTask = async (req, res, next) => {
   try {
      const task = await createTaskService(
         req.body,
         req.userId
      );

      res.status(201).json({
         success: true,
         message: "Task created successfully",
         data: task
      });
   } catch (error) {
      next(error);
   }
};

const getTasks = async (req, res, next) => {
   try {
      const tasks = await getTasksService(
         req.userId,
         req.query
      );

      res.status(200).json({
         success: true,
         data: tasks
      });
   } catch (error) {
      next(error);
   }
};

const getSingleTask = async (req, res, next) => {
   try {
      const task = await getSingleTaskService(
         req.params.id,
         req.userId
      );

      res.status(200).json({
         success: true,
         data: task
      });
   } catch (error) {
      next(error);
   }
};

const updateTask = async (req, res, next) => {
   try {
      const task = await updateTaskService(
         req.params.id,
         req.userId,
         req.body
      );

      res.status(200).json({
         success: true,
         message: "Task updated successfully",
         data: task
      });
   } catch (error) {
      next(error);
   }
};

const deleteTask = async (req, res, next) => {
   try {
      await deleteTaskService(
         req.params.id,
         req.userId
      );

      res.status(200).json({
         success: true,
         message: "Task deleted successfully"
      });
   } catch (error) {
      next(error);
   }
};

const markTaskCompleted = async (req, res) => {
   try {
      const { id } = req.params;

      const task = await Task.findByPk(id);

      if (!task) {
         return res.status(404).json({
            success: false,
            message: "Task not found"
         });
      }

      await task.update({
         status: "completed"
      });

      return res.status(200).json({
         success: true,
         message: "Task marked as completed",
         data: task
      });

   } catch (error) {
      return res.status(500).json({
         success: false,
         message: "Server error"
      });
   }
};

module.exports = {
   createTask,
   getTasks,
   getSingleTask,
   updateTask,
   deleteTask,
   markTaskCompleted
};