import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Simple Forest: soft moss by day, deep woods by night.
const { theme, problems } = makeColors({
  label: 'Simple Forest',
  roles: { accent: '#2f7a4f', danger: '#b3412f', success: '#4e8a3a', warning: '#a8741a', pro: '#6a5294' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#e6ede2',
        'surface-1': '#eef3ea',
        'surface-2': '#f6f9f3',
        'text-primary': '#1d2a20',
        'text-secondary': '#3f5243',
        'text-muted': '#56685a',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#141c16',
        'surface-1': '#1b241d',
        'surface-2': '#222c24',
        'surface-3': '#29342b',
        'text-primary': '#e4efe5',
        'text-secondary': '#c0d0c3',
        'text-muted': '#9db2a1',
      },
    },
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) $.ui.toast(unpainted)

    const set = await $.theme.set(LOOK)
    if (!set.isDrawn) $.ui.status(set.reason)

    return next(e)
  })
}
