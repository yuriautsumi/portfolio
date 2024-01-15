// import { PrismaClient } from '@prisma/client';
// import bcrypt, { hash } from "bcryptjs";
import bcrypt from "bcryptjs";
import invariant from "tiny-invariant";

import { prisma } from '../utils/prisma.server';

export interface User {
  id: string; // `email#${string}`;
  email: string;
}
export interface Password {
  password: string;
}

export async function getUserById(id: User["id"]): Promise<User | null> {
  // const prisma = new PrismaClient();
  const result = await prisma.user.findUnique({
    where: {
      pk: id,
    },
  });
  const record = result;

  // const db = await arc.tables();
  // const result = await db.user.query({
  //   KeyConditionExpression: "pk = :pk",
  //   ExpressionAttributeValues: { ":pk": id },
  // });

  // const [record] = result.Items;
  if (record) return { id: record.pk, email: record.email };
  return null;
}

export async function getUserByEmail(email: User["email"]) {
  return getUserById(`email#${email}`);
}

async function getUserPasswordByEmail(email: User["email"]) {
  // const prisma = new PrismaClient();
  const result = await prisma.password.findUnique({
    where: {
      pk: `email#${email}`,
    },
  });
  const record = result;

  // const db = await arc.tables();
  // const result = await db.password.query({
  //   KeyConditionExpression: "pk = :pk",
  //   ExpressionAttributeValues: { ":pk": `email#${email}` },
  // });

  // const [record] = result.Items;

  if (record) return { hash: record.password };
  return null;
}

export async function createUser(
  email: User["email"],
  password: Password["password"],
) {
  const hashedPassword = await bcrypt.hash(password, 10);
  // const prisma = new PrismaClient();
  await prisma.password.create({
    data: {
      pk: `email#${email}`,
      password: hashedPassword,
    },
  });
  await prisma.user.create({
    data: {
      pk: `email#${email}`,
      email: email
    },
  });
  
  // const db = await arc.tables();
  // await db.password.put({
  //   pk: `email#${email}`,
  //   password: hashedPassword,
  // });

  // await db.user.put({
  //   pk: `email#${email}`,
  //   email,
  // });

  const user = await getUserByEmail(email);
  invariant(user, `User not found after being created. This should not happen`);

  return user;
}

export async function deleteUser(email: User["email"]) {
  // const prisma = new PrismaClient();
  await prisma.password.delete({
    where: {
      pk: `email#${email}`,
    },
  });
  await prisma.user.delete({
    where: {
      pk: `email#${email}`,
    },
  });

  // const db = await arc.tables();
  // await db.password.delete({ pk: `email#${email}` });
  // await db.user.delete({ pk: `email#${email}` });
}

export async function verifyLogin(
  email: User["email"],
  password: Password["password"],
) {
  const userPassword = await getUserPasswordByEmail(email);

  if (!userPassword) {
    return undefined;
  }

  const isValid = await bcrypt.compare(password, userPassword.hash);
  if (!isValid) {
    return undefined;
  }

  return getUserByEmail(email);
}
