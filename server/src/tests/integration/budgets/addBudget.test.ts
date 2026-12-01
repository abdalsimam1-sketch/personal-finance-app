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

const password = "Addbudgets123$#";

const user1 = {
  id: "addbudgetid1",
  name: "add budget1",
  email: "addbudget1@example.com",
  password: await hashPassword(password),
  isVerified: true,
};

const budget1 = {
  id: "addbudgetid1",
  color: "green",
  max: 10000,
  userId: user1.id,
  category: "general",
} as const;

const user2 = {
  id: "addbudgetid2",
  name: "delete pot2",
  email: "addbudget2@example.com",
  password: await hashPassword(password),
  isVerified: true,
};

const budget2 = {
  id: "addbudgetid2",
  color: "blue",
  max: 5000,
  userId: user2.id,
  category: "bills",
} as const;

let userOne: any;
let userTwo: any;

const agent = request.agent(app);
const agent1 = request.agent(app);

describe("POST /api/v1/budgets", () => {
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

  test("accepts a valid budget", async () => {
    const res = await agent.post("/api/v1/budgets/").send(budget1);

    const budget = await prisma.budget.findFirst({
      where: {
        userId: budget1.userId,
        category: budget1.category,
      },
    });
    expect(res.status).toBe(201);
    expect(Number(budget?.max)).toBe(10000);
  });

  test("rejects logged out user", async () => {
    const res = await request(app).post("/api/v1/budgets/").send(budget1);
    const budget = await prisma.budget.findFirst({
      where: {
        userId: budget1.userId,
        category: budget1.category,
      },
    });

    expect(res.status).toBe(401);
    expect(res?.body?.data?.budget).toBeUndefined();
    expect(budget).toBeNull();
  });

  test("rejects duplicate color", async () => {
    const res1 = await agent.post("/api/v1/budgets").send(budget1);
    const res2 = await agent
      .post("/api/v1/budgets")
      .send({ ...budget1, category: "personal_care" });

    const budgetOne = await prisma.budget.findFirst({
      where: {
        category: budget1.category,
        userId: user1.id,
      },
    });

    const budgetTwo = await prisma.budget.findFirst({
      where: {
        userId: user1.id,
        category: "personal_care",
      },
    });

    expect(res1.status).toBe(201);
    expect(res2.status).toBe(409);
    expect(budgetOne).not.toBeNull();
    expect(budgetTwo).toBeNull();
    expect(res2.body?.message).toContain("color");
  });

  test("rejects duplicate category", async () => {
    const res1 = await agent.post("/api/v1/budgets").send(budget1);
    const res2 = await agent
      .post("/api/v1/budgets")
      .send({ ...budget1, color: "blue" });

    const budgetOne = await prisma.budget.findFirst({
      where: {
        category: budget1.category,
        userId: user1.id,
      },
    });

    const budgetTwo = await prisma.budget.findFirst({
      where: {
        userId: user1.id,
        category: "personal_care",
      },
    });

    expect(res1.status).toBe(201);
    expect(res2.status).toBe(409);
    expect(budgetOne).not.toBeNull();
    expect(budgetTwo).toBeNull();
    expect(res2.body?.message).toContain("category");
  });

  test("rejects invalid body", async () => {
    const res = await agent
      .post("/api/v1/budgets/")
      .send({ ...budget1, max: -5000 });

    const budget = await prisma.budget.findFirst({
      where: {
        userId: budget1.userId,
        category: budget1.category,
      },
    });
    expect(res.status).toBe(400);
    expect(budget).toBeNull();
  });
});
