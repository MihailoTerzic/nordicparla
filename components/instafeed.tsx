'use client'

import Script from 'next/script'

export default function InstaFeed() {
  return (
    <>
      {/* Mirror.app iframe */}
      <iframe
        src="https://app.mirror-app.com/feed-instagram/cba1c6bf-f77f-400c-9ea9-216ed651802a/preview"
        style={{ width: '100%', border: 'none', overflow: 'hidden' }}
        scrolling="no"
        onLoad={(e) => {
          // Optional: you can run iframe setup here if needed
          if (typeof window !== 'undefined' && window.iFrameSetup) {
            window.iFrameSetup(e.currentTarget)
          }
        }}
      />

      {/* Mirror.app iframe-bridge script */}
      <Script
        src="https://cdn.jsdelivr.net/npm/@mirrorapp/iframe-bridge@latest/dist/index.umd.js"
        strategy="afterInteractive"
      />
    </>
  )
}
