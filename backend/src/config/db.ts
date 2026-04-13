import { PrismaClient } from '@prisma/client';
import "dotenv/config";

// Prevent multiple instances of Prisma Client in development
declare global {
    var prisma: PrismaClient | undefined;
}

console.log('📡 Initializing Prisma Client...');
if (!process.env.DATABASE_URL) {
    console.error('❌ DATABASE_URL is not defined in environment variables!');
} else {
    const obscuredUrl = process.env.DATABASE_URL.replace(/:.*@/, ':****@');
    console.log(`🔗 Database URL: ${obscuredUrl}`);
}

const prisma = global.prisma || new PrismaClient();

if (process.env.NODE_ENV === 'development') global.prisma = prisma;

export default prisma;
