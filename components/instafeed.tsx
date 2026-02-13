// components/InstagramEmbed.js
import Script from "next/script";

export default function InstaFeed() {
  return (
    <div>
      <blockquote
        className="instagram-media"
        data-instgrm-captioned
        data-instgrm-permalink="https://www.instagram.com/p/DUlDk0LiPG_/?utm_source=ig_embed&utm_campaign=loading"
        data-instgrm-version="14"
        style={{
          background: "#FFF",
          border: 0,
          borderRadius: "3px",
          boxShadow: "0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15)",
          margin: "1px",
          maxWidth: "540px",
          minWidth: "326px",
          padding: 0,
          width: "99.375%",
        }}
      >
        <div style={{ padding: "16px" }}>
          <a
            href="https://www.instagram.com/p/DUlDk0LiPG_/?utm_source=ig_embed&utm_campaign=loading"
            style={{
              background: "#FFFFFF",
              lineHeight: 0,
              padding: "0 0",
              textAlign: "center",
              textDecoration: "none",
              width: "100%",
            }}
            target="_blank"
            rel="noreferrer"
          >
            {/* You can include placeholder divs here if needed */}
            <div style={{ padding: "19%" }}></div>
            <div style={{ color: "#3897f0", fontFamily: "Arial,sans-serif", fontSize: "14px", fontWeight: 550 }}>
              Прикажи ову објаву у апликацији Instagram
            </div>
          </a>
        </div>
      </blockquote>

      {/* Load Instagram script */}
      <Script
        src="https://www.instagram.com/embed.js"
        strategy="lazyOnload"
      />
    </div>
  );
}
