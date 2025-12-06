"use client"

import { useState } from "react"
import { X, Copy, Check, MessageCircle, Send, Link } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Meme } from "@/lib/meme-data"
import { XIcon } from "@/components/icons/x-icon"

interface ShareModalProps {
  meme: Meme
  onClose: () => void
}

export default function ShareModal({ meme, onClose }: ShareModalProps) {
  const [copied, setCopied] = useState(false)

  const shareUrl = `https://memeoracle.sol/${meme.coin.symbol.toLowerCase()}`
  const shareText = `Check out $${meme.coin.symbol} on MemeOracle! Currently at $${meme.coin.price.toFixed(4)} with ${meme.coin.change24h >= 0 ? "+" : ""}${meme.coin.change24h.toFixed(2)}% change!`

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const shareOptions = [
    {
      name: "X",
      icon: <XIcon className="h-5 w-5" />,
      color: "bg-black hover:bg-black/80",
      action: () =>
        window.open(
          `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
        ),
    },
    {
      name: "Telegram",
      icon: <Send className="h-5 w-5" />,
      color: "bg-blue-500 hover:bg-blue-600",
      action: () =>
        window.open(`https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`),
    },
    {
      name: "Discord",
      icon: <MessageCircle className="h-5 w-5" />,
      color: "bg-indigo-600 hover:bg-indigo-700",
      action: () => {
        navigator.clipboard.writeText(`${shareText}\n${shareUrl}`)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      },
    },
  ]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-sm bg-card border border-border rounded-2xl overflow-hidden animate-in slide-in-from-bottom duration-300">
        {/* Header */}
        <div className="p-4 border-b border-border/50">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">Share ${meme.coin.symbol}</h2>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 space-y-4">
          {/* Coin Preview */}
          <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/50">
            <div className="w-12 h-12 rounded-full overflow-hidden bg-muted">
              <img src={meme.image || "/placeholder.svg"} alt={meme.coin.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <p className="font-semibold">{meme.coin.name}</p>
              <p className="text-sm text-muted-foreground font-mono">${meme.coin.price.toFixed(4)}</p>
            </div>
          </div>

          {/* Share Options */}
          <div className="grid grid-cols-3 gap-2">
            {shareOptions.map((option) => (
              <Button
                key={option.name}
                className={`flex flex-col items-center gap-2 h-auto py-4 ${option.color}`}
                onClick={option.action}
              >
                {option.icon}
                <span className="text-xs text-white">{option.name}</span>
              </Button>
            ))}
          </div>

          {/* Copy Link */}
          <div className="space-y-2">
            <label className="text-sm text-muted-foreground">Share link</label>
            <div className="flex gap-2">
              <div className="flex-1 flex items-center gap-2 p-2 rounded-lg bg-muted/50 border border-border/50 overflow-hidden">
                <Link className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                <span className="text-sm truncate">{shareUrl}</span>
              </div>
              <Button onClick={handleCopy} variant="outline" className="flex-shrink-0 bg-transparent">
                {copied ? <Check className="h-4 w-4 text-accent" /> : <Copy className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
