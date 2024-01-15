/**
 * Source: Prisma example for Typescript / Remix
 * https://github.com/prisma/prisma-examples/tree/latest/typescript/remix
 */
import { PrismaClient } from "@prisma/client";
// import { PrismaClient } from "../../node_modules/@prisma/client";
// import { PrismaClient } from "node_modules/.prisma/client";

let prisma: PrismaClient;

// declare global {
//   let prisma: PrismaClient;
// }
// export interface global {
//     prisma: PrismaClient;
//     [key: string]: PrismaClient;
// }
// declare module globalThis {
//     var prisma: PrismaClient;
// } 
declare global {
    var prisma: PrismaClient;
} 

// this is needed because in development we don't want to restart
// the server with every change, but we want to make sure we don't
// create a new connection to the DB with every change either.
// in production we'll have a single connection to the DB.
if (process.env.NODE_ENV === "production") {
  prisma = new PrismaClient();
} else {
  if (!global.prisma) {
    global.prisma = new PrismaClient();
  }
  prisma = global.prisma;
  prisma.$connect();
}

export { prisma };