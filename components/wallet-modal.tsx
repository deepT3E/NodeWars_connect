"use client"

import { useState } from "react"
import { X, Wallet, ExternalLink, Check, Copy, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface WalletModalProps {
  onClose: () => void
  onConnect: (wallet: string, address: string) => void
}

const wallets = [
  {
    id: "phantom",
    name: "Phantom",
    icon: "👻",
    description: "The friendly Solana wallet",
    popular: true,
  },
  {
    id: "solflare",
    name: "Solflare",
    icon: "🌞",
    description: "Secure Solana wallet",
    popular: true,
  },
  {
    id: "backpack",
    name: "Backpack",
    icon: "🎒",
    description: "Multi-chain wallet",
    popular: false,
  },
  {
    id: "glow",
    name: "Glow",
    icon: "✨",
    description: "Simple & secure",
    popular: false,
  },
]

export default function WalletModal({ onClose, onConnect }: WalletModalProps) {
  const [connecting, setConnecting] = useState<string | null>(null)
  const [connected, setConnected] = useState(false)
  const [walletAddress, setWalletAddress] = useState("")
  const [selectedWallet, setSelectedWallet] = useState("")

  const handleConnect = async (walletId: string) => {
    setConnecting(walletId)
    setSelectedWallet(wallets.find((w) => w.id === walletId)?.name || "")

    // Simulate connection
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const fakeAddress = `${walletId.substring(0, 4)}...${Math.random().toString(36).substring(2, 8).toUpperCase()}`
    setWalletAddress(fakeAddress)
    setConnected(true)
    setConnecting(null)

    setTimeout(() => {
      onConnect(walletId, fakeAddress)
    }, 1500)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-md bg-card border border-border rounded-2xl overflow-hidden animate-in slide-in-from-bottom duration-300">
        {/* Header */}
        <div className="p-6 border-b border-border/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Wallet className="h-6 w-6 text-primary" />
                <div className="absolute inset-0 blur-md bg-primary/50" />
              </div>
              <h2 className="text-xl font-bold">Connect Wallet</h2>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-sm text-muted-foreground mt-2">Connect your Solana wallet to start trading meme coins</p>
        </div>

        {/* Content */}
        <div className="p-6">
          {!connected ? (
            <div className="space-y-3">
              {wallets.map((wallet) => (
                <button
                  key={wallet.id}
                  onClick={() => handleConnect(wallet.id)}
                  disabled={connecting !== null}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all ${
                    connecting === wallet.id
                      ? "border-primary bg-primary/10"
                      : "border-border/50 hover:border-primary/50 hover:bg-muted/50"
                  } disabled:opacity-50`}
                >
                  <span className="text-3xl">{wallet.icon}</span>
                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{wallet.name}</span>
                      {wallet.popular && (
                        <Badge variant="secondary" className="text-[10px]">
                          Popular
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{wallet.description}</p>
                  </div>
                  {connecting === wallet.id ? (
                    <Loader2 className="h-5 w-5 animate-spin text-primary" />
                  ) : (
                    <ExternalLink className="h-4 w-4 text-muted-foreground" />
                  )}
                </button>
              ))}
            </div>
          ) : (
            <div className="text-center py-6 space-y-4">
              <div className="relative inline-block">
                <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center">
                  <Check className="h-10 w-10 text-accent" />
                </div>
                <div className="absolute inset-0 blur-xl bg-accent/30 animate-pulse" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-accent">Connected!</h3>
                <p className="text-muted-foreground">{selectedWallet} wallet connected</p>
              </div>
              <div className="flex items-center justify-center gap-2 p-3 rounded-lg bg-muted/50">
                <span className="font-mono text-sm">{walletAddress}</span>
                <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                  <Copy className="h-3 w-3" />
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border/50 bg-muted/20">
          <p className="text-xs text-center text-muted-foreground">By connecting, you agree to our Terms of Service</p>
        </div>
      </div>
    </div>
  )
}
