/** Where the page off the hub was opened from, in the viewport. */
let pressedAt: { x: number; y: number } | null = null

const placeOrigin = ({ x, y }: { x: number; y: number }): void => {
  const { style } = document.documentElement
  style.setProperty('--press-x', `${x}px`)
  style.setProperty('--press-y', `${y}px`)
}

/**
 * The page this link opens grows from it as a circle (`open-from-press`). The
 * page to come starts at the top of the document, so the point is the link's
 * place on screen, measured from the booklet's left edge.
 */
export const opensFromPress = (link: Element): void => {
  const { height, left, top, width } = link.getBoundingClientRect()
  const sheetLeft = link.closest('.app-shell')?.getBoundingClientRect().left
  pressedAt = { x: left + width / 2, y: top + height / 2 }
  document.documentElement.dataset.pageOpens = ''
  placeOrigin({ x: pressedAt.x - (sheetLeft ?? 0), y: pressedAt.y })
}

/**
 * Once the page off the hub has gone, the page that follows leaves as any
 * other: called as the stage shows a page that is not one.
 */
export const pageOpensNoLonger = (): void => {
  delete document.documentElement.dataset.pageOpens
}

/**
 * The page this way back leaves folds into the point it opened from
 * (`close-to-press`), measured in its own box wherever it is scrolled. A page
 * opened by its address has no such point: the circle closes on the settings
 * link's corner.
 */
export const closesToPress = (backLink: Element): void => {
  const page = backLink.closest('main')?.getBoundingClientRect()
  if (pressedAt === null || page === undefined) return
  placeOrigin({ x: pressedAt.x - page.left, y: pressedAt.y - page.top })
}
