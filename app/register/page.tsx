import { register } from '@/lib/auth'

export default function RegisterPage() {
  return (
    <main>
      <h1 className="text-2xl font-bold flex justify-center">Inscription</h1>
      <form action={register}>
        <div className="flex flex-col gap-5 ml-15 mr-15 mt-20">
          <div className="flex flex-col gap-2">
            <label htmlFor="login">Login</label>
            <input
              type="text"
              name="login"
              id="login"
              required
              className="rounded border border-gray-300 px-2 py-1"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="password">Mot de passe</label>
            <input
              type="password"
              name="password"
              id="password"
              required
              className="rounded border border-gray-300 px-2 py-1"
            />
          </div>
          <button
            type="submit"
            className="text-xl font-bold hover:bg-indigo-500 flex justify-center w-48 h-10 rounded-lg bg-indigo-600 items-center"
          >
            Créer le compte
          </button>
        </div>
      </form>
    </main>
  )
}
