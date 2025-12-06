"use client"

import { useEffect, useState } from "react"
import { X, Zap, Check, Loader2, Coins, TrendingUp, Hash, FileCode } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Meme } from "@/lib/meme-data"

interface TokenizeModalProps {
  meme: Meme
  onClose: () => void
}

export default function TokenizeModal({ meme, onClose }: TokenizeModalProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [isComplete, setIsComplete] = useState(false)

  const steps = [
    { icon: Zap, label: "Detecting meme...", description: "Scanning meme data across platforms" },
    { icon: TrendingUp, label: "Analyzing popularity...", description: "Calculating trend velocity and reach" },
    { icon: Hash, label: "Generating token name...", description: `Creating symbol: $${meme.coin.symbol}` },
    { icon: Coins, label: "Minting token...", description: "Deploying to Solana blockchain" },
    { icon: FileCode, label: "Finalizing metadata...", description: "Storing token information on-chain" },
    { icon: Check, label: "Success!", description: "Your meme coin is ready!" },
  ]

  useEffect(() => {
    if (currentStep < steps.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStep((prev) => prev + 1)
      }, 1200)
      return () => clearTimeout(timer)
    } else {
      setIsComplete(true)
    }
  }, [currentStep, steps.length])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-lg max-h-[90vh] bg-card border border-border rounded-2xl overflow-hidden animate-in fade-in zoom-in duration-300 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border shrink-0">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Zap className="h-5 w-5 text-primary" />
            Tokenizing Meme
          </h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto flex-1">
          {/* Meme Preview */}
          <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/50 mb-4">
            <img
              src={meme.image || "/placeholder.svg"}
              alt={meme.name}
              className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg object-cover shrink-0"
            />
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold truncate text-sm sm:text-base">{meme.name}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground">${meme.coin.symbol}</p>
            </div>
          </div>

          <div className="space-y-2">
            {steps.map((step, index) => {
              const Icon = step.icon
              const isActive = index === currentStep
              const isDone = index < currentStep

              return (
                <div
                  key={step.label}
                  className={`flex items-center gap-2 sm:gap-3 p-2 sm:p-3 rounded-lg transition-all duration-300 ${
                    isDone ? "bg-accent/20" : isActive ? "bg-primary/20 glow-border-pink" : "opacity-50"
                  }`}
                >
                  <div
                    className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shrink-0 ${
                      isDone
                        ? "bg-accent text-accent-foreground"
                        : isActive
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {isDone ? (
                      <Check className="h-4 w-4 sm:h-5 sm:w-5" />
                    ) : isActive ? (
                      <Loader2 className="h-4 w-4 sm:h-5 sm:w-5 animate-spin" />
                    ) : (
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p
                      className={`font-medium text-sm sm:text-base truncate ${isDone || isActive ? "text-foreground" : "text-muted-foreground"}`}
                    >
                      {step.label}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">{step.description}</p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Success State */}
          {isComplete && (
            <div className="mt-4 p-3 sm:p-4 rounded-xl bg-accent/20 border border-accent/50 animate-in fade-in duration-500">
              <div className="text-center space-y-2 sm:space-y-3">
                <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-accent text-accent-foreground">
                  <Check className="h-6 w-6 sm:h-8 sm:w-8" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-accent">Meme Coin Created!</h3>
                <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm">
                  <div className="p-2 rounded bg-background/50">
                    <p className="text-muted-foreground">Symbol</p>
                    <p className="font-mono font-bold">${meme.coin.symbol}</p>
                  </div>
                  <div className="p-2 rounded bg-background/50">
                    <p className="text-muted-foreground">Price</p>
                    <p className="font-mono font-bold">${meme.coin.price.toFixed(4)}</p>
                  </div>
                  <div className="p-2 rounded bg-background/50">
                    <p className="text-muted-foreground">Market Cap</p>
                    <p className="font-mono font-bold">${(meme.coin.marketCap / 1000000).toFixed(2)}M</p>
                  </div>
                  <div className="p-2 rounded bg-background/50">
                    <p className="text-muted-foreground">Popularity</p>
                    <p className="font-mono font-bold">{meme.coin.popularityScore.toFixed(0)}</p>
                  </div>
                </div>
                <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/80" onClick={onClose}>
                  View in Market
                </Button>
              </div>
            </div>
          )}

          {/* Progress Bar */}
          <div className="mt-4 h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
