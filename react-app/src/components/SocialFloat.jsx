import React from 'react'
import './SocialFloat.css'

const SocialFloat = () => {
  const items = [
    { name: 'Twitter', href: 'https://twitter.com', key: 'twitter' },
    { name: 'Facebook', href: 'https://facebook.com', key: 'facebook' },
    { name: 'Instagram', href: 'https://instagram.com', key: 'instagram' }
  ]

  return (
    <div className="social-float" aria-hidden={false}>
      <div className="follow-pill">Follow Us</div>
      {items.map(item => (
        <a
          key={item.key}
          className={`social-btn ${item.key}`}
          href={item.href}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={`Follow on ${item.name}`}
        >
          <span className="icon" aria-hidden="true">
            {item.key === 'twitter' && (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 22.43.36a9 9 0 0 1-2.86 1.1A4.52 4.52 0 0 0 16.5 0c-2.5 0-4.5 2.24-4.5 5 0 .39.04.77.13 1.14A12.8 12.8 0 0 1 1.64 1.15a4.8 4.8 0 0 0-.61 2.52c0 1.74.86 3.28 2.17 4.18A4.47 4.47 0 0 1 .96 7v.06c0 2.32 1.63 4.26 3.8 4.7a4.5 4.5 0 0 1-2 .08 4.5 4.5 0 0 0 4.2 3.11A9.05 9.05 0 0 1 0 19.54a12.7 12.7 0 0 0 6.92 2.03c8.28 0 12.82-7.1 12.82-13.26 0-.2 0-.39-.02-.58A9.22 9.22 0 0 0 23 3z" />
              </svg>
            )}
            {item.key === 'facebook' && (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 12.07C22 6.48 17.52 2 11.93 2S2 6.48 2 12.07c0 4.99 3.66 9.13 8.44 9.93v-7.03H8.1v-2.9h2.34V9.41c0-2.32 1.38-3.6 3.5-3.6" />
              </svg>
            )}
            {item.key === 'instagram' && (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.5" />
              </svg>
            )}
          </span>
          <span className="label">{item.key === 'twitter' ? '🐦 Twitter' : item.key === 'facebook' ? '📘 Facebook' : '📸 Instagram'}</span>
        </a>
      ))}
    </div>
  )
}

export default SocialFloat
