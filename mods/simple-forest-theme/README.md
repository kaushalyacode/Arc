# Simple Forest Theme

A minimal sample Claude mod. When a session starts it sets a calm forest-green theme in the Claude desktop and mobile apps: soft moss surfaces in light mode and deep woods in dark mode, with green accents. It is one small hooks module (`hooks/register.ts`) that calls `$.theme.set` once, so it is a good starting point for your own theme: copy it and change the colors.
