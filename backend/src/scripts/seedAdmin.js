import 'dotenv/config';
import bcrypt from 'bcryptjs';
import connectDB from '../config/db.js';
import User from '../modules/user/user.model.js';

async function seed() {
  await connectDB();

  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD must be defined');
  }

  const existing = await User.findOne({ email });
  if (existing) {
    console.log('Admin already exists');
    process.exit(0);
  }

  const hashed = await bcrypt.hash(password, 12);

  await User.create({
    name: 'Admin User',
    email,
    password: hashed,
    role: 'admin',
  });

  console.log(`Admin seeded with email: ${email}`);
  process.exit(0);
}

seed();