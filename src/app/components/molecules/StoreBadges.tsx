interface StoreBadgesProps {
  appStore?: string
  playStore?: string
  title: string
}

function AppleLogo() {
  return (
    <svg viewBox="0 0 384 512" aria-hidden="true" className="st-store-icon">
      <path
        fill="currentColor"
        d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"
      />
    </svg>
  )
}

function PlayLogo() {
  return (
    <svg viewBox="0 0 48 52" aria-hidden="true" className="st-store-icon">
      <path fill="#00A0FF" d="M1.6 1.2C1 1.9.7 2.9.7 4.2v43.6c0 1.3.3 2.3.9 3L26 26.4v-.8z" />
      <path fill="#FFD500" d="M34.1 34.6 26 26.4v-.8l8.1-8.2 9.8 5.6c2.8 1.6 2.8 4.2 0 5.8z" />
      <path fill="#FF3A44" d="M34.3 34.5 26 26 1.6 50.8c.9 1 2.4 1.1 4.1.1z" />
      <path fill="#00F076" d="M34.3 17.5 5.7 1.1C4 .1 2.5.2 1.6 1.2L26 26z" />
    </svg>
  )
}

/** Official-style "Download on the App Store" and "Get it on Google Play" buttons. */
export default function StoreBadges({ appStore, playStore, title }: StoreBadgesProps) {
  if (!appStore && !playStore) return null

  return (
    <div className="st-stores">
      {appStore && (
        <a
          href={appStore}
          target="_blank"
          rel="noopener noreferrer"
          className="st-store"
          aria-label={`Download ${title} on the App Store (opens in a new tab)`}
        >
          <AppleLogo />
          <span className="st-store-text">
            <small>Download on the</small>
            <strong>App Store</strong>
          </span>
        </a>
      )}
      {playStore && (
        <a
          href={playStore}
          target="_blank"
          rel="noopener noreferrer"
          className="st-store"
          aria-label={`Get ${title} on Google Play (opens in a new tab)`}
        >
          <PlayLogo />
          <span className="st-store-text">
            <small>GET IT ON</small>
            <strong>Google Play</strong>
          </span>
        </a>
      )}
    </div>
  )
}
