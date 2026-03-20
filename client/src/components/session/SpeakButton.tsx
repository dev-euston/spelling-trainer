import styles from './SpeakButton.module.css'

interface Props {
  isSpeaking: boolean
  onSpeak: () => void
}

export default function SpeakButton({ isSpeaking, onSpeak }: Props) {
  return (
    <button
      onClick={onSpeak}
      disabled={isSpeaking}
      className={`${styles.speakBtn} ${isSpeaking ? styles.speakBtnActive : ''}`}
      title="Hear the word"
    >
      {isSpeaking ? '🔊' : '🔈'}
    </button>
  )
}
