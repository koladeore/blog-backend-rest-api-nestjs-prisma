/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { PrismaClient } from '../generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

const databaseUrl: string =
  process.env.DATABASE_URL ??
  (() => {
    throw new Error('DATABASE_URL is not defined in .env');
  })();

const pool = new Pool({ connectionString: databaseUrl });

const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  const post1 = await prisma.article.upsert({
    where: { title: 'Prisma Adds Support for MongoDB' },
    update: {},
    create: {
      title: 'Prisma Adds Support for MongoDB',
      body: 'Support for MongoDB has been one of the most requested features...',
      description:
        "We are excited to share that today's Prisma ORM release adds stable support for MongoDB!",
      published: false,
    },
  });

  const post2 = await prisma.article.upsert({
    where: { title: "What's new in Prisma? (Q1/22)" },
    update: {},
    create: {
      title: "What's new in Prisma? (Q1/22)",
      body: 'Our engineers have been working hard...',
      description: 'Learn about everything in the Prisma ecosystem...',
      published: true,
    },
  });

  console.log({ post1, post2 });
}

function handleError(e: unknown) {
  if (e instanceof Error) {
    console.error('❌ Seed error:', e.message);
  } else {
    console.error('❌ Seed error (unknown):', e);
  }
  process.exit(1);
}

main()
  .catch(handleError)
  .finally(async () => {
    await prisma.$disconnect();
  });
