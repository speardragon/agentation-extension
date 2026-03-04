import { useEffect, useState } from 'react'

const STORAGE_KEY = 'agentation_enabled'

export function Popup() {
  const [enabled, setEnabled] = useState(false)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    chrome.storage.local.get(STORAGE_KEY, (result) => {
      setEnabled(result[STORAGE_KEY] === true)
      setLoaded(true)
    })
  }, [])

  const handleToggle = () => {
    const next = !enabled
    setEnabled(next)
    chrome.storage.local.set({ [STORAGE_KEY]: next })
  }

  if (!loaded) {
    return null
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.logoRow}>
          <div style={styles.logo}>A</div>
          <span style={styles.title}>Agentation</span>
        </div>
      </div>

      <div style={styles.toggleRow}>
        <span style={styles.label}>
          {enabled ? 'Active' : 'Inactive'}
        </span>
        <button
          onClick={handleToggle}
          style={{
            ...styles.toggle,
            backgroundColor: enabled ? '#6366F1' : '#3f3f46',
          }}
          aria-label={`Toggle Agentation ${enabled ? 'off' : 'on'}`}
        >
          <div
            style={{
              ...styles.toggleKnob,
              transform: enabled ? 'translateX(20px)' : 'translateX(0)',
            }}
          />
        </button>
      </div>

      <p style={styles.hint}>
        {enabled
          ? 'Agentation is running on this page.'
          : 'Click the toggle to activate Agentation.'}
      </p>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    padding: '16px',
  },
  header: {
    marginBottom: '16px',
  },
  logoRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  logo: {
    width: '32px',
    height: '32px',
    borderRadius: '8px',
    backgroundColor: '#6366F1',
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 700,
    fontSize: '18px',
  },
  title: {
    fontSize: '16px',
    fontWeight: 600,
  },
  toggleRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 0',
    borderTop: '1px solid #27272a',
    borderBottom: '1px solid #27272a',
  },
  label: {
    fontSize: '14px',
    fontWeight: 500,
  },
  toggle: {
    width: '44px',
    height: '24px',
    borderRadius: '12px',
    border: 'none',
    cursor: 'pointer',
    padding: '2px',
    position: 'relative' as const,
    transition: 'background-color 0.2s',
  },
  toggleKnob: {
    width: '20px',
    height: '20px',
    borderRadius: '50%',
    backgroundColor: '#fff',
    transition: 'transform 0.2s',
  },
  hint: {
    fontSize: '12px',
    color: '#a1a1aa',
    marginTop: '12px',
    lineHeight: '1.4',
  },
}
