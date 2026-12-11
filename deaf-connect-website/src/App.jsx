import './App.css'

export default function App() {
  return (
    <main style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      background: '#090b12',
      color: '#f4f6fb',
      fontFamily: 'system-ui, -apple-system, sans-serif',
    }}>
      <section style={{
        maxWidth: '640px',
        width: '100%',
        padding: '2.5rem',
        borderRadius: '20px',
        background: '#111524',
        border: '1px solid rgba(255,255,255,0.08)',
        textAlign: 'center',
      }}>
        <p style={{
          fontSize: '0.8rem',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: '#7c8cff',
          marginBottom: '0.75rem',
          fontWeight: 600,
        }}>
          Deaf Connect AI · Workspace Scaffold
        </p>
        <h1 style={{ fontSize: '2rem', margin: '0 0 1rem', lineHeight: 1.2 }}>
          Sign Language Communication Platform
        </h1>
        <p style={{ color: '#a5b0cc', lineHeight: 1.65, margin: '0 0 2rem' }}>
          The active Deaf Connect AI showcase and interactive studio are served from
          the repository root <code>index.html</code> and deployed at{' '}
          <a
            href="https://deaf-connect-ai-website.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#7c8cff' }}
          >
            deaf-connect-ai-website.vercel.app
          </a>.
        </p>
        <div style={{ display: 'flex', gap: '0.85rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a
            href="https://deaf-connect-ai-website.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: '0.75rem 1.4rem',
              borderRadius: '999px',
              background: '#5b6cff',
              color: '#ffffff',
              textDecoration: 'none',
              fontWeight: 600,
            }}
          >
            Open Live Showcase
          </a>
          <a
            href="https://github.com/AhmedAI-Engineer/Deaf-Connect"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: '0.75rem 1.4rem',
              borderRadius: '999px',
              border: '1px solid rgba(255,255,255,0.18)',
              color: '#f4f6fb',
              textDecoration: 'none',
              fontWeight: 500,
            }}
          >
            Deaf-Connect (ML &amp; Streamlit)
          </a>
          <a
            href="https://github.com/AhmedAI-Engineer/Deaf-Connect-AI-FastAPI"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: '0.75rem 1.4rem',
              borderRadius: '999px',
              border: '1px solid rgba(255,255,255,0.18)',
              color: '#f4f6fb',
              textDecoration: 'none',
              fontWeight: 500,
            }}
          >
            Deaf-Connect-AI-FastAPI
          </a>
        </div>
      </section>
    </main>
  )
}
