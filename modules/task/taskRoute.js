const router = require("express").Router();

const authMiddleware = require("../../middleware/authMiddleware");
const validateMiddleware = require("../../middleware/validationMiddleware");
const {
   createTaskSchema,
   updateTaskSchema
} = require("../task/taskValidation");
const {
   createTask,
   getTasks,
   getSingleTask,
   updateTask,
   deleteTask,
   markTaskCompleted
} = require("../task/taskController");

router.use(authMiddleware);

router.post(
   "/",
   validateMiddleware(
      createTaskSchema
   ),
   createTask
);

router.get(
   "/",
   getTasks
);

router.get(
   "/:id",
   getSingleTask
);

router.put(
   "/:id",
   validateMiddleware(
      updateTaskSchema
   ),
   updateTask
);

router.delete(
   "/:id",
   deleteTask
);

router.patch("/:id/complete", markTaskCompleted);

module.exports = router;