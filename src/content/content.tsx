import { createRoot, Root } from 'react-dom/client'
import { Agentation } from 'agentation'

const STORAGE_KEY = 'agentation_enabled'
const CONTAINER_ID = 'agentation-extension-root'

let root: Root | null = null

function mount() {
  if (document.getElementById(CONTAINER_ID)) {
    return
  }

  const container = document.createElement('div')
  container.id = CONTAINER_ID

  document.body.appendChild(container)
  root = createRoot(container)
  root.render(<Agentation />)
}

function unmount() {
  if (root) {
    root.unmount()
    root = null
  }

  const container = document.getElementById(CONTAINER_ID)
  if (container) {
    container.remove()
  }
}

function syncState(enabled: boolean) {
  if (enabled) {
    mount()
  } else {
    unmount()
  }
}

chrome.storage.local.get(STORAGE_KEY, (result) => {
  syncState(result[STORAGE_KEY] === true)
})

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === 'local' && changes[STORAGE_KEY]) {
    syncState(changes[STORAGE_KEY].newValue === true)
  }
})
