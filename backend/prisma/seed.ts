import { PrismaClient, Role } from '@prisma/client';
import * as argon2 from 'argon2';

const prisma = new PrismaClient();

async function main() {
  const adminPass = await argon2.hash('Admin!234');
  const userPass = await argon2.hash('User!234');

  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      passwordHash: adminPass,
      role: Role.ADMIN,
    },
  });

  const user = await prisma.user.upsert({
    where: { email: 'user@example.com' },
    update: {},
    create: {
      email: 'user@example.com',
      passwordHash: userPass,
      role: Role.USER,
    },
  });

  const books = await prisma.book.createMany({
    data: Array.from({ length: 20 }).map((_, i) => ({
      title: `Sample Book ${i + 1}`,
      author: `Author ${i + 1}`,
      isbn: `978000000000${(i + 1).toString().padStart(2, '0')}`,
      description: 'Demo book',
    })),
  });

  console.log({ admin, user, books });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => {
    void prisma.$disconnect();
  });
