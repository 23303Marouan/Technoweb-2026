import {
  FaEnvelope,
  FaGithub,
  FaGraduationCap,
  FaLinkedin,
  FaLocationDot,
  FaPhone,
} from 'react-icons/fa6'

const MOI = {
  nom: 'Marouan Jaghou',
  etudes: 'Développeur – ECAM',
  email: '23303@ecam.be',
  telephone: '+32 456 53 77 98',
  ville: '1000 Bruxelles, Belgique',
  github: 'https://github.com/23303Marouan',
  linkedin: 'https://www.linkedin.com/in/[ton-profil]',
}

const INFOS = [
  { icone: FaGraduationCap, texte: MOI.etudes },
  { icone: FaEnvelope, texte: MOI.email, href: `mailto:${MOI.email}` },
  {
    icone: FaPhone,
    texte: MOI.telephone,
    href: `tel:${MOI.telephone.replaceAll(' ', '')}`,
  },
  { icone: FaLocationDot, texte: MOI.ville },
]

const RESEAUX = [
  { icone: FaGithub, nom: 'GitHub', href: MOI.github },
  { icone: FaLinkedin, nom: 'LinkedIn', href: MOI.linkedin },
]

export default function Footer() {
  return (
    <footer className="relative z-10 mt-auto px-4 pt-6 pb-3">
      <div className="squircle mx-auto max-w-5xl rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
          <div>
            <p className="text-base font-semibold">{MOI.nom}</p>
            <ul className="mt-2 grid gap-x-6 gap-y-1.5 text-xs text-slate-300 sm:grid-cols-2">
              {INFOS.map(({ icone: Icone, texte, href }) => (
                <li key={texte} className="flex items-center gap-2">
                  <span className="squircle grid size-6 place-items-center rounded-lg bg-white/10">
                    <Icone className="size-3" aria-hidden />
                  </span>
                  {href ? (
                    <a href={href} className="hover:text-white">
                      {texte}
                    </a>
                  ) : (
                    texte
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex gap-2 sm:items-start">
            {RESEAUX.map(({ icone: Icone, nom, href }) => (
              <a
                key={nom}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={nom}
                className="squircle grid size-8 place-items-center rounded-xl bg-white/10 transition hover:bg-white/20"
              >
                <Icone className="size-4" aria-hidden />
              </a>
            ))}
          </div>
        </div>

        <p className="mt-3 border-t border-white/10 pt-2 text-center text-[11px] text-slate-400">
          © {MOI.nom}
        </p>
      </div>
    </footer>
  )
}
