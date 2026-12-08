import type { GameDefinition } from '@/features/game-frame/game-definition'

import { ColorDotsGlyph } from './presentation/color-dots-glyph'

export const colorDotsDefinition = {
  chapterInk: '--chapter-color-dots',
  countsMoves: false,
  defaultVariantId: 'hard',
  Glyph: ColorDotsGlyph,
  id: 'color-dots',
  keepsScore: false,
  load: async () => (await import('./color-dots-module')).colorDotsModule,
  name: 'games.colorDots.name',
  rule: 'games.colorDots.rule',
  variantChoice: 'games.colorDots.variantChoice',
  variants: [
    { id: 'easy', label: 'games.colorDots.variants.easy' },
    { id: 'hard', label: 'games.colorDots.variants.hard' },
    { id: 'expert', label: 'games.colorDots.variants.expert' }
  ]
} as const satisfies GameDefinition
