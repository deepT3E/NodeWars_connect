"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { BarChart3, Activity, Globe, Zap, TrendingUp, Users, Hash, Clock } from "lucide-react"
import { Card } from "@/components/ui/card"
import type { Meme } from "@/lib/meme-data"

interface PopularityDashboardProps {
  memes: Meme[]
}

export default function PopularityDashboard({ memes }: PopularityDashboardProps) {
  const [animatedValues, setAnimatedValues] = useState({
    totalScanned: 0,
    coinsGenerated: 0,
    totalVolume: 0,
  })

  const totalReposts = memes.reduce((acc, m) => acc + m.metrics.reposts, 0)
  const totalShares = memes.reduce((acc, m) => acc + m.metrics.shares, 0)
  const avgVelocity = memes.reduce((acc, m) => acc + m.metrics.trendVelocity, 0) / memes.length
  const risingCount = memes.filter((m) => m.trend === "rising").length
  const hotCount = memes.filter((m) => m.category === "hot" || m.category === "viral").length

  const memeActivity = memes.slice(0, 10).map((m) => ({
    name: m.coin.symbol,
    value: m.metrics.trendVelocity,
  }))

  const mood = avgVelocity > 60 ? "BULLISH 🚀" : avgVelocity > 40 ? "NEUTRAL 😐" : "DEGEN 💀"
  const moodColor = avgVelocity > 60 ? "text-accent" : avgVelocity > 40 ? "text-secondary" : "text-primary"

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimatedValues((prev) => ({
        totalScanned: Math.min(prev.totalScanned + 147, 24853),
        coinsGenerated: memes.length,
        totalVolume: Math.min(prev.totalVolume + 23456, 2456789),
      }))
    }, 50)
    return () => clearInterval(interval)
  }, [memes.length])

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="relative">
            <BarChart3 className="h-6 w-6 text-accent" />
            <div className="absolute inset-0 blur-sm bg-accent/50 rounded-full" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Meme Popularity Dashboard</h2>
            <p className="text-muted-foreground text-sm">Real-time meme intelligence</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <DashboardCard
            icon={<Globe className="h-5 w-5 text-secondary" />}
            label="Memes Detected Today"
            value={animatedValues.totalScanned.toLocaleString()}
          />
          <DashboardCard
            icon={<Zap className="h-5 w-5 text-primary" />}
            label="Coins Auto-Generated"
            value={animatedValues.coinsGenerated.toString()}
          />
          <DashboardCard
            icon={<Activity className="h-5 w-5 text-accent" />}
            label="Global Meme Mood"
            value={mood}
            valueClass={moodColor}
          />
          <DashboardCard
            icon={<TrendingUp className="h-5 w-5 text-neon-green" />}
            label="Rising Memes"
            value={`${risingCount} / ${memes.length}`}
          />
        </div>

        {/* Activity Heatmap & Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Heatmap */}
          <Card className="lg:col-span-2 p-6 bg-card/50 border-border/50">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Activity className="h-4 w-4 text-primary" />
              Meme Activity Heatmap
            </h3>
            <div className="grid grid-cols-10 gap-1">
              {Array.from({ length: 50 }).map((_, i) => {
                const intensity = Math.random()
                return (
                  <div
                    key={i}
                    className="aspect-square rounded transition-all duration-300"
                    style={{
                      backgroundColor: `rgba(236, 72, 153, ${intensity * 0.8 + 0.1})`,
                    }}
                    title={`Activity: ${(intensity * 100).toFixed(0)}%`}
                  />
                )
              })}
            </div>
            <p className="text-xs text-muted-foreground mt-3">
              Meme activity across the internet • Updates every 3 seconds
            </p>
          </Card>

          {/* Quick Stats */}
          <Card className="p-6 bg-card/50 border-border/50">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Hash className="h-4 w-4 text-secondary" />
              Quick Stats
            </h3>
            <div className="space-y-4">
              <QuickStat
                icon={<Users className="h-4 w-4" />}
                label="Total Reposts"
                value={`${(totalReposts / 1000000).toFixed(2)}M`}
              />
              <QuickStat
                icon={<Activity className="h-4 w-4" />}
                label="Total Shares"
                value={`${(totalShares / 1000000).toFixed(2)}M`}
              />
              <QuickStat
                icon={<TrendingUp className="h-4 w-4" />}
                label="Avg Velocity"
                value={avgVelocity.toFixed(1)}
              />
              <QuickStat icon={<Zap className="h-4 w-4" />} label="Hot Memes" value={hotCount.toString()} />
              <QuickStat icon={<Clock className="h-4 w-4" />} label="Last Update" value="Just now" />
            </div>
          </Card>
        </div>

        {/* Live Activity Bar */}
        <Card className="mt-4 p-4 bg-card/50 border-border/50 overflow-hidden">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-sm font-medium">Live Velocity Bars</span>
          </div>
          <div className="flex items-end gap-1 h-20">
            {memeActivity.map((item, i) => (
              <div key={i} className="flex-1 flex flex-col items-center">
                <div
                  className="w-full bg-gradient-to-t from-primary to-secondary rounded-t transition-all duration-500"
                  style={{ height: `${item.value}%` }}
                />
                <span className="text-[8px] text-muted-foreground mt-1 truncate w-full text-center">{item.name}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  )
}

function DashboardCard({
  icon,
  label,
  value,
  valueClass = "",
}: {
  icon: React.ReactNode
  label: string
  value: string
  valueClass?: string
}) {
  return (
    <Card className="p-4 bg-card/50 border-border/50 hover:border-primary/50 transition-all">
      <div className="flex items-center gap-2 mb-2">
        {icon}
        <span className="text-xs text-muted-foreground">{label}</span>
      </div>
      <p className={`text-xl font-bold font-mono ${valueClass}`}>{value}</p>
    </Card>
  )
}

function QuickStat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2 text-muted-foreground">
        {icon}
        <span className="text-sm">{label}</span>
      </div>
      <span className="font-mono text-sm">{value}</span>
    </div>
  )
}
