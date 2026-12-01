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

describe("PATCH /api/v1/budgets", () => {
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

  test("accepts valid edits", async () => {
    await prisma.budget.create({ data: budget1 });

    const res = await agent
      .patch(`/api/v1/budgets/${budget1.id}`)
      .send({ ...budget1, max: 20000 });

    expect(res.status).toBe(200);
    expect(Number(res?.body?.data?.budget?.max)).toBe(20000);
  });

  test("accepts valid edits", async () => {
    await prisma.budget.create({ data: budget1 });

    const res = await request(app)
      .patch(`/api/v1/budgets/${budget1.id}`)
      .send({ ...budget1, max: 20000 });

    expect(res.status).toBe(401);
  });

  test("rejects negative amount", async () => {
    await prisma.budget.create({ data: budget1 });

    const res = await agent
      .patch(`/api/v1/budgets/${budget1.id}`)
      .send({ ...budget1, max: -20000 });

    expect(res.status).toBe(400);
    expect(res?.body?.success).toBe(false);
  });

  test("rejects dupliacte color", async () => {
    await prisma.budget.create({ data: budget1 });
    await prisma.budget.create({ data: { ...budget2, userId: user1.id } });

    const res = await agent
      .patch(`/api/v1/budgets/${budget1.id}`)
      .send({ ...budget1, color: budget2.color });

    expect(res.status).toBe(409);
    expect(res?.body?.success).toBe(false);
    expect(res.body.message).toContain("color");
  });

  test("rejects dupliacte category", async () => {
    await prisma.budget.create({ data: budget1 });
    await prisma.budget.create({ data: { ...budget2, userId: user1.id } });

    const res = await agent
      .patch(`/api/v1/budgets/${budget1.id}`)
      .send({ ...budget1, category: budget2.category });

    expect(res.status).toBe(409);
    expect(res?.body?.success).toBe(false);
    expect(res.body.message).toContain("category");
  });

  test("enforces row level security", async () => {
    await prisma.budget.create({ data: budget1 });
    const res = await agent1.patch(`/api/v1/budgets/${budget1.id}`).send({
      ...budget1,
      max: 3000,
    });

    const budget = await prisma.budget.findUnique({
      where: {
        id: budget1.id,
      },
    });
    expect(res.status).toBe(404);
    expect(Number(budget?.max)).toBe(Number(budget1.max));
  });
});
