'use client'

import Script from 'next/script'
import { useRef, useState } from 'react'

const BOOKSY_URL = 'https://booksy.com/en-us/718895_naperville-stylish_makeup_19311_naperville'
const BOOKSY_ID  = '718895'

export default function Scheduler() {
  const widgetRef = useRef(null)
  const [status, setStatus] = useState('loading') // 'loading' | 'ready' | 'failed'

  function handleScriptLoad() {
    const start = Date.now()
    const poll = setInterval(() => {
      const el = widgetRef.current
      if (el && el.children.length > 0) {
        setStatus('ready')
        clearInterval(poll)
      } else if (Date.now() - start > 6000) {
        setStatus('failed')
        clearInterval(poll)
      }
    }, 200)
  }

  return (
    <section className="scheduler" id="scheduler">
      <Script
        id="booksy-widget-code"
        src="https://booksy.com/widget/code.js"
        strategy="lazyOnload"
        onLoad={handleScriptLoad}
        onError={() => setStatus('failed')}
      />

      <div className="inner section-center">
        <p className="section-label">Book Online</p>
        <h2 className="section-title">Schedule Your Appointment</h2>
        <p className="section-sub">
          Pick your service and a time that works for you — powered by Booksy.
        </p>

        {/* Widget — class name must stay exactly "booksy-widget" */}
        <div
          ref={widgetRef}
          className="booksy-widget"
          data-id={BOOKSY_ID}
          data-country="us"
          data-lang="en-US"
        />

        {status === 'loading' && (
          <div className="booksy-loading">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Loading scheduler…
          </div>
        )}

        <p className="booksy-or-link">
          Or{' '}
          <a href={BOOKSY_URL} target="_blank" rel="noopener noreferrer">
            book directly on Booksy.com
          </a>
        </p>
      </div>
    </section>
  )
}
