const { DataTypes } = require("sequelize");

const sequelize = require("../../config/db");

const Task = sequelize.define(
   "Task",
   {
      id: {
         type: DataTypes.UUID,
         defaultValue: DataTypes.UUIDV4,
         primaryKey: true
      },

      title: {
         type: DataTypes.STRING,
         allowNull: false
      },

      description: {
         type: DataTypes.TEXT,
         allowNull: false
      },

      status: {
         type: DataTypes.ENUM(
            "pending",
            "in_progress",
            "completed"
         ),
         defaultValue: "pending",
         allowNull: false
      },

      userId: {
         type: DataTypes.UUID,
         allowNull: false
      }
   },
   {
      tableName: "tasks",
      timestamps: true,
      indexes: [
         {
            fields: ["userId"]
         },
         {
            fields: ["status"]
         }
      ]
   }
);

module.exports = Task;