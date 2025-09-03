import dotenv from 'dotenv';
dotenv.config();

import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import { users } from './db/schema';
import { db } from './db/index';

export const app = new Hono();

// GET all users
app.get('/users', async (c) => {
  const allUsers = await db.select().from(users);
  return c.json(allUsers);
});

// POST a new user
app.post('/users', async (c) => {
  const { name } = await c.req.json();
  const newUser = await db.insert(users).values({ name }).returning();
  return c.json(newUser[0]);
});

// Start server
serve(
  {
    fetch: app.fetch,
    port: process.env.PORT ? Number(process.env.PORT) : 3000,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  }
);
