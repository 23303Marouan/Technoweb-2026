import { Suspense } from 'react'
import { connection } from 'next/server'
import Link from 'next/link'
import { deletePost, getPosts } from '@/lib/blog'

async function Liste() {
  await connection()
  const posts: {
    id: number
    titre: string
    nombre: number
    contenu: string
  }[] = await getPosts()
  return (
    <div>
      <ul className="grid grid-cols-[auto_220px_50px_4fr_2fr] border mt-4 ml-4 justify-items-center mb-4 mr-4 bg-blue-950">
        <li className="text-2xl">Post</li>
        <li className="text-2xl">Titre</li>
        <li className="text-2xl">prix</li>
        <li className="text-2xl">Contenu</li>
        <li className="text-2xl">Actions</li>
      </ul>

      {posts.map((post) => (
        <li key={post.id} className="border border-white/20 ml-4 mr-4">
          <div>
            <ul className="grid grid-cols-[4fr_1fr] border">
              <ul className="grid grid-cols-[1fr_1fr_1fr_4fr] ">
                <li>N°{post.id}</li>
                <li>{post.titre}</li>
                <li> {post.nombre}$</li>
                <li
                  tabIndex={0}
                  className="line-clamp-1 focus:line-clamp-none cursor-pointer "
                >
                  {post.contenu}
                </li>
              </ul>

              <ul className="flex gap-2 border">
                <Link
                  href={`/articles/${post.id}`}
                  className="px-4 py-2 squircle rounded-2xl text-sm transition hover:bg-white/10 sm:px-3 underline  decoration-1 underline-offset-4 hover:no-underline"
                >
                  Voir
                </Link>
                <Link
                  href={`/articles/edit/${post.id}`}
                  className="px-4 py-2 squircle rounded-2xl text-sm transition hover:bg-white/10 sm:px-3 underline  decoration-1 underline-offset-4 hover:no-underline"
                >
                  Modifier
                </Link>

                <form action={deletePost.bind(null, post.id)}>
                  <button className="px-4 py-2 squircle rounded-2xl text-sm transition hover:bg-white/10 sm:px-3 underline  decoration-1 underline-offset-4 hover:no-underline text-red-500 ">
                    Supprimer
                  </button>
                </form>
              </ul>
            </ul>
          </div>
        </li>
      ))}
    </div>
  )
}

export default function BlogPage() {
  return (
    <main>
      <h1 className="text-4xl font-bold flex justify-center mt-3 mb-3">
        Listes des articles
      </h1>
      <Suspense fallback={<p>Chargement…</p>}>
        <Liste />
      </Suspense>
    </main>
  )
}
