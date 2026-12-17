// lib/auth.ts
'use server'

import { compare, hash } from 'bcryptjs'
import { eq } from 'drizzle-orm'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { db } from '@/db'
import { users } from '@/db/schema'

export async function register(form: FormData) {
  const login = String(form.get('login'))
  const password = String(form.get('password'))
  await db.insert(users).values({
    login,
    password: await hash(password, 10),
  })
  redirect('/login')
}

export async function login(form: FormData) {
  const login = String(form.get('login'))
  const password = String(form.get('password'))
  const found = await db.select().from(users).where(eq(users.login, login))
  const loggedIn =
    found.length > 0 ? await compare(password, found[0].password) : false
  if (loggedIn) {
    const signature = await hash(process.env.SECRET + login, 10)
    const cookieStore = await cookies()
    cookieStore.set('session', `${login};${signature}`, { httpOnly: true })
    redirect('/')
  }
  redirect('/login')
}

export async function logout() {
  const cookieStore = await cookies()
  cookieStore.delete('session')
  redirect('/')
}

export async function getCurrentUser() {
  const cookieStore = await cookies()
  const session = cookieStore.get('session')
  if (!session) return null
  const [login, signature] = session.value.split(';')
  if (!login || !signature) return null
  const correct = await compare(process.env.SECRET + login, signature)
  return correct ? login : null
}
