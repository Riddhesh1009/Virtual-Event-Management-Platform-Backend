const request = require("supertest");
const app = require("../src/app");

describe("Auth API", () => {

  it("should register a new user", async () => {
    const res = await request(app)
      .post("/register")
      .send({
        name: "Test User",
        email: "test@example.com",
        password: "password123",
        role: "attendee"
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.message).toBe("User registered successfully");
  });

  it("should not register duplicate user", async () => {
    await request(app).post("/register").send({
      name: "Test User",
      email: "duplicate@example.com",
      password: "password123",
      role: "attendee"
    });

    const res = await request(app).post("/register").send({
      name: "Test User",
      email: "duplicate@example.com",
      password: "password123",
      role: "attendee"
    });

    expect(res.statusCode).toBe(400);
  });

  it("should login and return JWT token", async () => {
    await request(app).post("/register").send({
      name: "Login User",
      email: "login@example.com",
      password: "password123",
      role: "organizer"
    });

    const res = await request(app).post("/login").send({
      email: "login@example.com",
      password: "password123"
    });

    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeDefined();
  });

});
