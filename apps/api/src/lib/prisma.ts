import { env } from "../config/env";
import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: env.DATABASE_URL, max: 5 });
const prisma = new PrismaClient({
	adapter,
	transactionOptions: { maxWait: 15000, timeout: 20000 },
});

export { prisma };
