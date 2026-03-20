import { Link } from 'react-router-dom'

interface Props {
  title: string
  backLabel?: string
  backTo?: string
  onBack?: () => void
}

export default function PageHeader({ title, backLabel = '← Back', backTo, onBack }: Props) {
  return (
    <header className="bg-navy px-8 py-5 flex items-center gap-4">
      {backTo && (
        <Link to={backTo} className="font-display text-yellow font-extrabold text-[1.1rem] no-underline">
          {backLabel}
        </Link>
      )}
      {onBack && (
        <button
          onClick={onBack}
          className="font-display text-yellow font-extrabold text-[1.1rem] bg-transparent border-none cursor-pointer p-0"
        >
          {backLabel}
        </button>
      )}
      <h1 className="font-display text-yellow text-[1.75rem] m-0">{title}</h1>
    </header>
  )
}
