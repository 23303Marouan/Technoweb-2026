import { Suspense } from 'react'
import { getPost } from '@/lib/blog'

type BlogPostPageProps = {
  params: Promise<{ id: string }>
}

async function Post(props: BlogPostPageProps) {
  const id = Number((await props.params).id)
  const post = await getPost(id)
  return (
    <ul className="grid grid-cols-4 gap-4 items-center bg-amber-300">
      <li>numéro d’article: {post.id}</li>
      <li>article: {post.titre}</li>
      <li>description: {post.contenu}</li>
      <li>prix: {post.nombre}$</li>
    </ul>
  )
}

export default function BlogPostPage(props: BlogPostPageProps) {
  return (
    <main>
      <Suspense fallback={<p>Chargement…</p>}>
        <Post params={props.params} />
      </Suspense>
    </main>
  )
}
