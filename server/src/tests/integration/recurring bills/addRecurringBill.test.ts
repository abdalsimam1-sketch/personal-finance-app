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

const password = "Addrecurringbills123$#";

const user1 = {
  id: "addrecurringbillsuserid1",
  name: "add recurring bill1",
  email: "addrecurringbill1@example.com",
  password: await hashPassword(password),
  isVerified: true,
};

const recurringBill1 = {
  id: "addrecurringbillid1",
  title: "Netflix",
  category: "entertainment",
  dueDay: 5,
  amount: 15,
  userId: user1.id,
} as const;

const user2 = {
  id: "addrecurringbillsuserid2",
  name: "add recurring bill2",
  email: "addrecurringbill2@example.com",
  password: await hashPassword(password),
  isVerified: true,
};

const recurringBill2 = {
  id: "addrecurringbillid2",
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

describe("POST /api/v1/recurring-bills", () => {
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

  test("accepts valid recurring bill", async () => {
    const res = await agent
      .post("/api/v1/recurring-bills")
      .send(recurringBill1);

    const bill = await prisma.recurringBill.findFirst({
      where: {
        userId: recurringBill1.userId,
        title: recurringBill1.title,
      },
    });

    expect(res.status).toBe(201);
    expect(bill).not.toBeNull();
    expect(bill?.title).toBe(recurringBill1.title);
  });

  test("rejects creating a  duplicate  ", async () => {
    const res = await agent
      .post("/api/v1/recurring-bills")
      .send(recurringBill1);

    const res1 = await agent
      .post("/api/v1/recurring-bills")
      .send(recurringBill1);

    const bill = await prisma.recurringBill.findFirst({
      where: {
        userId: recurringBill1.userId,
        title: recurringBill1.title,
      },
    });

    expect(res.status).toBe(201);
    expect(res1.status).toBe(409);
    expect(bill).not.toBeNull();
  });

  test("rejects logged out user ", async () => {
    const res = await request(app)
      .post("/api/v1/recurring-bills")
      .send(recurringBill1);

    const bill = await prisma.recurringBill.findFirst({
      where: {
        userId: recurringBill1.userId,
        title: recurringBill1.title,
      },
    });

    expect(res.status).toBe(401);
    expect(bill).toBeNull();
  });

  test("ignores bad user id", async () => {
    const res = await agent
      .post("/api/v1/recurring-bills")
      .send({ ...recurringBill1, userId: "fakeid" });

    const bill = await prisma.recurringBill.findFirst({
      where: {
        userId: recurringBill1.userId,
        title: recurringBill1.title,
      },
    });

    expect(res.status).toBe(201);
    expect(bill).not.toBeNull();
  });

  test("rejects invalid category", async () => {
    const res = await agent
      .post("/api/v1/recurring-bills")
      .send({ ...recurringBill1, category: "fakecategory" });

    const bill = await prisma.recurringBill.findFirst({
      where: {
        userId: recurringBill1.userId,
        title: recurringBill1.title,
      },
    });

    expect(res.status).toBe(400);
    expect(bill).toBeNull();
  });

  test("accepts other users with the same title", async () => {
    const res = await agent
      .post("/api/v1/recurring-bills")
      .send({ ...recurringBill1 });

    const res1 = await agent1
      .post("/api/v1/recurring-bills")
      .send({ ...recurringBill1, userId: user2.id });

    const bill1 = await prisma.recurringBill.findFirst({
      where: {
        userId: recurringBill1.userId,
        title: recurringBill1.title,
      },
    });
    const bill2 = await prisma.recurringBill.findFirst({
      where: {
        userId: recurringBill2.userId,
        title: recurringBill1.title,
      },
    });

    expect(res.status).toBe(201);
    expect(res1.status).toBe(201);
    expect(bill1).not.toBeNull();
    expect(bill2).not.toBeNull();
  });
});
