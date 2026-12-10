import { app } from "../../../app.js";
import { prisma } from "../../../lib/prisma.js";
import request from "supertest";
import { hashPassword } from "../../../utils/hashPassword.js";
import {
  afterAll,
  beforeAll,
  test,
  describe,
  expect,
  beforeEach,
} from "vitest";

const password = "Deletebill123$#";

const user1 = {
  id: "deletebilluserid1",
  name: "delete bill1",
  email: "deletebill1@example.com",
  password: await hashPassword(password),
  isVerified: true,
};

const recurringBill1 = {
  id: "deletebillid1",
  title: "Netflix",
  category: "entertainment",
  dueDay: 5,
  amount: 15,
  userId: user1.id,
} as const;

const user2 = {
  id: "deletebilluserid2",
  name: "delete bill2",
  email: "deletebill2@example.com",
  password: await hashPassword(password),
  isVerified: true,
};

const recurringBill2 = {
  id: "deletebillid2",
  title: "Electricity",
  category: "bills",
  dueDay: 20,
  amount: 50,
  userId: user2.id,
} as const;

let userOne: any;
let userTwo: any;

const agent = request.agent(app);
const agent1 = request.agent(app);

describe("DELETE /api/v1/recurring-bills/:id", () => {
  beforeAll(async () => {
    await prisma.recurringBill.deleteMany();
    await prisma.user.deleteMany();

    userOne = await prisma.user.create({ data: user1 });
    userTwo = await prisma.user.create({ data: user2 });

    const loginRes1 = await agent.post("/api/v1/auth/login").send({
      email: userOne.email,
      password,
    });

    const loginRes2 = await agent1.post("/api/v1/auth/login").send({
      email: userTwo.email,
      password,
    });

    expect(loginRes1.status).toBe(200);
    expect(loginRes2.status).toBe(200);
  });

  beforeEach(async () => {
    await prisma.recurringBill.deleteMany();

    await prisma.recurringBill.createMany({
      data: [recurringBill1, recurringBill2],
    });
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  test("deletes valid recurring bill", async () => {
    const res = await agent.delete(
      `/api/v1/recurring-bills/${recurringBill1.id}`,
    );

    const billCount = await prisma.recurringBill.count({
      where: {
        userId: user1.id,
        id: recurringBill1.id,
      },
    });

    expect(res.status).toBe(200);
    expect(billCount).toBe(0);
  });

  test("rejects row level security", async () => {
    const res = await agent.delete(
      `/api/v1/recurring-bills/${recurringBill2.id}`,
    );

    const billCount = await prisma.recurringBill.count({
      where: {
        id: recurringBill2.id,
        userId: user2.id,
      },
    });

    expect(res.status).toBe(404);
    expect(billCount).toBe(1);
  });

  test("rejects logged out user", async () => {
    const res = await request(app).delete(
      `/api/v1/recurring-bills/${recurringBill1.id}`,
    );

    const billCount = await prisma.recurringBill.count({
      where: {
        id: recurringBill1.id,
        userId: user1.id,
      },
    });

    expect(res.status).toBe(401);
    expect(billCount).toBe(1);
  });

  test("rejects fake id", async () => {
    const res = await agent.delete(`/api/v1/recurring-bills/fakeid`);

    const billCount = await prisma.recurringBill.count({
      where: {
        id: recurringBill1.id,
        userId: user1.id,
      },
    });

    expect(res.status).toBe(404);
    expect(billCount).toBe(1);
  });
});
