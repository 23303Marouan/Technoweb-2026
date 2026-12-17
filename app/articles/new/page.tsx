import { createPost } from '@/lib/blog'

export default function NewPage() {
  return (
    <main>
      <h1 className="text-2xl font-bold flex justify-center">Nouveau</h1>
      <form action={createPost}>
        <div className="flex flex-col gap-5 ml-15 mr-15 mt-20">
          <div className="flex flex-col gap-2">
            <label htmlFor="titre">Article</label>
            <input
              type="text"
              name="titre"
              id="titre"
              className="rounded border border-gray-300 px-2 py-1"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="contenu">Description</label>
            <textarea
              name="contenu"
              id="contenu"
              className="rounded border border-gray-300 px-2 py-1"
            ></textarea>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="nombre">Prix</label>
            <input
              type="number"
              name="nombre"
              id="nombre"
              className="rounded border border-gray-300 px-2 py-1"
            />
          </div>

          <button
            type="submit"
            className="text-xl font-bold hover:bg-indigo-500 flex justify-center w-40 h-10 rounded-lg bg-indigo-600 items-center"
          >
            Créer
          </button>
        </div>
      </form>
    </main>
  )
}
