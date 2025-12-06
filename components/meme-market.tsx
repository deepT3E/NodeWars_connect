"use client"

import { useState } from "react"
import { Store, TrendingUp, TrendingDown, Flame, Rocket, Snowflake, Skull } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { Meme } from "@/lib/meme-data"
import MiniChart from "./mini-chart"

interface MemeMarketProps {
  memes: Meme[]
  onViewCoin: (meme: Meme) => void
  onTokenize: (meme: Meme) => void
}

export default function MemeMarket({ memes, onViewCoin, onTokenize }: MemeMarketProps) {
  const [sortBy, setSortBy] = useState<"popularity" | "price" | "change">("popularity")

  const categories = [
    { id: "all", label: "All Coins", icon: Store },
    { id: "hot", label: "Hot", icon: Flame, color: "text-orange-500" },
    { id: "viral", label: "Going Viral", icon: Rocket, color: "text-primary" },
    { id: "trending", label: "Trending Now", icon: TrendingUp, color: "text-accent" },
    { id: "cooling", label: "Cooling Down", icon: Snowflake, color: "text-blue-400" },
    { id: "dead", label: "Dead Memes", icon: Skull, color: "text-muted-foreground" },
  ]

  const sortMemes = (memeList: Meme[]) => {
    return [...memeList].sort((a, b) => {
      switch (sortBy) {
        case "price":
          return b.coin.price - a.coin.price
        case "change":
          return b.coin.change24h - a.coin.change24h
        default:
          return b.coin.popularityScore - a.coin.popularityScore
      }
    })
  }

  const filterByCategory = (category: string) => {
    if (category === "all") return memes
    return memes.filter((m) => m.category === category)
  }

  return (
    <section className="py-16 px-4 bg-muted/20">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Store className="h-6 w-6 text-primary" />
              <div className="absolute inset-0 blur-sm bg-primary/50 rounded-full" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Meme Market</h2>
              <p className="text-muted-foreground text-sm">All auto-generated meme coins</p>
            </div>
          </div>

          {/* Sort Options */}
          <div className="hidden md:flex gap-2">
            {["popularity", "price", "change"].map((option) => (
              <Button
                key={option}
                size="sm"
                variant={sortBy === option ? "default" : "outline"}
                onClick={() => setSortBy(option as typeof sortBy)}
                className={sortBy === option ? "bg-primary" : ""}
              >
                {option.charAt(0).toUpperCase() + option.slice(1)}
              </Button>
            ))}
          </div>
        </div>

        {/* Category Tabs */}
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="flex flex-wrap gap-2 h-auto bg-transparent mb-6">
            {categories.map((cat) => {
              const Icon = cat.icon
              const count = filterByCategory(cat.id).length
              return (
                <TabsTrigger
                  key={cat.id}
                  value={cat.id}
                  className={`data-[state=active]:bg-primary data-[state=active]:text-primary-foreground ${cat.color || ""}`}
                >
                  <Icon className="h-4 w-4 mr-1" />
                  {cat.label}
                  <Badge variant="secondary" className="ml-2 h-5 px-1.5 text-xs">
                    {count}
                  </Badge>
                </TabsTrigger>
              )
            })}
          </TabsList>

          {categories.map((cat) => (
            <TabsContent key={cat.id} value={cat.id}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {sortMemes(filterByCategory(cat.id)).map((meme) => (
                  <CoinCard
                    key={meme.id}
                    meme={meme}
                    onView={() => onViewCoin(meme)}
                    onTokenize={() => onTokenize(meme)}
                  />
                ))}
              </div>
              {filterByCategory(cat.id).length === 0 && (
                <div className="text-center py-12 text-muted-foreground">No memes in this category yet</div>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}

function CoinCard({
  meme,
  onView,
  onTokenize,
}: {
  meme: Meme
  onView: () => void
  onTokenize: () => void
}) {
  const isPositive = meme.coin.change24h >= 0

  return (
    <Card className="group overflow-hidden bg-card/50 border-border/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 hover:-translate-y-1">
      <div className="p-4 space-y-3">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="relative w-12 h-12 rounded-full overflow-hidden bg-muted">
            <img src={meme.image || "/placeholder.svg"} alt={meme.coin.name} className="w-full h-full object-cover" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm truncate">{meme.coin.name}</h3>
            <p className="text-xs text-muted-foreground">${meme.coin.symbol}</p>
          </div>
          <Badge
            variant="outline"
            className={isPositive ? "border-accent text-accent" : "border-destructive text-destructive"}
          >
            {isPositive ? "+" : ""}
            {meme.coin.change24h.toFixed(2)}%
          </Badge>
        </div>

        {/* Price & Chart */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-lg font-bold font-mono">${meme.coin.price.toFixed(4)}</p>
            <p className="text-xs text-muted-foreground">MCap: ${(meme.coin.marketCap / 1000000).toFixed(2)}M</p>
          </div>
          <div className="w-20 h-10">
            <MiniChart data={meme.coin.priceHistory} positive={isPositive} />
          </div>
        </div>

        {/* Popularity Score */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Popularity:</span>
          <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
              style={{ width: `${meme.coin.popularityScore}%` }}
            />
          </div>
          <span className="text-xs font-mono">{meme.coin.popularityScore.toFixed(0)}</span>
        </div>

        {/* Trend Indicator */}
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-1">
            {meme.trend === "rising" ? (
              <TrendingUp className="h-3 w-3 text-accent" />
            ) : meme.trend === "dropping" ? (
              <TrendingDown className="h-3 w-3 text-destructive" />
            ) : (
              <span className="text-muted-foreground">—</span>
            )}
            <span
              className={
                meme.trend === "rising"
                  ? "text-accent"
                  : meme.trend === "dropping"
                    ? "text-destructive"
                    : "text-muted-foreground"
              }
            >
              {meme.trend.charAt(0).toUpperCase() + meme.trend.slice(1)}
            </span>
          </div>
          <Badge variant="outline" className="text-[10px]">
            {meme.origin}
          </Badge>
        </div>

        {/* Action Button */}
        <Button
          size="sm"
          className="w-full bg-primary/20 text-primary hover:bg-primary hover:text-primary-foreground"
          onClick={onView}
        >
          View Details
        </Button>
      </div>
    </Card>
  )
}
