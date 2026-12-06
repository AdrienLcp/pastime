import { defineDictionary, defineTranslation } from '@adrienlcp/i18n'

/** Held to the French reference by the registry. */
export const EN_DICTIONARY = defineDictionary({
  app: {
    name: 'Pastime'
  },
  common: {
    backToGames: 'Back to the games',
    games: 'Games',
    loading: 'Loading…'
  },
  crash: {
    prose:
      'An error interrupted the page. Reloading it puts the app back on its feet.',
    reason: 'Reason:',
    reload: 'Reload the page',
    title: 'Something went wrong'
  },
  frame: {
    choose: {
      close: 'Close'
    },
    clock: 'Time',
    failed: {
      prose:
        'The generator found no grid to give you. Another try starts from another seed.',
      retry: 'Try again',
      title: 'This puzzle could not be printed'
    },
    hint: {
      label: 'Hint.',
      none: 'No hint to give on this grid.'
    },
    lost: {
      label: 'Blocked.',
      prose: 'Undo the last tap, or start again.'
    },
    pause: 'Pause',
    paused: {
      prose:
        'The clock is stopped and the grid hidden. It waits for you as it was.',
      resume: 'Resume',
      title: 'Paused'
    },
    score: {
      label: 'Points',
      points: '{points:number}',
      unit: 'pts'
    },
    tools: {
      hint: 'Hint',
      label: 'Tools',
      newLevel: 'New game',
      newLevelConfirm: 'Give up?',
      settings: 'Settings',
      undo: 'Undo'
    },
    win: {
      best: 'Best',
      moves: defineTranslation('{count:plural}', {
        plural: { count: { one: '{?} move', other: '{?} moves' } }
      }),
      newBest: 'new best!',
      next: 'New game',
      points: '{points:number}',
      score: 'Points',
      stamp: 'Solved',
      time: 'Time',
      timeBonus: 'incl. {bonus:number} time bonus'
    }
  },
  games: {
    colorDots: {
      ball: '{ink} ball, row {row:number}, column {column:number}',
      ballCount: defineTranslation('{count:plural} to place', {
        plural: { count: { one: '{?} ball', other: '{?} balls' } }
      }),
      board: 'Color Dots board',
      hints: {
        deadEnd:
          'No order clears the board from here: an earlier tap sealed it. Undo it.',
        nextBall: 'This ball can go now without blocking anything: send it.'
      },
      inks: {
        cyan: 'Cyan dot',
        green: 'Green cross',
        magenta: 'Magenta triangle',
        orange: 'Orange diamond',
        yellow: 'Yellow square'
      },
      name: 'Color Dots',
      rule: 'Every ball finds its ring. The order is everything.',
      variantChoice: 'Difficulty',
      variants: {
        easy: 'Easy',
        expert: 'Expert',
        hard: 'Hard'
      }
    },
    pipes: {
      board: 'Pipes grid, {size:number} by {size:number}',
      direction: {
        back: 'Anticlockwise',
        clockwise: 'Clockwise'
      },
      dry: 'dry',
      hints: {
        forced:
          'This tile can only sit one way now: turn it, then lock it with a long press.',
        wrongLock:
          'This tile is locked the wrong way round: unlock it with a long press.'
      },
      locked: 'locked',
      name: 'Pipes',
      opens: 'open to the {sides}',
      rule: 'Turn the tiles until water reaches them all, with no loop and no leak.',
      sides: {
        east: 'east',
        north: 'north',
        south: 'south',
        west: 'west'
      },
      source: 'source',
      tile: 'Row {row:number}, column {column:number}',
      variantChoice: 'Size',
      variants: {
        size5: '5×5',
        size7: '7×7',
        size9: '9×9',
        size11: '11×11',
        size13: '13×13'
      },
      waterCount: defineTranslation('{count:plural} of {total:number} wet', {
        plural: { count: { one: '{?} tile', other: '{?} tiles' } }
      }),
      wet: 'wet'
    },
    solitaire: {
      board: 'Solitaire table',
      card: '{rank} of {suit}',
      cardCount: defineTranslation('{count:plural}', {
        plural: { count: { one: '{?} card', other: '{?} cards' } }
      }),
      empty: 'empty',
      finish: 'Finish',
      hiddenCount: defineTranslation('{count:plural}', {
        plural: {
          count: { one: '{?} card face down', other: '{?} cards face down' }
        }
      }),
      hints: {
        draw: 'Nothing to play on the table: turn a card over from the stock.',
        recycle:
          'The stock is out: turn the waste over to go through it again.',
        toColumn: 'These cards can go down onto the marked pile.',
        toFoundation: 'This card can go up to its foundation.'
      },
      name: 'Solitaire',
      newDeal: 'New deal',
      piles: {
        column: 'Column {column:number}',
        foundation: '{suit} foundation',
        stock: 'Stock',
        waste: 'Waste'
      },
      rankMarks: {
        ace: 'A',
        jack: 'J',
        king: 'K',
        queen: 'Q'
      },
      ranks: {
        ace: 'Ace',
        jack: 'Jack',
        king: 'King',
        queen: 'Queen'
      },
      recycle: 'turn the waste over',
      rule: 'Build the four suits from ace to king, laying the columns down red on black.',
      suits: {
        clubs: 'clubs',
        diamonds: 'diamonds',
        hearts: 'hearts',
        spades: 'spades'
      },
      variantChoice: 'Deal',
      variantNotes: {
        random: 'Shuffled unchecked: sometimes lost from the start.',
        winnable: 'The solver checked it can be won.'
      },
      variants: {
        random: 'Random',
        winnable: 'Winnable'
      }
    },
    stars: {
      autoCross: {
        label: 'Automatic crosses',
        prose: 'The cells a star rules out cross themselves.'
      },
      board: 'Stars grid, {size:number} by {size:number}',
      cell: 'Row {row:number}, column {column:number}, region {region:number}',
      conflicts: {
        column: 'too many stars in a column',
        region: 'too many stars in a region',
        row: 'too many stars in a row',
        touching: 'two stars touch'
      },
      hints: {
        columnInRegion:
          'This column can only place its star in one region: the rest of that region is empty.',
        columnsInRegions:
          'These columns can only place their stars in as many regions: the rest of those regions is empty.',
        fullColumn: 'This column has all its stars: the rest is empty.',
        fullRegion: 'This region has all its stars: the rest is empty.',
        fullRow: 'This row has all its stars: the rest is empty.',
        nextToStar: 'A cell touching a star stays empty.',
        regionInColumn:
          'This region only fits in one column now: the rest of that column is empty.',
        regionInRow:
          'This region only fits in one row now: the rest of that row is empty.',
        regionsInColumns:
          'These regions only fit in as many columns: the rest of those columns is empty.',
        regionsInRows:
          'These regions only fit in as many rows: the rest of those rows is empty.',
        rowInRegion:
          'This row can only place its star in one region: the rest of that region is empty.',
        rowsInRegions:
          'These rows can only place their stars in as many regions: the rest of those regions is empty.',
        singleColumn:
          'This column only has room left for its stars: they go in the circled cells.',
        singleRegion:
          'This region only has room left for its stars: they go in the circled cells.',
        singleRow:
          'This row only has room left for its stars: they go in the circled cells.',
        touchingColumn:
          'A star here would leave a column no room: the cell is empty.',
        touchingRegion:
          'A star here would leave a region no room: the cell is empty.',
        touchingRow:
          'A star here would leave a row no room: the cell is empty.',
        wrongCross: 'This cross hides a star: rub it out.',
        wrongStar: 'This star is in the wrong place: rub it out.'
      },
      marks: {
        cross: 'cross',
        ruledOut: 'ruled out',
        star: 'star'
      },
      name: 'Stars',
      rule: 'One star in every row, column and region, none touching.',
      starCount: defineTranslation('{count:plural} of {total:number}', {
        plural: { count: { one: '{?} star placed', other: '{?} stars placed' } }
      }),
      variantChoice: 'Size',
      variants: {
        size7: '7×7',
        size9: '9×9',
        size11: '11×11',
        size13: '13×13',
        size15: '15×15'
      }
    }
  },
  hub: {
    coverMeta: defineTranslation('{count:plural} · best {best}', {
      plural: { count: { one: '{?} solved', other: '{?} solved' } }
    }),
    settings: 'Settings'
  },
  legal: {
    host: {
      body: 'Pastime is hosted by:',
      heading: 'Host'
    },
    intro:
      'Who publishes Pastime, what the app keeps on your device, and how to erase it.',
    measurement: {
      body: 'Pastime does not measure its audience: no analytics tool, no tracker, no cookie.',
      heading: 'Audience measurement'
    },
    publisher: {
      address:
        'As a non-professional publisher, I give the host’s identity in place of a postal address (LCEN, article 6-III-2).',
      body: 'Pastime is published by {name}, a private individual, not a business. You can write to me through <contact>my contact page</contact>.',
      heading: 'Publisher'
    },
    rights: {
      body: 'Under the GDPR, you may access, correct or erase what concerns you, or object to its use. Everything Pastime keeps is on your device, and you erase it yourself; for any question, write to me through <contact>my contact page</contact>: I answer within a month.',
      complaint:
        'If you believe your rights are not respected, you may lodge a complaint with the <authority>CNIL</authority>.',
      heading: 'Your rights'
    },
    storage: {
      device:
        'Pastime sets no cookies. What it remembers stays in your browser’s storage, for this site only, until you clear it:',
      erase:
        'Clearing this site’s data in your browser’s settings, or uninstalling the app, removes all of it. A file exported from the settings stays wherever you save it.',
      heading: 'What the app keeps',
      keys: {
        installDeclined:
          'That you declined to install the app, so it is not offered again.',
        locale: 'The language you picked, to open the app in it again.',
        playRecord:
          'Your results: puzzles solved and best times, per game and variant.',
        playSettings: 'Your settings: sound, vibration, automatic crosses.',
        readyLevel:
          'Each game’s next level, prepared ahead so a game never waits.',
        savedGame:
          'The game in progress in each game, to pick it up where you left it.',
        theme: 'The theme you picked: auto, light or dark.'
      },
      offline:
        'The app’s own files are kept in your browser’s cache, so it opens without a network.',
      server: 'Pastime has no server: nothing you play leaves your device.'
    },
    thirdParties: {
      body: 'Your browser talks to this site only, which also serves its fonts. Its host, Cloudflare, receives your IP address with each request, to deliver the files and protect the site from abuse.',
      heading: 'Who else receives your data'
    },
    title: 'Legal notice and privacy'
  },
  notFound: {
    prose: 'No page lives at {path}.',
    title: 'Page not found',
    toHub: 'Back to the games'
  },
  pwa: {
    install: {
      action: 'Install',
      decline: 'Not now',
      text: 'Install Pastime: it opens full screen and works with no network.'
    }
  },
  settings: {
    backup: {
      cancel: 'Keep my data',
      confirm: 'Replace everything',
      damaged:
        'This file comes from Pastime but is damaged: nothing was replaced.',
      export: 'Export to a file',
      import: 'Import a file',
      notABackup: 'This file does not come from Pastime: nothing was replaced.',
      prose:
        'Games under way, best times and settings fit in one file: keep it, or open it on another device.',
      replace: 'Replace everything this device keeps with the file from {day}?',
      storageRefused: 'This device refused the write: nothing was replaced.',
      title: 'Your data',
      unreadable: 'The file could not be read.'
    },
    haptics: {
      label: 'Vibration',
      prose: 'A light tap on every move, on phones that vibrate.'
    },
    language: 'Language',
    languages: {
      en: 'English',
      fr: 'Français'
    },
    sound: {
      label: 'Sound',
      prose: 'Off until you turn it on.'
    },
    title: 'Settings'
  },
  shell: {
    colophon: {
      credit: 'Made by <author>{name}</author>',
      legal: 'Legal notice and privacy',
      source: 'Source code'
    }
  },
  theme: {
    dark: 'Dark',
    label: 'Theme',
    light: 'Light',
    system: 'Auto'
  }
})
