"use client"

import { useEffect, useState } from "react"
import { Scan, TrendingUp, TrendingDown, Minus, Zap } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Meme } from "@/lib/meme-data"
import MiniChart from "./mini-chart"

interface MemeTrendScannerProps {
  memes: Meme[]
  onTokenize: (meme: Meme) => void
  onViewCoin: (meme: Meme) => void
}

export default function MemeTrendScanner({ memes, onTokenize, onViewCoin }: MemeTrendScannerProps) {
  const [scanProgress, setScanProgress] = useState(0)
  const [isScanning, setIsScanning] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          setIsScanning(false)
          setTimeout(() => {
            setIsScanning(true)
            setScanProgress(0)
          }, 1000)
          return 100
        }
        return prev + 2
      })
    }, 100)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Scan className={`h-6 w-6 text-secondary ${isScanning ? "animate-spin" : ""}`} />
              <div className="absolute inset-0 blur-sm bg-secondary/50 rounded-full" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Meme Trend Scanner</h2>
              <p className="text-muted-foreground text-sm">Live feed • Auto-updating</p>
            </div>
          </div>

          {/* Scan Progress */}
          <div className="hidden md:flex items-center gap-3">
            <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-100"
                style={{ width: `${scanProgress}%` }}
              />
            </div>
            <span className="text-sm font-mono text-muted-foreground">{isScanning ? "Scanning..." : "Complete"}</span>
          </div>
        </div>

        {/* Meme Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {memes.map((meme, index) => (
            <MemeCard key={meme.id} meme={meme} onTokenize={onTokenize} onViewCoin={onViewCoin} delay={index * 0.1} />
          ))}
        </div>
      </div>
    </section>
  )
}

function MemeCard({
  meme,
  onTokenize,
  onViewCoin,
  delay,
}: {
  meme: Meme
  onTokenize: (meme: Meme) => void
  onViewCoin: (meme: Meme) => void
  delay: number
}) {
  const [isNew, setIsNew] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsNew(false), 2000)
    return () => clearTimeout(timer)
  }, [meme.id])

  const TrendIcon = meme.trend === "rising" ? TrendingUp : meme.trend === "dropping" ? TrendingDown : Minus
  const trendColor =
    meme.trend === "rising" ? "text-accent" : meme.trend === "dropping" ? "text-destructive" : "text-muted-foreground"

  const categoryEmoji = {
    hot: "🔥",
    viral: "🚀",
    trending: "📈",
    cooling: "❄️",
    dead: "💀",
  }

  return (
    <Card
      className={`group relative overflow-hidden bg-card/50 border-border/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 ${isNew ? "animate-pulse glow-border-cyan" : ""}`}
      style={{ animationDelay: `${delay}s` }}
    >
      {/* New Badge */}
      {isNew && (
        <div className="absolute top-2 right-2 z-10">
          <Badge className="bg-accent text-accent-foreground animate-bounce">NEW</Badge>
        </div>
      )}

      {/* Origin Badge */}
      <Badge variant="outline" className="absolute top-2 left-2 z-10 bg-background/80 backdrop-blur-sm">
        {meme.origin}
      </Badge>

      {/* Meme Image */}
      <div className="aspect-video relative overflow-hidden bg-muted">
        <img
          src={meme.image || "/placeholder.svg"}
          alt={meme.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />

        {/* Category Badge */}
        <div className="absolute bottom-2 left-2">
          <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm">
            {categoryEmoji[meme.category]} {meme.category.charAt(0).toUpperCase() + meme.category.slice(1)}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-semibold line-clamp-1">{meme.name}</h3>
            <p className="text-sm text-muted-foreground">{meme.hashtag}</p>
          </div>
          <div className={`flex items-center gap-1 ${trendColor}`}>
            <TrendIcon className="h-4 w-4" />
            <span className="text-xs font-medium uppercase">{meme.trend}</span>
          </div>
        </div>

        <p className="text-sm text-muted-foreground line-clamp-2">{meme.description}</p>

        {/* Metrics */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="flex items-center gap-1">
            <span className="text-muted-foreground">Reposts:</span>
            <span className="font-mono">{(meme.metrics.reposts / 1000).toFixed(1)}K</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-muted-foreground">Shares:</span>
            <span className="font-mono">{(meme.metrics.shares / 1000).toFixed(1)}K</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-muted-foreground">Hashtags:</span>
            <span className="font-mono">{(meme.metrics.hashtagMentions / 1000).toFixed(0)}K</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-muted-foreground">Velocity:</span>
            <span className={`font-mono ${trendColor}`}>{meme.metrics.trendVelocity.toFixed(0)}</span>
          </div>
        </div>

        {/* Coin Preview */}
        <div className="flex items-center justify-between p-2 rounded-lg bg-muted/50 border border-border/50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
              <span className="text-xs font-bold text-primary">{meme.coin.symbol.substring(0, 2)}</span>
            </div>
            <div>
              <p className="text-xs font-medium">${meme.coin.symbol}</p>
              <p className="text-xs text-muted-foreground font-mono">${meme.coin.price.toFixed(4)}</p>
            </div>
          </div>
          <div className="w-16 h-8">
            <MiniChart data={meme.coin.priceHistory} positive={meme.coin.change24h >= 0} />
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            className="flex-1 border-border/50 hover:border-primary hover:bg-primary/10 bg-transparent"
            onClick={() => onViewCoin(meme)}
          >
            View Coin
          </Button>
          <Button size="sm" className="flex-1 bg-primary hover:bg-primary/80" onClick={() => onTokenize(meme)}>
            <Zap className="h-3 w-3 mr-1" />
            Tokenize
          </Button>
        </div>
      </div>
    </Card>
  )
}
