import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImage from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div id="center">
        <div className="hero">
          <img src={heroImage} className="base" alt="Hero" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <h1>Hello Vite + React!</h1>
        <button className="counter" onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>

      <div id="next-steps">
        <div id="docs">
          <svg className="icon" aria-hidden="true">
            <use href="/icons.svg#documentation-icon" />
          </svg>
          <h2>Documentation</h2>
          <p>
            Vite and React each have extensive documentation. Start here:
          </p>
          <ul>
            <li>
              <a href="https://vite.dev" target="_blank" rel="noreferrer">
                <svg className="logo" aria-hidden="true">
                  <use href="/icons.svg#documentation-icon" />
                </svg>
                Vite Docs
              </a>
            </li>
            <li>
              <a href="https://react.dev" target="_blank" rel="noreferrer">
                <svg className="logo" aria-hidden="true">
                  <use href="/icons.svg#documentation-icon" />
                </svg>
                React Docs
              </a>
            </li>
          </ul>
        </div>

        <div id="social">
          <svg className="icon" aria-hidden="true">
            <use href="/icons.svg#social-icon" />
          </svg>
          <h2>Community</h2>
          <p>
            Got stuck? Ask in the community!
          </p>
          <ul>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank" rel="noreferrer">
                <svg className="button-icon" aria-hidden="true">
                  <use href="/icons.svg#bluesky-icon" />
                </svg>
                Bluesky
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev" target="_blank" rel="noreferrer">
                <svg className="button-icon" aria-hidden="true">
                  <use href="/icons.svg#discord-icon" />
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank" rel="noreferrer">
                <svg className="button-icon" aria-hidden="true">
                  <use href="/icons.svg#github-icon" />
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank" rel="noreferrer">
                <svg className="button-icon" aria-hidden="true">
                  <use href="/icons.svg#x-icon" />
                </svg>
                X / Twitter
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div id="spacer">
        <div className="ticks" />
      </div>
    </>
  )
}

export default App
