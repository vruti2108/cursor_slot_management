import bcrypt from 'bcryptjs';
import { connectDb } from '../config/db';
import { User } from '../models/User';
import { config } from '../config/env';

const run = async () => {
  await connectDb();
  const email = process.env.SEED_ADMIN_EMAIL || 'admin@ceo.com';
  const password = process.env.SEED_ADMIN_PASSWORD || 'ChangeMe123!';

  const existing = await User.findOne({ email });
  if (existing) {
    console.log('Admin already exists:', email);
    return process.exit(0);
  }

  const passwordHash = await bcrypt.hash(password, 10);
  await User.create({ email, passwordHash, role: 'admin' });
  console.log('Admin created:', email, 'password:', password);
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});

