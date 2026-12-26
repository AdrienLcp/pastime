# Color Dots

After the "Color Dots" game Adrien plays on the Play Store
(`com.uniqcko.ColorDots`, whose listing says only "put the dots in their
respective slots, avoid hitting other dots"). Rules read from his screenshots
and a recording of level 50 (2026-10-07), and from the listing's screenshots.

## Rules

- The board is a **tree** of nodes joined by lines. A node holds either a
  coloured **ball** or an empty **ring** (a target) of some colour. Each
  colour has as many balls as rings, and **its rings form one chain**: they
  follow each other along the lines, so the order its balls land in reads off
  the board. The chain may turn, and other colours' chains may branch off it
  — filling it then cuts them off, or a ball bound past it is stopped.
- Tapping a ball sends it along the lines (the only path, since it is a tree)
  to the **deepest free ring of its colour**: it enters the nearest chain of
  free rings of its colour (rings of that colour joined directly by a line)
  and rides to that chain's far end. Chains therefore fill from their far end
  back. "Nearest chain first" rather than "farthest ring of the colour": with
  the farthest ring, a colour whose rings sit in two branches could rarely be
  generated, and the original reads as chains.
- A ball passes freely through **empty rings**, of any colour.
- A **ball** on the route, or a **filled ring** (a ball that arrived), blocks
  it. Arrived balls never move again: blocking is permanent.
- Once a ball leaves its node, the node and its branch line disappear.
- **Balls travel in real time**, all at one speed, and the player need not
  wait for one to land before tapping the next: several can be on their way
  at once. A ball's ring counts as taken the moment the ball leaves, so a
  second ball of its colour heads for the next ring.
- **A moving ball that meets another ball pops — only the moving one — and
  the level is lost.** Meeting means touching: the ball rides on until it
  runs into a waiting ball or a filled ring on its route, or into a ball
  still on its way (from behind, head-on, or across a joint). When both are
  moving, the one launched last pops. A ball that lands in its ring is still
  — a ball that later runs into it pops. A ball may cross an empty ring
  another ball is heading for, as long as it is gone before that ball lands.
  The puzzle is entirely about the order of taps.

The original also has lives, a "revive" by video ad, and boosters (undo,
eraser, phantom): monetisation, none of it comes over.

## In Pastime

- Lose on the first mistake — that is what makes it exciting. The fail
  screen offers **undo the last tap** or a new game (no restart: every
  level is generated, so a fresh one is as good); a level won without any
  undo counts as "perfect" in the stats.
- A tap on a ball that has no free ring of its colour does nothing (the
  engine refuses it). With one ring per ball it never happens, so there is no
  shake to draw.
- Animation: the ball slides segment by segment at the rules' one speed
  (90 ms a grid step, slowed from 60 ms on 2026-10-08, still faster than the
  original, whose ~3 s for a long route is too slow; no cap, a cap would let a long ride overtake a short one),
  then the ring fills with a short scale pulse. A pop: the ball swells and
  bursts into pencil strokes where it touched, circled in pencil. Reduced
  motion: every ride is instant, so balls are never on their way together and
  only a blocked route can pop one; fill without pulse, burst without motion.

## Simultaneous launches never help — why the solver stays turn-based

The solver, the trap count and the backwards construction all play one ball
at a time, each landing before the next leaves. That loses nothing: waiting
for every ball to land is always allowed, so a level solvable one at a time is
solvable, and a launch while a ball is on its way only adds ways to lose — a
meeting — except for one thing serial play forbids, crossing a ring before its
ball lands. That never opens a solution. Every ball has the same speed and the
board is a tree, so the only route between two nodes is shared: a ball X that
crosses ring R before ball Y lands on it would, in the other order (X first),
have to go before Y anyway — and the swap fails only if Y's route held X's
ring or X's waiting ball, which puts both balls on the same stretch of line in
opposite directions at overlapping times, where they meet head-on. So the
engine decides each tap at once: the route against the board as one-at-a-time
play leaves it, then the ride against the balls still on their way, over time
(`color-dots-meeting.ts`). A tap carries the milliseconds since the previous
one; without them (the solver, reduced motion) every earlier ball has landed.

- Colour is never the only cue: each colour also has a symbol drawn inside
  its balls and rings.

## Difficulty — decided

Three tiers, chosen from the tools like the other games' sizes: **Facile**,
**Difficile** and **Expert** (variants `easy`, `hard`, `expert`). Adrien
finds easy levels boring, so even Facile starts above the old first levels.

Difficulty, measured by the solver: the number of balls, and the number of
tempting wrong taps — along the solution, every tap that moves a ball without
being blocked yet leaves a board no order can clear (`countTraps`). Each
tier's recipe (`color-dots-tiers.ts`) sets its rings, inks, grid and a
minimum of traps, calibrated on measured levels: the generator builds up to
24 boards and ships the first that reaches it, else the hardest.

| Tier      | Balls | Inks | Grid | Traps at least |
| --------- | ----- | ---- | ---- | -------------- |
| Facile    | 8     | 4    | 7×9  | 6              |
| Difficile | 11    | 5    | 7×9  | 16             |
| Expert    | 14    | 5    | 7×10 | 24             |

## Generation

Build backwards from the solved board: grow a tree of rings on the grid
(straight orthogonal lines, as in the original), one chain of two to four
filled rings per ink, each chain leaving from a ring already laid and tending
to run straight on (since 2026-10-09; before, an ink was spread over several
short chains and the landing order could not be read). No ball and no joint
ever goes on a line inside a chain, so it is never cut in two. Then "un-play" balls one at a time: a ball goes back on a
new leaf, on a point of a line (it then blocks that line), or on a branch from
a point of a line, wherever tapping it would ride straight back into the ring
just emptied — checked with the engine's own tap. A ring walled in by the
balls already put back sends the build back a step (bounded backtracking);
most Expert boards dead-end (about six in seven) and are rebuilt, the build
going on past 24 boards until one stands. Played forwards,
the reverse order is a guaranteed solution, replayed once more before the
level ships. The solver (depth-first over tap orders, boards already settled
kept, a ball cut off by a filled ring proving a board hopeless at once) grades
the level and gives the hint.

Not done yet: the « perfect » count (a level won without any undo) in the
stats.
