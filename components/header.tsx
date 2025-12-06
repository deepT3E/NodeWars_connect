"use client"

import { Search, Filter, Zap, Wallet, Check } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface HeaderProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  filterCategory: string
  onFilterChange: (category: string) => void
  walletConnected: boolean
  walletAddress: string
  onConnectWallet: () => void
}

export default function Header({
  searchQuery,
  onSearchChange,
  filterCategory,
  onFilterChange,
  walletConnected,
  walletAddress,
  onConnectWallet,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="relative">
              <Zap className="h-8 w-8 text-primary animate-pulse" />
              <div className="absolute inset-0 blur-md bg-primary/50 rounded-full" />
            </div>
            <span className="text-xl font-bold tracking-tight">
              <span className="text-primary glow-text-pink">Meme</span>
              <span className="text-secondary glow-text-cyan">Oracle</span>
            </span>
          </div>

          {/* Search and Filter */}
          <div className="hidden md:flex items-center gap-3 flex-1 max-w-xl">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search memes, symbols, hashtags..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-10 bg-muted/50 border-border/50 focus:border-primary"
              />
            </div>
            <Select value={filterCategory} onValueChange={onFilterChange}>
              <SelectTrigger className="w-[140px] bg-muted/50 border-border/50">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Memes</SelectItem>
                <SelectItem value="hot">Hot</SelectItem>
                <SelectItem value="viral">Viral</SelectItem>
                <SelectItem value="trending">Trending</SelectItem>
                <SelectItem value="cooling">Cooling</SelectItem>
                <SelectItem value="dead">Dead</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {walletConnected ? (
            <Button variant="outline" className="border-accent text-accent hover:bg-accent/10 bg-transparent">
              <Check className="h-4 w-4 mr-2" />
              {walletAddress}
            </Button>
          ) : (
            <Button
              className="bg-primary hover:bg-primary/80 text-primary-foreground glow-border-pink"
              onClick={onConnectWallet}
            >
              <Wallet className="h-4 w-4 mr-2" />
              Connect
            </Button>
          )}
        </div>

        {/* Mobile Search */}
        <div className="flex md:hidden items-center gap-2 mt-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10 bg-muted/50"
            />
          </div>
          <Select value={filterCategory} onValueChange={onFilterChange}>
            <SelectTrigger className="w-[100px] bg-muted/50">
              <SelectValue placeholder="Filter" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="hot">Hot</SelectItem>
              <SelectItem value="viral">Viral</SelectItem>
              <SelectItem value="trending">Trending</SelectItem>
              <SelectItem value="cooling">Cooling</SelectItem>
              <SelectItem value="dead">Dead</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </header>
  )
}
