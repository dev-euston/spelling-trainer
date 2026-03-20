import { Link } from 'react-router-dom'
import type { WordList } from '../../types'
import styles from './WordListCard.module.css'

const CARD_CLASSES = [
  { card: styles.card0, textMain: styles.textLight, textMuted: styles.textLightMuted },
  { card: styles.card1, textMain: styles.textLight, textMuted: styles.textLightMuted },
  { card: styles.card2, textMain: styles.textDark,  textMuted: styles.textDarkMuted  },
  { card: styles.card3, textMain: styles.textLight, textMuted: styles.textLightMuted },
  { card: styles.card4, textMain: styles.textLight, textMuted: styles.textLightMuted },
  { card: styles.card5, textMain: styles.textDark,  textMuted: styles.textDarkMuted  },
]

interface Props {
  list: WordList
  index: number
  onDelete: (id: string) => void
}

export default function WordListCard({ list, index, onDelete }: Props) {
  const col = CARD_CLASSES[index % CARD_CLASSES.length]
  return (
    <div
      className={`anim-slide-up ${styles.card} ${col.card}`}
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <div>
        <h3 className={`font-display text-[1.35rem] m-0 ${col.textMain}`}>{list.name}</h3>
        <p className={`mt-0.5 text-sm font-semibold m-0 ${col.textMuted}`}>
          {list.words.length} word{list.words.length !== 1 ? 's' : ''}
        </p>
      </div>
      <div className="flex gap-2 shrink-0">
        <Link to={`/list/${list.id}/edit`} className={`${styles.editBtn} ${col.textMain}`}>
          Edit
        </Link>
        <button
          onClick={() => { if (confirm(`Delete "${list.name}"?`)) onDelete(list.id) }}
          className={`${styles.deleteBtn} ${col.textMain}`}
        >
          🗑
        </button>
        {list.words.length > 0 && (
          <Link to={`/session/${list.id}`} className={styles.practiceBtn}>
            Practice ▶
          </Link>
        )}
      </div>
    </div>
  )
}
