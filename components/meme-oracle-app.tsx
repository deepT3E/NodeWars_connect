"use client"

import { useState, useEffect, useCallback, useMemo } from "react"
import { generateMemes, updateMemeMetrics, type Meme } from "@/lib/meme-data"
import Header from "./header"
import HeroSection from "./hero-section"
import MemeTrendScanner from "./meme-trend-scanner"
import MemeMarket from "./meme-market"
import PopularityDashboard from "./popularity-dashboard"
import CreateMemeCoin from "./create-meme-coin"
import TokenizeModal from "./tokenize-modal"
import CoinDetailModal from "./coin-detail-modal"
import Footer from "./footer"
import WalletModal from "./wallet-modal"
import TradeModal from "./trade-modal"
import ShareModal from "./share-modal"
import MemeCreatedModal from "./meme-created-modal"

export default function MemeOracleApp() {
  const [memes, setMemes] = useState<Meme[]>([])
  const [selectedMeme, setSelectedMeme] = useState<Meme | null>(null)
  const [tokenizingMeme, setTokenizingMeme] = useState<Meme | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [debouncedSearch, setDebouncedSearch] = useState("")
  const [filterCategory, setFilterCategory] = useState<string>("all")

  const [showWalletModal, setShowWalletModal] = useState(false)
  const [walletConnected, setWalletConnected] = useState(false)
  const [walletAddress, setWalletAddress] = useState("")
  const [tradingMeme, setTradingMeme] = useState<Meme | null>(null)
  const [sharingMeme, setSharingMeme] = useState<Meme | null>(null)
  const [createdMeme, setCreatedMeme] = useState<Meme | null>(null)

  useEffect(() => {
    setMemes(generateMemes(15))
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery)
    }, 150)
    return () => clearTimeout(timer)
  }, [searchQuery])

  useEffect(() => {
    const interval = setInterval(() => {
      setMemes((prevMemes) => prevMemes.map(updateMemeMetrics))
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        const newMeme = generateMemes(1)[0]
        setMemes((prev) => [newMeme, ...prev.slice(0, 14)])
      }
    }, 8000)
    return () => clearInterval(interval)
  }, [])

  const handleTokenize = useCallback((meme: Meme) => {
    setTokenizingMeme(meme)
  }, [])

  const handleViewCoin = useCallback((meme: Meme) => {
    setSelectedMeme(meme)
  }, [])

  const handleAddCustomMeme = useCallback((meme: Meme) => {
    setMemes((prev) => [meme, ...prev])
  }, [])

  const handleConnectWallet = useCallback(() => {
    setShowWalletModal(true)
  }, [])

  const handleWalletConnected = useCallback((wallet: string, address: string) => {
    setWalletConnected(true)
    setWalletAddress(address)
    setShowWalletModal(false)
  }, [])

  const handleTrade = useCallback((meme: Meme) => {
    setSelectedMeme(null)
    setTradingMeme(meme)
  }, [])

  const handleShare = useCallback((meme: Meme) => {
    setSelectedMeme(null)
    setSharingMeme(meme)
  }, [])

  const handleMemeCreatedSuccess = useCallback((meme: Meme) => {
    setCreatedMeme(meme)
  }, [])

  const filteredMemes = useMemo(() => {
    return memes.filter((meme) => {
      const matchesSearch =
        debouncedSearch === "" ||
        meme.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        meme.coin.symbol.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        meme.hashtag.toLowerCase().includes(debouncedSearch.toLowerCase())

      const matchesCategory = filterCategory === "all" || meme.category === filterCategory

      return matchesSearch && matchesCategory
    })
  }, [memes, debouncedSearch, filterCategory])

  return (
    <div className="min-h-screen bg-background bg-grid-pattern relative overflow-x-hidden">
      {/* Scan line effect */}
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
        <div
          className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent h-[200px] animate-scan-line"
          style={{ animation: "scan-line 8s linear infinite" }}
        />
      </div>

      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        filterCategory={filterCategory}
        onFilterChange={setFilterCategory}
        walletConnected={walletConnected}
        walletAddress={walletAddress}
        onConnectWallet={handleConnectWallet}
      />

      <main>
        <HeroSection totalMemes={memes.length} />
        <MemeTrendScanner memes={filteredMemes.slice(0, 6)} onTokenize={handleTokenize} onViewCoin={handleViewCoin} />
        <MemeMarket memes={filteredMemes} onViewCoin={handleViewCoin} onTokenize={handleTokenize} />
        <PopularityDashboard memes={memes} />
        <CreateMemeCoin onMemeCreated={handleAddCustomMeme} onShowSuccess={handleMemeCreatedSuccess} />
      </main>

      <Footer />

      {tokenizingMeme && <TokenizeModal meme={tokenizingMeme} onClose={() => setTokenizingMeme(null)} />}

      {selectedMeme && (
        <CoinDetailModal
          meme={selectedMeme}
          onClose={() => setSelectedMeme(null)}
          onShare={() => handleShare(selectedMeme)}
          onTrade={() => handleTrade(selectedMeme)}
        />
      )}

      {showWalletModal && <WalletModal onClose={() => setShowWalletModal(false)} onConnect={handleWalletConnected} />}

      {tradingMeme && (
        <TradeModal
          meme={tradingMeme}
          onClose={() => setTradingMeme(null)}
          walletConnected={walletConnected}
          onConnectWallet={() => {
            setTradingMeme(null)
            setShowWalletModal(true)
          }}
        />
      )}

      {sharingMeme && <ShareModal meme={sharingMeme} onClose={() => setSharingMeme(null)} />}

      {createdMeme && (
        <MemeCreatedModal
          meme={createdMeme}
          onClose={() => {
            setCreatedMeme(null)
            handleViewCoin(createdMeme)
          }}
          onShare={() => {
            setCreatedMeme(null)
            handleShare(createdMeme)
          }}
          onTrade={() => {
            setCreatedMeme(null)
            handleTrade(createdMeme)
          }}
        />
      )}
    </div>
  )
}
