
import { PrismaClient } from '@prisma/client'
const dbUrl = 'file:./prisma/dev.db'

const globalForPrisma = global as unknown as { prisma: PrismaClient }

export const prisma =
    globalForPrisma.prisma ||
    new PrismaClient({
        datasources: {
            db: {
                url: dbUrl,
            },
        },

    })