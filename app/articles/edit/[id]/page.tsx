import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import { editPost, getPost } from '@/lib/blog'

type EditPageProps = {
  params: Promise<{ id: string }>
}

async function Formulaire(props: EditPageProps) {
  const id = Number((await props.params).id)
  if (!Number.isInteger(id)) notFound()
  const post = await getPost(id)
  if (!post) notFound()
  return (
    <form action={editPost.bind(null, post.id)}>
      <div className="flex flex-col gap-5 ml-15 mt-20">
        <div className="flex flex-col gap-2">
          <label htmlFor="titre">Article</label>
          <input
            type="text"
            name="titre"
            id="titre"
            defaultValue={post.titre}
            className="rounded border border-gray-300 px-2 py-1"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="contenu">Description</label>
          <textarea
            name="contenu"
            id="contenu"
            defaultValue={post.contenu}
            className="rounded border border-gray-300 px-2 py-1"
          ></textarea>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="nombre">Prix</label>
          <input
            type="text"
            name="nombre"
            id="nombre"
            defaultValue={post.nombre}
            className="rounded border border-gray-300 px-2 py-1"
          />
        </div>

        <button
          type="submit"
          className="text-xl font-bold hover:bg-indigo-500 flex justify-center w-40 h-10 rounded-lg bg-indigo-600 items-center"
        >
          Modifier
        </button>
      </div>
    </form>
  )
}

export default function EditPage(props: EditPageProps) {
  return (
    <main>
      <Suspense fallback={<p>Chargement…</p>}>
        <Formulaire params={props.params} />
      </Suspense>
    </main>
  )
}
