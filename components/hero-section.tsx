"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Sparkles, TrendingUp, Coins, Zap } from "lucide-react"

interface HeroSectionProps {
  totalMemes: number
}

export default function HeroSection({ totalMemes }: HeroSectionProps) {
  const [animatedCount, setAnimatedCount] = useState(0)
  const [pulseActive, setPulseActive] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimatedCount((prev) => {
        const target = totalMemes * 147
        const diff = target - prev
        return prev + Math.ceil(diff * 0.1)
      })
    }, 50)
    return () => clearInterval(interval)
  }, [totalMemes])

  useEffect(() => {
    const interval = setInterval(() => {
      setPulseActive(true)
      setTimeout(() => setPulseActive(false), 500)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative py-20 px-4 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent" />
      <div className="absolute top-20 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-pulse" />
      <div
        className="absolute top-40 right-1/4 w-48 h-48 bg-secondary/20 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "1s" }}
      />

      <div className="container mx-auto text-center relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 border border-border/50 mb-6 animate-float">
          <Sparkles className="h-4 w-4 text-accent" />
          <span className="text-sm font-medium">Powered by AI & Solana</span>
          <div className={`w-2 h-2 rounded-full bg-accent ${pulseActive ? "animate-ping" : ""}`} />
        </div>

        {/* Main Title */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight">
          <span className="text-primary glow-text-pink">Meme</span>
          <span className="text-secondary glow-text-cyan">Oracle</span>
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          The Internet&apos;s <span className="text-primary font-semibold">Meme-to-Coin</span> Engine
        </p>

        <p className="text-muted-foreground mb-12 max-w-xl mx-auto">
          We scan memes. We generate coins. We update their value based on real-time popularity. Welcome to the future
          of meme finance.
        </p>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
          <StatCard
            icon={<TrendingUp className="h-5 w-5 text-accent" />}
            value={animatedCount.toLocaleString()}
            label="Memes Scanned"
          />
          <StatCard
            icon={<Coins className="h-5 w-5 text-primary" />}
            value={totalMemes.toString()}
            label="Coins Generated"
          />
          <StatCard icon={<Zap className="h-5 w-5 text-secondary" />} value="$2.4M" label="Total Market Cap" />
          <StatCard
            icon={<Sparkles className="h-5 w-5 text-neon-yellow" />}
            value="BULLISH"
            label="Meme Mood"
            highlight
          />
        </div>
      </div>
    </section>
  )
}

function StatCard({
  icon,
  value,
  label,
  highlight = false,
}: {
  icon: React.ReactNode
  value: string
  label: string
  highlight?: boolean
}) {
  return (
    <div
      className={`p-4 rounded-xl border ${highlight ? "border-accent bg-accent/10" : "border-border/50 bg-card/50"} backdrop-blur-sm`}
    >
      <div className="flex items-center justify-center gap-2 mb-2">
        {icon}
        <span className={`text-xl md:text-2xl font-bold font-mono ${highlight ? "text-accent" : "text-foreground"}`}>
          {value}
        </span>
      </div>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  )
}
