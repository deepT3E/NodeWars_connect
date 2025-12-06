"use client"

import { Copy, Check, Share2, Zap, TrendingUp, ExternalLink } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Meme } from "@/lib/meme-data"

interface MemeCreatedModalProps {
  meme: Meme
  onClose: () => void
  onShare: () => void
  onTrade: () => void
}

export default function MemeCreatedModal({ meme, onClose, onShare, onTrade }: MemeCreatedModalProps) {
  const [copied, setCopied] = useState(false)

  const handleCopySymbol = () => {
    navigator.clipboard.writeText(meme.coin.symbol)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-md bg-card border border-border rounded-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        {/* Confetti effect placeholder */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 rounded-full animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                backgroundColor: ["#ec4899", "#06b6d4", "#22c55e", "#eab308"][Math.floor(Math.random() * 4)],
                animationDelay: `${Math.random() * 2}s`,
              }}
            />
          ))}
        </div>

        {/* Header */}
        <div className="relative p-6 text-center border-b border-border/50 bg-gradient-to-b from-primary/20 to-transparent">
          <div className="relative inline-block mb-4">
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-primary shadow-lg shadow-primary/30">
              <img src={meme.image || "/placeholder.svg"} alt={meme.coin.name} className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-accent flex items-center justify-center shadow-lg">
              <Check className="h-5 w-5 text-accent-foreground" />
            </div>
          </div>
          <Badge className="bg-accent text-accent-foreground mb-2">Meme Coin Created!</Badge>
          <h2 className="text-2xl font-bold">{meme.coin.name}</h2>
          <p className="text-lg text-primary font-mono">${meme.coin.symbol}</p>
        </div>

        {/* Stats */}
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-muted/50 border border-border/50 text-center">
              <p className="text-xs text-muted-foreground mb-1">Initial Price</p>
              <p className="font-bold font-mono text-lg">${meme.coin.price.toFixed(4)}</p>
            </div>
            <div className="p-3 rounded-xl bg-muted/50 border border-border/50 text-center">
              <p className="text-xs text-muted-foreground mb-1">Popularity</p>
              <p className="font-bold font-mono text-lg">{meme.coin.popularityScore.toFixed(0)}</p>
            </div>
            <div className="p-3 rounded-xl bg-muted/50 border border-border/50 text-center">
              <p className="text-xs text-muted-foreground mb-1">Market Cap</p>
              <p className="font-bold font-mono text-lg">${(meme.coin.marketCap / 1000000).toFixed(2)}M</p>
            </div>
            <div className="p-3 rounded-xl bg-muted/50 border border-border/50 text-center">
              <p className="text-xs text-muted-foreground mb-1">Status</p>
              <div className="flex items-center justify-center gap-1 text-accent">
                <TrendingUp className="h-4 w-4" />
                <span className="font-bold">Live</span>
              </div>
            </div>
          </div>

          {/* Token Address */}
          <div className="p-3 rounded-xl bg-muted/30 border border-border/50">
            <p className="text-xs text-muted-foreground mb-2">Token Address</p>
            <div className="flex items-center gap-2">
              <code className="flex-1 text-sm font-mono truncate">
                {`So1ana${meme.id.toString().padStart(4, "0")}...${meme.coin.symbol}meme`}
              </code>
              <Button variant="ghost" size="sm" onClick={handleCopySymbol}>
                {copied ? <Check className="h-4 w-4 text-accent" /> : <Copy className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-2">
            <Button className="w-full bg-primary hover:bg-primary/80" size="lg" onClick={onTrade}>
              <Zap className="h-4 w-4 mr-2" />
              Start Trading
            </Button>
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1 bg-transparent" onClick={onShare}>
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
              <Button variant="outline" className="flex-1 bg-transparent" onClick={onClose}>
                <ExternalLink className="h-4 w-4 mr-2" />
                View Coin
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
