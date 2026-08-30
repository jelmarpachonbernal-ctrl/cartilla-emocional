export type EmotionId =
  | 'alegria'
  | 'tristeza'
  | 'enojo'
  | 'miedo'
  | 'calma'
  | 'sorpresa'

export interface Emotion {
  id: EmotionId
  label: string
  emoji: string
  color: string
  description: string
}

export const EMOTIONS: readonly Emotion[] = [
  {
    id: 'alegria',
    label: 'Alegría',
    emoji: '😊',
    color: '#f7b731',
    description: 'Me siento contento y con energía.',
  },
  {
    id: 'tristeza',
    label: 'Tristeza',
    emoji: '😢',
    color: '#4b7bec',
    description: 'Estoy decaído o con ganas de llorar.',
  },
  {
    id: 'enojo',
    label: 'Enojo',
    emoji: '😠',
    color: '#eb3b5a',
    description: 'Algo me molesta o me frustra.',
  },
  {
    id: 'miedo',
    label: 'Miedo',
    emoji: '😨',
    color: '#8854d0',
    description: 'Siento temor o preocupación.',
  },
  {
    id: 'calma',
    label: 'Calma',
    emoji: '😌',
    color: '#26de81',
    description: 'Estoy tranquilo y en paz.',
  },
  {
    id: 'sorpresa',
    label: 'Sorpresa',
    emoji: '😮',
    color: '#fd9644',
    description: 'Algo inesperado acaba de pasar.',
  },
] as const

const EMOTION_BY_ID = new Map<EmotionId, Emotion>(
  EMOTIONS.map((emotion) => [emotion.id, emotion]),
)

export function getEmotion(id: EmotionId): Emotion | undefined {
  return EMOTION_BY_ID.get(id)
}
