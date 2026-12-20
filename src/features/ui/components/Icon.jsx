const glyphs = {
  snow: (
    <>
      <path d="M12 3v18" />
      <path d="M4.2 7.5l15.6 9" />
      <path d="M4.2 16.5l15.6-9" />
      <path d="M9.5 4.8L12 3l2.5 1.8" />
      <path d="M9.5 19.2L12 21l2.5-1.8" />
    </>
  ),
  rotate: (
    <>
      <path d="M20.5 12a8.5 8.5 0 1 1-2.5-6" />
      <path d="M20.5 3.5v5h-5" />
    </>
  ),
  glow: (
    <>
      <path d="M12 4l1.7 4.6L18.3 10l-4.6 1.7L12 16.3l-1.7-4.6L5.7 10l4.6-1.4z" />
      <path d="M18.5 16.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z" />
    </>
  ),
  shake: (
    <>
      <rect x="8" y="3" width="8" height="18" rx="2.2" />
      <path d="M4.5 8.5v7" />
      <path d="M19.5 8.5v7" />
      <path d="M2.4 10.5v3" />
      <path d="M21.6 10.5v3" />
    </>
  ),
  message: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2.4" />
      <path d="M3.6 7.4l8.4 5.6 8.4-5.6" />
    </>
  ),
  music: (
    <>
      <path d="M9 18V5l10-2v13" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="17" cy="16" r="2" />
    </>
  ),
  home: (
    <>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5.5 9.8V21h13V9.8" />
      <path d="M10 21v-5h4v5" />
    </>
  ),
}

export default function Icon({ name, size = 18 }) {
  const glyph = glyphs[name]
  if (!glyph) return null

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {glyph}
    </svg>
  )
}
