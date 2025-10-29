import 'dotenv/config';

const base = {
  client: 'mysql2',
  connection: {
    host:     process.env.DB_HOST,
    port:     process.env.DB_PORT || 3306,
    user:     process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
  },
  migrations: { directory: './migrations' },
  seeds:      { directory: './seeds' },
  pool: { min: 0, max: 10 },
};

export default {
  development: base,
  production:  base, // you’ll override env vars on AWS
};
