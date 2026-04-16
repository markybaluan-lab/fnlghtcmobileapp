import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function check() {
    try {
        const users = await prisma.user.findMany({
            select: { email: true, fullName: true, role: { select: { name: true } } }
        });
        console.log('Users in database:');
        console.log(JSON.stringify(users, null, 2));
    } catch (err) {
        console.error('Error checking users:', err);
    } finally {
        await prisma.$disconnect();
    }
}
check();
