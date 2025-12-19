import dotenv from 'dotenv';

dotenv.config();

const required = (value: string | undefined, key: string): string => {
  if (!value) {
    throw new Error(`Missing env var ${key}`);
  }
  return value;
};

type AppConfig = {
  port: number;
  mongoUri: string;
  jwtSecret: string;
  smtp: {
    host: string;
    port: number;
    user: string;
    pass: string;
    fromEmail: string;
  };
  appUrl: string;
};

export const config: AppConfig = {
  port: Number(process.env.PORT || 4000),
  mongoUri: required(process.env.MONGO_URI, 'MONGO_URI'),
  jwtSecret: required(process.env.JWT_SECRET, 'JWT_SECRET'),
  smtp: {
    host: required(process.env.SMTP_HOST, 'SMTP_HOST'),
    port: Number(process.env.SMTP_PORT || 587),
    user: required(process.env.SMTP_USER, 'SMTP_USER'),
    pass: required(process.env.SMTP_PASS, 'SMTP_PASS'),
    fromEmail: process.env.FROM_EMAIL || process.env.SMTP_USER || 'no-reply@example.com',
  },
  appUrl: process.env.APP_URL || 'http://localhost:5173',
};

