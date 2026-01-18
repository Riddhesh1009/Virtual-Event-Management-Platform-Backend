const request = require("supertest");
const app = require("../src/app");

let token;
let eventId;

beforeAll(async () => {
  await request(app).post("/register").send({
    name: "Organizer",
    email: "org@example.com",
    password: "password123",
    role: "organizer",
  });

  const loginRes = await request(app).post("/login").send({
    email: "org@example.com",
    password: "password123",
  });

  token = loginRes.body.token;
});

describe("Event API", () => {
  it("should create an event", async () => {
    const res = await request(app)
      .post("/events")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Tech Conference",
        description: "Virtual tech event",
        date: "2026-01-15",
        time: "10:00",
      });

    eventId = res.body.id;

    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe("Tech Conference");
  });

  it("should fetch all events", async () => {
    const res = await request(app)
      .get("/events")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it("should update an event", async () => {
    const res = await request(app)
      .put(`/events/${eventId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Updated Conference",
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.title).toBe("Updated Conference");
  });

  it("should delete an event", async () => {
    const res = await request(app)
      .delete(`/events/${eventId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
  });
});
it("should allow attendee to register for event", async () => {
  // 1️⃣ Register organizer
  await request(app).post("/register").send({
    name: "Organizer",
    email: "org@test.com",
    password: "password123",
    role: "organizer",
  });

  // 2️⃣ Login organizer
  const orgLogin = await request(app).post("/login").send({
    email: "org@test.com",
    password: "password123",
  });

  const orgToken = orgLogin.body.token;

  // 3️⃣ Create event
  const eventRes = await request(app)
    .post("/events")
    .set("Authorization", `Bearer ${orgToken}`)
    .send({
      title: "Test Event",
      description: "Test Description",
      date: "2026-02-01",
      time: "10:00",
    });

  const eventId = eventRes.body.id;

  // 4️⃣ Register attendee
  await request(app).post("/register").send({
    name: "Attendee",
    email: "att@test.com",
    password: "password123",
    role: "attendee",
  });

  // 5️⃣ Login attendee
  const attendeeLogin = await request(app).post("/login").send({
    email: "att@test.com",
    password: "password123",
  });

  const attendeeToken = attendeeLogin.body.token;

  // 6️⃣ Register for event
  const res = await request(app)
    .post(`/events/${eventId}/register`)
    .set("Authorization", `Bearer ${attendeeToken}`);

  expect(res.statusCode).toBe(200);
});
