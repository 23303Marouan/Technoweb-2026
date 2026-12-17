import Link from 'next/link'
import { Suspense } from 'react'
import { getCurrentUser, login, logout } from '@/lib/auth'

async function Connexion() {
  const user = await getCurrentUser()
  if (user) {
    return (
      <form action={logout}>
        <div className="flex flex-col gap-5 ml-15 mr-15 mt-20">
          <p>Connecté en tant que {user}.</p>
          <button
            type="submit"
            className="text-xl font-bold hover:bg-indigo-500 flex justify-center w-48 h-10 rounded-lg bg-indigo-600 items-center"
          >
            Se déconnecter
          </button>
        </div>
      </form>
    )
  }
  return (
    <form action={login}>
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
          Se connecter
        </button>
        <p>
          Pas encore de compte ?{' '}
          <Link href="/register" className="underline underline-offset-4">
            Créer un compte
          </Link>
        </p>
      </div>
    </form>
  )
}

export default function LoginPage() {
  return (
    <main>
      <h1 className="text-2xl font-bold flex justify-center">Connexion</h1>
      <Suspense fallback={<p>Chargement…</p>}>
        <Connexion />
      </Suspense>
    </main>
  )
}
