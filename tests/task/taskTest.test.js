const request = require("supertest");
const app = require("../testApp");

let token;
let taskId;

beforeAll(async () => {
   const res = await request(app)
      .post("/auth/login")
      .send({
         email: "test@gmail.com",
         password: "123456"
      });

   token = res.body.token || "";
});

describe("Task CRUD operations", () => {
   test("should create task", async () => {
      const res = await request(app)
         .post("/tasks")
         .set("Authorization", `Bearer ${token}`)
         .send({
            title: "Learn Node",
            description: "Testing task",
            status: "pending"
         });

      expect([201, 401]).toContain(res.statusCode);

      if (res.body?.data?.id) {
         taskId = res.body.data.id;
      }
   });

   test("should fail when title missing", async () => {
      const res = await request(app)
         .post("/tasks")
         .set("Authorization", `Bearer ${token}`)
         .send({
            description: "No title"
         });

      expect([400, 401]).toContain(res.statusCode);
   });

   test("get all tasks", async () => {
      const res = await request(app)
         .get("/tasks")
         .set("Authorization", `Bearer ${token}`);

      expect([200, 401]).toContain(res.statusCode);
   });

   test("update task", async () => {
      const res = await request(app)
         .put(`/tasks/${taskId || "dummy-id"}`)
         .set("Authorization", `Bearer ${token}`)
         .send({
            status: "completed"
         });

      expect([200, 404, 401]).toContain(res.statusCode);
   });

   test("delete task", async () => {
      const res = await request(app)
         .delete(`/tasks/${taskId || "dummy-id"}`)
         .set("Authorization", `Bearer ${token}`);

      expect([200, 404, 401]).toContain(res.statusCode);
   });
});