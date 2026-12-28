import 'reflect-metadata';
import { config } from 'dotenv';
import { DataSource } from 'typeorm';
import { User } from '../users/user.entity';
import { Report } from '../reports/report.entity';

config({
  path: `.env.${process.env.NODE_ENV || 'development'}`,
});

export const AppDataSource = new DataSource({
  type: 'sqlite',
  database: process.env.DB_NAME || 'db.sqlite',
  entities: [User, Report],
  migrations: [`${__dirname}/migrations/*{.ts,.js}`],
  synchronize: false,
});
