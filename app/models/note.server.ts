import { createId } from "@paralleldrive/cuid2";
// import { PrismaClient } from '@prisma/client';

import { prisma } from '../utils/prisma.server';

// import type { User } from "./user.server";

export interface Note {
  id: string; // ReturnType<typeof createId>;
  userId: string; // User["id"];
  title: string;
  body: string;
}

interface NoteItem {
  pk: string; // User["id"];
  sk: string; // `note#${Note["id"]}`;
}

const skToId = (sk: NoteItem["sk"]): Note["id"] => sk.replace(/^note#/, "");
const idToSk = (id: Note["id"]): NoteItem["sk"] => `note#${id}`;

export async function getNote({
  id,
  userId,
}: Pick<Note, "id" | "userId">): Promise<Note | null> {
  // const prisma = new PrismaClient();
  const result = await prisma.note.findUnique({
    where: {
      pk: userId,
      sk: idToSk(id),
    },
  });

  // const db = await arc.tables();

  // const result = await db.note.get({ pk: userId, sk: idToSk(id) });

  if (result) {
    return {
      userId: result.pk,
      id: result.sk,
      title: result.title,
      body: result.body,
    };
  }
  return null;
}

export async function getNoteListItems({
  userId,
}: Pick<Note, "userId">): Promise<Pick<Note, "id" | "title">[]> {
  // const prisma = new PrismaClient();
  const result = await prisma.note.findMany({
    where: {
      pk: userId,
    },
  });

  // const db = await arc.tables();

  // const result = await db.note.query({
  //   KeyConditionExpression: "pk = :pk",
  //   ExpressionAttributeValues: { ":pk": userId },
  // });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  if (result) {
    return result.map((n) => ({
      title: n.title,
      id: skToId(n.sk),
    }));
  }
  return [];
  // return result.Items.map((n: any) => ({
  //   title: n.title,
  //   id: skToId(n.sk),
  // }));
}

export async function createNote({
  body,
  title,
  userId,
}: Pick<Note, "body" | "title" | "userId">): Promise<Note> {
  // const prisma = new PrismaClient();
  const result = await prisma.note.create({
    data: {
      pk: userId,
      sk: idToSk(createId()),
      title: title,
      body: body,
    },
  });

  // const db = await arc.tables();

  // const result = await db.note.put({
  //   pk: userId,
  //   sk: idToSk(createId()),
  //   title: title,
  //   body: body,
  // });
  return {
    id: skToId(result.sk),
    userId: result.pk,
    title: result.title,
    body: result.body,
  };
}

export async function deleteNote({ id, userId }: Pick<Note, "id" | "userId">) {
  // const prisma = new PrismaClient();
  await prisma.note.delete({
    where: {
      pk: userId,
      sk: idToSk(id),
    },
  });

  // const db = await arc.tables();
  // return db.note.delete({ pk: userId, sk: idToSk(id) });
}
