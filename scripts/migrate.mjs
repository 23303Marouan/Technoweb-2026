import { drizzle } from 'drizzle-orm/node-postgres'
import { migrate } from 'drizzle-orm/node-postgres/migrator'
import pg from 'pg'

const MAX_RETRIES = 10

async function runMigrations() {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL manquant')
  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL })
    try {
      await migrate(drizzle({ client: pool }), {
        migrationsFolder: './drizzle',
      })
      console.log('[migrate] Migrations Drizzle appliquées.')
      await pool.end()
      return
    } catch (err) {
      await pool.end().catch(() => {})
      console.warn(`[migrate] Essai ${attempt}/${MAX_RETRIES} : ${err.message}`)
      if (attempt === MAX_RETRIES) throw err
      await new Promise((resolve) => setTimeout(resolve, 2000))
    }
  }
}

runMigrations().catch((err) => {
  console.error('[migrate] Échec :', err)
  process.exit(1)
})
