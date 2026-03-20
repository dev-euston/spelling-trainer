const STAR_POSITIONS = [
  { left: '15%', top: '10%', size: '1rem',   delay: '0s',    dur: '3s' },
  { left: '75%', top: '28%', size: '1.5rem', delay: '0.6s',  dur: '4s' },
  { left: '50%', top: '46%', size: '1rem',   delay: '1.2s',  dur: '5s' },
  { left: '25%', top: '64%', size: '1.5rem', delay: '1.8s',  dur: '4s' },
  { left: '88%', top: '82%', size: '2rem',   delay: '2.4s',  dur: '3s' },
]

export default function StarBackground() {
  return (
    <>
      {STAR_POSITIONS.map((s, i) => (
        <div
          key={i}
          className="absolute select-none pointer-events-none opacity-[0.12]"
          style={{
            top: s.top, left: s.left,
            fontSize: s.size,
            animation: `float ${s.dur} ease-in-out infinite`,
            animationDelay: s.delay,
          }}
        >
          ⭐
        </div>
      ))}
    </>
  )
}
