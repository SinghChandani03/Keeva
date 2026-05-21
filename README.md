# How to Run This Project

## 1. Install dependencies
npm install

---

## 2. Setup environment variables
Create a `.env` file and add:

PORT=5000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=taskdb
DB_USER=postgres
DB_PASSWORD=123456

JWT_SECRET=chandani
JWT_EXPIRES_IN=7d

NODE_ENV=development

REDIS_HOST=127.0.0.1
REDIS_PORT=6379
---

## 3. Create database
Create PostgreSQL database:

CREATE DATABASE taskdb;

---

## 4. Run migrations
npx sequelize-cli db:migrate

---

## 5. Start server
node server.js

Server will run on:
http://localhost:5000

Swagger docs:
http://localhost:5000/api-docs

---

## 6. Run tests
npm test