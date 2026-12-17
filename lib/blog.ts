'use server'

import { db } from '@/db'
import { articles } from '@/db/schema'
import { eq } from 'drizzle-orm'
import { redirect } from 'next/navigation'

export async function getPosts() {
  const posts = await db.select().from(articles)
  return posts
}

export async function getPost(id: number) {
  const post = await db.select().from(articles).where(eq(articles.id, id))
  return post[0]
}

export async function createPost(form: FormData) {
  await db.insert(articles).values({
    titre: form.get('titre') as string,
    contenu: form.get('contenu') as string,
    nombre: (form.get('nombre') as string | null)
      ? Number(form.get('nombre'))
      : 0,
  })
  redirect('/articles')
}

export async function editPost(id: number, form: FormData) {
  await db
    .update(articles)
    .set({
      titre: form.get('titre') as string,
      contenu: form.get('contenu') as string,
      nombre: (form.get('nombre') as string | null)
        ? Number(form.get('nombre'))
        : 0,
    })
    .where(eq(articles.id, id))
  redirect('/articles')
}

export async function deletePost(id: number) {
  await db.delete(articles).where(eq(articles.id, id))
  redirect('/articles')
}
