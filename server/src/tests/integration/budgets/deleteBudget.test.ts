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

const password = "Deletebudgets123$#";

const user1 = {
  id: "deletebudgetid1",
  name: "delete budget1",
  email: "deletebudget1@example.com",
  password: await hashPassword(password),
  isVerified: true,
};

const budget1 = {
  id: "deletebudgetid1",
  color: "green",
  max: 10000,
  userId: user1.id,
  category: "general",
} as const;

const user2 = {
  id: "deletebudgetid2",
  name: "delete budget2",
  email: "addbudget2@example.com",
  password: await hashPassword(password),
  isVerified: true,
};

const budget2 = {
  id: "deletebudgetid2",
  color: "blue",
  max: 5000,
  userId: user2.id,
  category: "bills",
} as const;

let userOne: any;
let userTwo: any;

const agent = request.agent(app);
const agent1 = request.agent(app);

describe("DELETE /api/v1/budgets/:id", () => {
  beforeAll(async () => {
    await prisma.budget.deleteMany();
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
    await prisma.budget.deleteMany();
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  test("deletes a valid budget", async () => {
    await prisma.budget.create({
      data: budget1,
    });

    const res = await agent.delete(`/api/v1/budgets/${budget1.id}`);
    const budget = await prisma.budget.findFirst({
      where: {
        id: budget1.id,
      },
    });

    expect(res.status).toBe(200);
    expect(budget).toBeNull();
  });

  test("rejects a logged out user", async () => {
    await prisma.budget.create({
      data: budget1,
    });

    const res = await request(app).delete(`/api/v1/budgets/${budget1.id}`);

    expect(res.status).toBe(401);
  });

  test("rejects fake id", async () => {
    await prisma.budget.create({
      data: budget1,
    });

    const res = await agent.delete(`/api/v1/budgets/fakeid`);

    expect(res.status).toBe(404);
  });

  test("enforces row level security", async () => {
    await prisma.budget.create({
      data: budget1,
    });

    const res = await agent1.delete(`/api/v1/budgets/${budget1.id}`);
    const budget = await prisma.budget.findFirst({
      where: {
        id: budget1.id,
      },
    });

    expect(res.status).toBe(404);
    expect(budget).toBeDefined();
  });
});
