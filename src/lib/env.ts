const fallbackDatabaseUrl =
  "mysql://user:password@localhost:3306/database_name";

const fallbackJwtSecret = "replace-with-a-long-random-string";

export const env = {
  DATABASE_URL: process.env.DATABASE_URL || fallbackDatabaseUrl,
  JWT_SECRET: process.env.JWT_SECRET || fallbackJwtSecret,
  ADMIN_USERNAME: process.env.ADMIN_USERNAME || "admin",
  ADMIN_PASSWORD: process.env.ADMIN_PASSWORD || "admin123456",
  ADMIN_DISPLAY_NAME: process.env.ADMIN_DISPLAY_NAME || "系统管理员",
};
