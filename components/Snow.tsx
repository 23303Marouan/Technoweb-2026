// Neige qui tombe en arrière-plan : 100 % CSS, aucun JavaScript dans le navigateur
const FLOCONS = Array.from({ length: 70 }, (_, i) => i)

export default function Snow() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {FLOCONS.map((i) => {
        const taille = 2 + ((i * 7) % 5) // 2 à 6 px
        return (
          <span
            key={i}
            className="flocon"
            style={{
              left: `${(i * 37) % 100}%`,
              width: taille,
              height: taille,
              opacity: 0.35 + ((i * 11) % 6) / 10,
              animationDuration: `${9 + ((i * 13) % 12)}s`,
              animationDelay: `-${(i * 17) % 20}s`,
            }}
          />
        )
      })}
    </div>
  )
}
