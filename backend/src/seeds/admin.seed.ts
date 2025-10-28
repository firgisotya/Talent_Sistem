import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function seedAdmin() {
  try {
    console.log('Seeding admin user...');

    // Check if admin user already exists
    const existingAdmin = await prisma.user.findUnique({
      where: { email: 'admin@mail.com' },
    });

    if (existingAdmin) {
      console.log('Admin user already exists. Skipping creation.');
      return;
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash('password', 10);

    // Create admin user
    const adminUser = await prisma.user.create({
      data: {
        email: 'admin@mail.com',
        password: hashedPassword,
        role: 'admin',
      },
      select: {
        id: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });

    console.log('Admin user created successfully:', adminUser);
  } catch (error) {
    console.error('Error seeding admin user:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

if (require.main === module) {
  seedAdmin();
}

export { seedAdmin };