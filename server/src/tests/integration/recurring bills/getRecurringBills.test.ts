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

const password = "Getrecurringbills123$#";

const user1 = {
  id: "getrecurringbillsuserid1",
  name: "get recurring bill1",
  email: "getrecurringbill1@example.com",
  password: await hashPassword(password),
  isVerified: true,
};

const user2 = {
  id: "getrecurringbillsuserid2",
  name: "get recurring bill2",
  email: "getrecurringbill2@example.com",
  password: await hashPassword(password),
  isVerified: true,
};

const today = new Date().getDate();
// a day that is never within the 5-day "due soon" window
const farDay = today <= 15 ? today + 10 : today - 10;

const makeBill = (
  n: number,
  overrides: Partial<{
    userId: string;
    title: string;
    dueDay: number;
    amount: number;
    createdAt: Date;
  }> = {},
) => ({
  id: `getrecurringbillid${n}`,
  title: `Bill ${n}`,
  category: "bills" as const,
  dueDay: farDay,
  amount: 10,
  userId: user1.id,
  ...overrides,
});

let userOne: any;
let userTwo: any;

const agent = request.agent(app);
const agent1 = request.agent(app);

describe("GET /api/v1/recurring-bills", () => {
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
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  test("returns bills for logged in user", async () => {
    await prisma.recurringBill.createMany({
      data: [makeBill(1), makeBill(2)],
    });

    const res = await agent.get("/api/v1/recurring-bills");

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.bills).toHaveLength(2);
    expect(res.body.data.count).toBe(2);
    expect(res.body.data.totalPages).toBe(1);
  });

  test("returns empty state when user has no bills", async () => {
    const res = await agent.get("/api/v1/recurring-bills");

    expect(res.status).toBe(200);
    expect(res.body.data.bills).toEqual([]);
    expect(res.body.data.count).toBe(0);
    expect(res.body.data.totalPages).toBe(0);
    expect(res.body.data.totalBills).toBe(0);
    expect(res.body.data.paid).toBe(0);
    expect(res.body.data.upcoming).toBe(0);
    expect(res.body.data.dueSoon).toBe(0);
  });

  test("rejects logged out user", async () => {
    await prisma.recurringBill.create({ data: makeBill(1) });

    const res = await request(app).get("/api/v1/recurring-bills");

    expect(res.status).toBe(401);
  });

  test("only returns the logged in user's bills", async () => {
    await prisma.recurringBill.createMany({
      data: [
        makeBill(1),
        makeBill(2),
        makeBill(3, { userId: user2.id, title: "Other user bill" }),
      ],
    });

    const res = await agent.get("/api/v1/recurring-bills");
    const res1 = await agent1.get("/api/v1/recurring-bills");

    expect(res.status).toBe(200);
    expect(res.body.data.bills).toHaveLength(2);
    expect(res.body.data.bills.every((b: any) => b.userId === user1.id)).toBe(
      true,
    );

    expect(res1.status).toBe(200);
    expect(res1.body.data.bills).toHaveLength(1);
    expect(res1.body.data.bills[0].userId).toBe(user2.id);
  });

  test("orders bills newest first", async () => {
    await prisma.recurringBill.create({
      data: makeBill(1, { createdAt: new Date("2025-01-01") }),
    });
    await prisma.recurringBill.create({
      data: makeBill(2, { createdAt: new Date("2025-03-01") }),
    });
    await prisma.recurringBill.create({
      data: makeBill(3, { createdAt: new Date("2025-02-01") }),
    });

    const res = await agent.get("/api/v1/recurring-bills");

    expect(res.status).toBe(200);
    expect(res.body.data.bills.map((b: any) => b.id)).toEqual([
      "getrecurringbillid2",
      "getrecurringbillid3",
      "getrecurringbillid1",
    ]);
  });

  test("paginates results", async () => {
    await prisma.recurringBill.createMany({
      data: [makeBill(1), makeBill(2), makeBill(3)],
    });

    const page1 = await agent.get("/api/v1/recurring-bills?page=1&limit=2");
    const page2 = await agent.get("/api/v1/recurring-bills?page=2&limit=2");

    expect(page1.status).toBe(200);
    expect(page1.body.data.bills).toHaveLength(2);
    expect(page1.body.data.count).toBe(3);
    expect(page1.body.data.totalPages).toBe(2);

    expect(page2.status).toBe(200);
    expect(page2.body.data.bills).toHaveLength(1);
  });

  test("returns empty bills for a page past the end", async () => {
    await prisma.recurringBill.create({ data: makeBill(1) });

    const res = await agent.get("/api/v1/recurring-bills?page=5&limit=10");

    expect(res.status).toBe(200);
    expect(res.body.data.bills).toEqual([]);
    expect(res.body.data.count).toBe(1);
  });

  test("uses default page and limit when none are given", async () => {
    await prisma.recurringBill.createMany({
      data: Array.from({ length: 12 }, (_, i) => makeBill(i + 1)),
    });

    const res = await agent.get("/api/v1/recurring-bills");

    expect(res.status).toBe(200);
    expect(res.body.data.bills).toHaveLength(10);
    expect(res.body.data.count).toBe(12);
    expect(res.body.data.totalPages).toBe(2);
  });

  test("rejects invalid page", async () => {
    const zero = await agent.get("/api/v1/recurring-bills?page=0");
    const negative = await agent.get("/api/v1/recurring-bills?page=-1");
    const text = await agent.get("/api/v1/recurring-bills?page=abc");
    const decimal = await agent.get("/api/v1/recurring-bills?page=1.5");

    expect(zero.status).toBe(400);
    expect(negative.status).toBe(400);
    expect(text.status).toBe(400);
    expect(decimal.status).toBe(400);
  });

  test("rejects invalid limit", async () => {
    const zero = await agent.get("/api/v1/recurring-bills?limit=0");
    const tooBig = await agent.get("/api/v1/recurring-bills?limit=101");
    const text = await agent.get("/api/v1/recurring-bills?limit=abc");

    expect(zero.status).toBe(400);
    expect(tooBig.status).toBe(400);
    expect(text.status).toBe(400);
  });

  test("calculates total of all bills across pages", async () => {
    await prisma.recurringBill.createMany({
      data: [
        makeBill(1, { amount: 15 }),
        makeBill(2, { amount: 50 }),
        makeBill(3, { amount: 35 }),
      ],
    });

    const res = await agent.get("/api/v1/recurring-bills?page=1&limit=1");

    expect(res.status).toBe(200);
    expect(res.body.data.bills).toHaveLength(1);
    expect(res.body.data.totalBills).toBe(100);
  });

  test("counts unpaid bills as upcoming", async () => {
    await prisma.recurringBill.createMany({
      data: [makeBill(1, { amount: 20 }), makeBill(2, { amount: 30 })],
    });

    const res = await agent.get("/api/v1/recurring-bills");

    expect(res.status).toBe(200);
    expect(res.body.data.upcoming).toBe(50);
    expect(res.body.data.upcomingCount).toBe(2);
    expect(res.body.data.paid).toBe(0);
    expect(res.body.data.paidCount).toBe(0);
  });

  test("flags bills due within 5 days as due soon", async () => {
    await prisma.recurringBill.createMany({
      data: [
        makeBill(1, { amount: 20, dueDay: today }),
        makeBill(2, { amount: 30, dueDay: farDay }),
      ],
    });

    const res = await agent.get("/api/v1/recurring-bills");

    expect(res.status).toBe(200);
    expect(res.body.data.dueSoon).toBe(20);
    expect(res.body.data.dueSoonCount).toBe(1);
    expect(res.body.data.upcoming).toBe(50);
    expect(res.body.data.upcomingCount).toBe(2);
  });

  test("summary only includes the logged in user's bills", async () => {
    await prisma.recurringBill.createMany({
      data: [
        makeBill(1, { amount: 20 }),
        makeBill(2, { amount: 999, userId: user2.id, title: "Other" }),
      ],
    });

    const res = await agent.get("/api/v1/recurring-bills");

    expect(res.status).toBe(200);
    expect(res.body.data.totalBills).toBe(20);
    expect(res.body.data.upcoming).toBe(20);
  });
});
