const router = require("express").Router();

const {
   registerController,
   loginController
} = require("../auth/authController");

const validateMiddleware = require("../../middleware/validationMiddleware");

const {
   registerSchema,
   loginSchema
} = require("../auth/authValidation");

router.post(
   "/register",
   validateMiddleware(registerSchema),
   registerController
);

router.post(
   "/login",
   validateMiddleware(loginSchema),
   loginController
);

module.exports = router;