jest.mock("../services/notification.service", () => ({
  sendNotification: jest.fn(),
}));

const request = require("supertest");
const app = require("../app");
const notificationService = require("../services/notification.service");

describe("Notification API security", () => {
  test("Test email endpoint is not exposed", async () => {
    await request(app)
      .post("/notification-service/api/v1/test")
      .send({
        email: "test@example.test",
        message: "Test message",
      })
      .expect(404);

    expect(notificationService.sendNotification).not.toHaveBeenCalled();
  });

  test("Health endpoint remains operational", async () => {
    await request(app).get("/notification-service/health").expect(200);
  });
});
