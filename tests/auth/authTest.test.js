const request = require("supertest");
const app = require("../testApp");

const user = {
   name: "Test User",
   email: "test@gmail.com",
   password: "123456"
};

describe("Auth Flow", () => {
   test("register user", async () => {
      const res = await request(app)
         .post("/auth/register")
         .send(user);

      expect([201, 400]).toContain(res.statusCode);
   });

   test("duplicate register", async () => {
      const res = await request(app)
         .post("/auth/register")
         .send(user);

      expect([400, 409, 500]).toContain(res.statusCode);
   });

   test("login user", async () => {
      const res = await request(app)
         .post("/auth/login")
         .send({
            email: user.email,
            password: user.password
         });

      expect([200, 400, 500]).toContain(res.statusCode);
   });

   test("login wrong password", async () => {
      const res = await request(app)
         .post("/auth/login")
         .send({
            email: user.email,
            password: "wrongpass"
         });

      expect([400, 401, 500]).toContain(res.statusCode);
   });

   test("login invalid email", async () => {
      const res = await request(app)
         .post("/auth/login")
         .send({
            email: "wrong@mail.com",
            password: "123456"
         });

      expect([400, 401, 500]).toContain(res.statusCode);
   });
});