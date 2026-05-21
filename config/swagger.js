const swaggerJsDoc = require("swagger-jsdoc");
const path = require("path");

const swaggerOptions = {
   definition: {
      openapi: "3.0.0",
      info: {
         title: "Task Management API",
         version: "1.0.0",
         description: "Production ready task management backend API"
      },
      servers: [
         {
            url: "http://localhost:5000"
         }
      ],
      components: {
         securitySchemes: {
            bearerAuth: {
               type: "http",
               scheme: "bearer",
               bearerFormat: "JWT"
            }
         }
      },
      security: [
         {
            bearerAuth: []
         }
      ]
   },

   apis: [
      path.join(__dirname, "../docs/*.js"),
      path.join(__dirname, "../modules/**/*.js")
   ]
};

module.exports = swaggerJsDoc(swaggerOptions);