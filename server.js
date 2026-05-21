require("dotenv").config();

const app = require("./app");
const sequelize = require("./config/db");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
   try {
      await sequelize.sync();

      console.log("Database synced successfully");

      app.listen(PORT, () => {
         console.log(`Server running on port ${PORT}`);
         console.log(`Swagger Docs: http://localhost:${PORT}/api-docs`);
      });

   } catch (error) {
      console.error("DB sync failed:", error);
   }
};

startServer();