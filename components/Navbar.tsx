import Link from 'next/link'

const LIENS = [
  { href: '/', texte: 'Accueil' },
  { href: '/articles', texte: 'Articles' },
  { href: '/articles/new', texte: 'Ajouter un article' },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/60 backdrop-blur-md">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          Test examen
        </Link>
        <ul className="flex flex-wrap gap-1 sm:gap-2 ">
          {LIENS.map((lien) => (
            <li key={lien.href}>
              <Link
                href={lien.href}
                className="squircle rounded-2xl px-2.5 py-1.5 text-sm transition hover:bg-white/10 sm:px-3 underline  decoration-1 underline-offset-4 hover:no-underline"
              >
                {lien.texte}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
