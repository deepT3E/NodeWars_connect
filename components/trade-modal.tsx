"use client"

import { useState } from "react"
import { X, ArrowUpDown, Zap, TrendingUp, TrendingDown, Loader2, Check, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { Meme } from "@/lib/meme-data"
import MiniChart from "./mini-chart"

interface TradeModalProps {
  meme: Meme
  onClose: () => void
  walletConnected: boolean
  onConnectWallet: () => void
}

export default function TradeModal({ meme, onClose, walletConnected, onConnectWallet }: TradeModalProps) {
  const [amount, setAmount] = useState("")
  const [isTrading, setIsTrading] = useState(false)
  const [tradeComplete, setTradeComplete] = useState(false)
  const [tradeType, setTradeType] = useState<"buy" | "sell">("buy")

  const solPrice = 185.42
  const tokenAmount = amount ? Number.parseFloat(amount) / meme.coin.price : 0
  const solEquivalent = amount ? Number.parseFloat(amount) / solPrice : 0

  const handleTrade = async () => {
    if (!amount || Number.parseFloat(amount) <= 0) return

    setIsTrading(true)
    await new Promise((resolve) => setTimeout(resolve, 2500))
    setIsTrading(false)
    setTradeComplete(true)
  }

  const isPositive = meme.coin.change24h >= 0

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-md max-h-[90vh] overflow-y-auto bg-card border border-border rounded-2xl animate-in slide-in-from-bottom duration-300">
        {/* Header */}
        <div className="sticky top-0 bg-card/95 backdrop-blur-sm p-4 border-b border-border/50 z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-muted">
                <img
                  src={meme.image || "/placeholder.svg"}
                  alt={meme.coin.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h2 className="font-bold">{meme.coin.name}</h2>
                <p className="text-sm text-primary font-mono">${meme.coin.symbol}</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {!tradeComplete ? (
          <div className="p-4 space-y-4">
            {/* Price Info */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-muted/50">
              <div>
                <p className="text-2xl font-bold font-mono">${meme.coin.price.toFixed(6)}</p>
                <div className={`flex items-center gap-1 ${isPositive ? "text-accent" : "text-destructive"}`}>
                  {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                  <span className="text-sm font-mono">
                    {isPositive ? "+" : ""}
                    {meme.coin.change24h.toFixed(2)}%
                  </span>
                </div>
              </div>
              <div className="w-24 h-12">
                <MiniChart data={meme.coin.priceHistory} positive={isPositive} />
              </div>
            </div>

            {/* Trade Tabs */}
            <Tabs value={tradeType} onValueChange={(v) => setTradeType(v as "buy" | "sell")}>
              <TabsList className="w-full">
                <TabsTrigger
                  value="buy"
                  className="flex-1 data-[state=active]:bg-accent data-[state=active]:text-accent-foreground"
                >
                  Buy
                </TabsTrigger>
                <TabsTrigger
                  value="sell"
                  className="flex-1 data-[state=active]:bg-destructive data-[state=active]:text-destructive-foreground"
                >
                  Sell
                </TabsTrigger>
              </TabsList>

              <TabsContent value="buy" className="space-y-4 mt-4">
                <div className="space-y-2">
                  <label className="text-sm text-muted-foreground">Amount (USD)</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                    <Input
                      type="number"
                      placeholder="0.00"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="pl-8 text-lg font-mono bg-muted/50"
                    />
                  </div>
                </div>

                {/* Quick amounts */}
                <div className="flex gap-2">
                  {["10", "50", "100", "500"].map((val) => (
                    <Button
                      key={val}
                      variant="outline"
                      size="sm"
                      className="flex-1 bg-transparent"
                      onClick={() => setAmount(val)}
                    >
                      ${val}
                    </Button>
                  ))}
                </div>

                {/* Conversion preview */}
                {amount && Number.parseFloat(amount) > 0 && (
                  <div className="p-3 rounded-xl bg-muted/30 border border-border/50 space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">You pay</span>
                      <span className="font-mono">${Number.parseFloat(amount).toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-center">
                      <ArrowUpDown className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">You receive</span>
                      <span className="font-mono text-accent">
                        {tokenAmount.toLocaleString(undefined, { maximumFractionDigits: 2 })} ${meme.coin.symbol}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>Network fee</span>
                      <span>~0.00025 SOL</span>
                    </div>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="sell" className="space-y-4 mt-4">
                <div className="p-4 rounded-xl bg-muted/30 border border-border/50 text-center">
                  <p className="text-muted-foreground mb-2">Your ${meme.coin.symbol} Balance</p>
                  <p className="text-2xl font-bold font-mono">0.00</p>
                  <Badge variant="outline" className="mt-2">
                    No tokens to sell
                  </Badge>
                </div>
              </TabsContent>
            </Tabs>

            {/* Warning */}
            <div className="flex items-start gap-2 p-3 rounded-lg bg-primary/10 border border-primary/30">
              <AlertCircle className="h-4 w-4 text-primary mt-0.5" />
              <p className="text-xs text-muted-foreground">
                Meme coins are highly volatile. Only invest what you can afford to lose.
              </p>
            </div>

            {/* Action Button */}
            {walletConnected ? (
              <Button
                className={`w-full ${tradeType === "buy" ? "bg-accent hover:bg-accent/80" : "bg-destructive hover:bg-destructive/80"}`}
                size="lg"
                onClick={handleTrade}
                disabled={!amount || Number.parseFloat(amount) <= 0 || isTrading}
              >
                {isTrading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Zap className="h-4 w-4 mr-2" />
                    {tradeType === "buy" ? "Buy" : "Sell"} ${meme.coin.symbol}
                  </>
                )}
              </Button>
            ) : (
              <Button className="w-full bg-primary hover:bg-primary/80" size="lg" onClick={onConnectWallet}>
                Connect Wallet to Trade
              </Button>
            )}
          </div>
        ) : (
          <div className="p-6 text-center space-y-4">
            <div className="relative inline-block">
              <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center">
                <Check className="h-10 w-10 text-accent" />
              </div>
              <div className="absolute inset-0 blur-xl bg-accent/30 animate-pulse" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-accent">Trade Complete!</h3>
              <p className="text-muted-foreground">
                You bought {tokenAmount.toLocaleString(undefined, { maximumFractionDigits: 2 })} ${meme.coin.symbol}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-muted/30 border border-border/50">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-muted-foreground">Amount paid</span>
                <span className="font-mono">${Number.parseFloat(amount).toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Tokens received</span>
                <span className="font-mono text-accent">
                  {tokenAmount.toLocaleString(undefined, { maximumFractionDigits: 2 })} ${meme.coin.symbol}
                </span>
              </div>
            </div>
            <Button className="w-full" onClick={onClose}>
              Done
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
