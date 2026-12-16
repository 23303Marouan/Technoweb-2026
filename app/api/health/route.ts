import { sql } from 'drizzle-orm'
import { connection } from 'next/server'
import { db } from '@/db'

export async function GET() {
  await connection()
  const version = process.env.APP_VERSION ?? 'dev'
  try {
    await db.execute(sql`SELECT 1`)
    return Response.json({ status: 'ok', database: 'connected', version })
  } catch {
    return Response.json(
      { status: 'error', database: 'disconnected', version },
      { status: 503 },
    )
  }
}
