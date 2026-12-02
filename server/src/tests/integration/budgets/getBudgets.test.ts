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

const password = "Getbudgets123$#";

const user1 = {
  id: "getbudgetid1",
  name: "get budget1",
  email: "getbudget1@example.com",
  password: await hashPassword(password),
  isVerified: true,
};

const budget1 = {
  id: "getbudgetid1",
  color: "green",
  max: 10000,
  userId: user1.id,
  category: "general",
} as const;

const user2 = {
  id: "getbudgetid2",
  name: "get budget2",
  email: "getbudget2@example.com",
  password: await hashPassword(password),
  isVerified: true,
};

const budget2 = {
  id: "getbudgetid2",
  color: "blue",
  max: 5000,
  userId: user2.id,
  category: "bills",
} as const;

const transactions1 = [
  {
    id: "getbudgettxn1",
    userId: user1.id,
    name: "Oldest withdrawal",
    amount: 100,
    date: new Date("2026-11-01"),
    category: "general",
    type: "withdrawal",
  },
  {
    id: "getbudgettxn2",
    userId: user1.id,
    name: "Second withdrawal",
    amount: 200,
    date: new Date("2026-11-05"),
    category: "general",
    type: "withdrawal",
  },
  {
    id: "getbudgettxn3",
    userId: user1.id,
    name: "Third withdrawal",
    amount: 300,
    date: new Date("2026-11-10"),
    category: "general",
    type: "withdrawal",
  },
  {
    id: "getbudgettxn4",
    userId: user1.id,
    name: "Newest withdrawal",
    amount: 50,
    date: new Date("2026-11-20"),
    category: "general",
    type: "withdrawal",
  },
  {
    id: "getbudgettxn5",
    userId: user1.id,
    name: "Salary addition (should not count)",
    amount: 5000,
    date: new Date("2026-11-25"),
    category: "general",
    type: "addition",
  },
] as const;

const transactions2 = [
  {
    id: "getbudgettxn6",
    userId: user2.id,
    name: "Electric bill",
    amount: 150,
    date: new Date("2026-11-15"),
    category: "bills",
    type: "withdrawal",
  },
] as const;
let userOne: any;
let userTwo: any;

const agent = request.agent(app);
const agent1 = request.agent(app);

describe("GET /api/v1/budgets", () => {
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
    await prisma.transaction.deleteMany();
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  test("returns an empty array for user without budgets", async () => {
    const res = await agent.get("/api/v1/budgets");

    const budgets = await prisma.budget.findFirst({
      where: {
        userId: user1.id,
      },
    });

    expect(res.status).toBe(200);
    expect(res?.body?.data?.budgets).toHaveLength(0);
    expect(res?.body?.data?.budgets).toEqual([]);
    expect(budgets).toBeNull();
  });

  test("rejects logged out user", async () => {
    const res = await request(app).get("/api/v1/budgets");

    expect(res.status).toBe(401);
    expect(res?.body?.data?.budgets).toBeUndefined();
  });

  test("returns valid budgets", async () => {
    await prisma.budget.create({
      data: budget1,
    });

    await prisma.transaction.createMany({
      data: [...transactions1],
    });

    const res = await agent.get("/api/v1/budgets");

    expect(res.status).toBe(200);
    expect(res?.body?.data?.budgets[0].transactions).toHaveLength(3);
    expect(res?.body?.data?.budgets[0].spent).toBe(650);
    expect(res?.body?.data?.budgets[0].remaining).toBe(9350);
  });

  test("enforces row level security", async () => {
    await prisma.budget.create({
      data: budget1,
    });

    await prisma.transaction.createMany({
      data: [...transactions1],
    });

    const res = await agent1.get("/api/v1/budgets");

    expect(res?.body?.data?.budgets).toEqual([]);
    expect(res.status).toBe(200);
  });
});
