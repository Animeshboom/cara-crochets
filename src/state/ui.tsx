import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react'

interface UI { toast: (message: string) => void; cartOpen: boolean; setCartOpen: (open: boolean) => void }
const Ctx = createContext<UI | null>(null)

export function UIProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState('')
  const [cartOpen, setCartOpen] = useState(false)
  const timer = useRef(0)
  const toast = useCallback((m: string) => {
    window.clearTimeout(timer.current)
    setMessage(m)
    timer.current = window.setTimeout(() => setMessage(''), 2800)
  }, [])

  return (
    <Ctx.Provider value={{ toast, cartOpen, setCartOpen }}>
      {children}
      {/* The live region stays mounted so screen readers hear each message. */}
      <div role="status" className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4">
        {message && <p key={message} className="toast rounded-full bg-plum px-5 py-3 text-sm font-semibold text-white shadow-lg">{message}</p>}
      </div>
    </Ctx.Provider>
  )
}
export function useUI() {
  const ui = useContext(Ctx)
  if (!ui) throw new Error('UIProvider missing')
  return ui
}
