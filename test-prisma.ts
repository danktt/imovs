import "dotenv/config";
import { PrismaClient } from "@prisma/client"
const p = new PrismaClient({ accelerateUrl: process.env.DATABASE_URL })
console.log(Object.keys(p))
