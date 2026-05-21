const { z } = require("zod");

const createTaskSchema = z.object({
   title: z
      .string({
         required_error: "Title is required"
      })
      .trim()
      .min(1, "Title is required")
      .max(100, "Title cannot exceed 100 characters"),

   description: z
      .string({
         required_error: "Description is required"
      })
      .trim()
      .min(1, "Description is required"),

   status: z
      .enum(["pending", "in-progress", "completed"], {
         required_error: "Status is required",
         invalid_type_error: "Status must be pending, in-progress, or completed"
      })
});

const updateTaskSchema = z
   .object({
      title: z
         .string()
         .trim()
         .min(1, "Title cannot be empty")
         .max(100, "Title cannot exceed 100 characters")
         .optional(),

      description: z
         .string()
         .trim()
         .min(1, "Description cannot be empty")
         .optional(),

      status: z
         .enum(["pending", "in-progress", "completed"], {
            invalid_type_error: "Status must be pending, in-progress, or completed"
         })
         .optional()
   })
   .refine(
      (data) => Object.keys(data).length > 0,
      {
         message: "At least one field is required"
      }
   );

module.exports = {
   createTaskSchema,
   updateTaskSchema
};