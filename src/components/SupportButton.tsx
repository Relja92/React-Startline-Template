import { useState } from 'react'
import { Modal } from './ui'

const wallets = [
  { network: 'Solana', address: 'ECCmyhQFJJLgeuaTVFEaQyFped3BaKpTsAkUQmrbsy6N', color: '#9945FF' },
  { network: 'Ethereum', address: '0xd280694E21A51359a1255caB9f14c579D78C24B9', color: '#627EEA' },
  { network: 'Bitcoin', address: 'bc1q6umhdvl5a44pn8yjlk5wggk940t4hfevxnu0c3', color: '#F7931A' },
  { network: 'Base', address: '0xd280694E21A51359a1255caB9f14c579D78C24B9', color: '#0052FF' },
  { network: 'Sui', address: '0x558073b2964e71515d165601b3ccd50524b5bb528749dfc430aa2358ca0c0ae9', color: '#4DA2FF' },
  { network: 'Polygon', address: '0xd280694E21A51359a1255caB9f14c579D78C24B9', color: '#8247E5' },
]

export function SupportButton() {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState<string | null>(null)

  const copyAddress = (network: string, address: string) => {
    navigator.clipboard.writeText(address)
    setCopied(network)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <>
      {/* Floating button — bottom-left */}
      <div className="fixed bottom-5 left-5 z-(--z-sticky) flex flex-col items-center gap-1.5">
        <button
          onClick={() => setOpen(true)}
          className="bg-(--color-bg)/95 backdrop-blur-sm border border-border hover:border-error/40 shadow-(--shadow-md) hover:shadow-(--shadow-lg) rounded-(--radius-pill) px-3.5 py-1.5 text-(length:--font-size-micro) font-semibold text-secondary hover:text-error transition-all duration-(--duration-moderate) whitespace-nowrap flex items-center gap-1.5 cursor-pointer"
        >
          Buy devs a coffee
        </button>
        <button
          onClick={() => setOpen(true)}
          aria-label="Support the project"
          className="w-10 h-10 rounded-full bg-error/90 hover:bg-error text-white shadow-(--shadow-lg) hover:shadow-(--shadow-xl) flex items-center justify-center transition-all duration-(--duration-moderate) hover:scale-110 hover:-translate-y-0.5"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </button>
      </div>

      {/* Modal */}
      <Modal open={open} onClose={() => setOpen(false)} title="Support Startline" description="If this project saved you time, consider a donation. Completely optional — Startline is free forever.">
        <div className="space-y-2">
          {wallets.map((w) => (
            <button
              key={w.network}
              onClick={() => copyAddress(w.network, w.address)}
              className="w-full flex items-center gap-3 px-(--space-3) py-(--space-2-5) rounded-(--radius-inner) border border-border hover:border-brand hover:bg-brand-soft/30 transition-all duration-(--duration-default) text-left group"
            >
              {/* Network dot */}
              <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: w.color }} />

              {/* Network + address */}
              <div className="flex-1 min-w-0">
                <div className="text-(length:--font-size-small) font-semibold text-primary">{w.network}</div>
                <div className="text-(length:--font-size-micro) text-muted font-mono truncate">{w.address}</div>
              </div>

              {/* Copy indicator */}
              <span className="text-(length:--font-size-micro) text-muted group-hover:text-brand flex-shrink-0 transition-colors">
                {copied === w.network ? (
                  <span className="text-success font-medium">Copied!</span>
                ) : (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                    <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
                  </svg>
                )}
              </span>
            </button>
          ))}
        </div>
      </Modal>
    </>
  )
}
