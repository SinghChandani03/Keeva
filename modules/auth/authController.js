const {
   registerService,
   loginService
} = require("../auth/authService");

const registerController = async (
   req,
   res,
   next
) => {
   try {
      const result =
         await registerService(req.body);

      return res.status(201).json({
         success: true,
         message: "User registered successfully",
         data: result
      });
   } catch (error) {
      next(error);
   }
};

const loginController = async (
   req,
   res,
   next
) => {
   try {
      const result =
         await loginService(req.body);

      return res.status(200).json({
         success: true,
         message: "Login successful",
         data: result
      });
   } catch (error) {
      next(error);
   }
};

module.exports = {
   registerController,
   loginController
};