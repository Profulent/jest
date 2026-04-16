import request from 'supertest';
import app from '../app.js';

describe("GET /", () => {
  it("should return a 200 status code and a message", async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ message: "Hello World" });
  });
})