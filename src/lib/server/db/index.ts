import postgres from 'postgres';
import { drizzle } from 'drizzle-orm/postgres-js';
import * as schema from './schema';
import { env } from '$env/dynamic/private';

// DB opsional: site harus tetap jalan tanpa DB (guestbook belum live)
// Kalau DATABASE_URL tidak ada, db = null, session dianggap tidak ada
const url = env.DATABASE_URL;
export const db = url ? drizzle(postgres(url, { prepare: false }), { schema }) : null;
export const hasDb = !!url;
