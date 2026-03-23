import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider, createStore } from 'jotai'
import { queryClient, queryClientAtom } from '@startline/shared'
import './index.css'
import './themes.css'
import App from './App'

// ─── Jotai Store Setup ───
// Create a store and initialize queryClientAtom so all atomWithQuery atoms
// use our configured QueryClient. This replaces <QueryClientProvider>.

const store = createStore()
store.set(queryClientAtom, queryClient)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)
