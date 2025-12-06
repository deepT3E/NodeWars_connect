"use client"

import { useState } from "react"
import { X, Share2, TrendingUp, TrendingDown, Clock, Hash, Globe, Sparkles, Copy, Check, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Meme } from "@/lib/meme-data"
import MiniChart from "./mini-chart"

interface CoinDetailModalProps {
  meme: Meme
  onClose: () => void
  onShare: () => void
  onTrade: () => void
}

export default function CoinDetailModal({ meme, onClose, onShare, onTrade }: CoinDetailModalProps) {
  const [copied, setCopied] = useState(false)

  const isPositive = meme.coin.change24h >= 0
  const TrendIcon = isPositive ? TrendingUp : TrendingDown
  const trendColor = isPositive ? "text-accent" : "text-destructive"

  const handleCopySymbol = () => {
    navigator.clipboard.writeText(meme.coin.symbol)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-card border border-border rounded-2xl animate-in slide-in-from-bottom duration-300">
        {/* Header Image */}
        <div className="relative h-48 overflow-hidden">
          <img src={meme.image || "/placeholder.svg"} alt={meme.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />

          {/* Close Button */}
          <Button
            variant="ghost"
            size="sm"
            className="absolute top-4 right-4 bg-background/50 backdrop-blur-sm"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </Button>

          {/* Badges */}
          <div className="absolute top-4 left-4 flex gap-2">
            <Badge className="bg-background/80 backdrop-blur-sm">{meme.origin}</Badge>
            <Badge
              className={`${
                meme.category === "hot" || meme.category === "viral"
                  ? "bg-primary/80"
                  : meme.category === "dead"
                    ? "bg-muted"
                    : "bg-secondary/80"
              } backdrop-blur-sm`}
            >
              {meme.category.charAt(0).toUpperCase() + meme.category.slice(1)}
            </Badge>
          </div>

          {/* Coin Info Overlay */}
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-end justify-between">
              <div>
                <h2 className="text-2xl font-bold">{meme.coin.name}</h2>
                <p className="text-lg text-primary font-mono">${meme.coin.symbol}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold font-mono">${meme.coin.price.toFixed(4)}</p>
                <div className={`flex items-center justify-end gap-1 ${trendColor}`}>
                  <TrendIcon className="h-4 w-4" />
                  <span className="font-mono">
                    {isPositive ? "+" : ""}
                    {meme.coin.change24h.toFixed(2)}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <Button className="w-full bg-accent hover:bg-accent/80 text-accent-foreground" size="lg" onClick={onTrade}>
            <Zap className="h-5 w-5 mr-2" />
            Trade ${meme.coin.symbol}
          </Button>

          {/* Chart */}
          <div className="h-32 w-full rounded-xl bg-muted/50 p-4">
            <p className="text-xs text-muted-foreground mb-2">Price History (Last 20 updates)</p>
            <div className="h-20">
              <MiniChart data={meme.coin.priceHistory} positive={isPositive} />
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <StatBox label="Market Cap" value={`$${(meme.coin.marketCap / 1000000).toFixed(2)}M`} />
            <StatBox label="Popularity" value={meme.coin.popularityScore.toFixed(0)} />
            <StatBox label="Reposts" value={`${(meme.metrics.reposts / 1000).toFixed(1)}K`} />
            <StatBox label="Velocity" value={meme.metrics.trendVelocity.toFixed(0)} />
          </div>

          {/* Meme Description */}
          <div>
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              About This Meme
            </h3>
            <p className="text-muted-foreground">{meme.description}</p>
          </div>

          {/* Origin Story */}
          <div className="p-4 rounded-xl bg-muted/50 border border-border/50">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <Globe className="h-4 w-4 text-secondary" />
              Origin Story
            </h3>
            <p className="text-sm text-muted-foreground">{meme.originStory}</p>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-muted/50 border border-border/50">
              <h4 className="text-sm text-muted-foreground mb-2 flex items-center gap-2">
                <Hash className="h-4 w-4" />
                Hashtag
              </h4>
              <p className="font-mono text-primary">{meme.hashtag}</p>
            </div>
            <div className="p-4 rounded-xl bg-muted/50 border border-border/50">
              <h4 className="text-sm text-muted-foreground mb-2 flex items-center gap-2">
                <Clock className="h-4 w-4" />
                Trend Status
              </h4>
              <div className={`flex items-center gap-2 ${trendColor}`}>
                <TrendIcon className="h-5 w-5" />
                <span className="font-semibold capitalize">{meme.trend}</span>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div>
            <h3 className="font-semibold mb-3">Recent Popularity Spikes</h3>
            <div className="space-y-2">
              {["Twitter trending", "Reddit front page", "TikTok viral"].map((spike) => (
                <div key={spike} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                  <span className="text-sm">{spike}</span>
                  <Badge variant="outline" className="text-xs">
                    {Math.floor(Math.random() * 12) + 1}h ago
                  </Badge>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <Button className="flex-1 bg-primary hover:bg-primary/80" onClick={onShare}>
              <Share2 className="h-4 w-4 mr-2" />
              Share This Coin
            </Button>
            <Button variant="outline" onClick={handleCopySymbol}>
              {copied ? (
                <>
                  <Check className="h-4 w-4 mr-2 text-accent" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 mr-2" />
                  Copy Symbol
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

function StatBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-3 rounded-lg bg-muted/50 border border-border/50 text-center">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="font-bold font-mono">{value}</p>
    </div>
  )
}
