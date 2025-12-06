export interface Meme {
  id: string
  name: string
  image: string
  description: string
  hashtag: string
  origin: "TikTok" | "X" | "Reddit" | "Instagram" | "Discord" | "YouTube"
  originStory: string
  metrics: {
    reposts: number
    shares: number
    hashtagMentions: number
    trendVelocity: number
  }
  trend: "rising" | "stable" | "dropping"
  category: "hot" | "viral" | "trending" | "cooling" | "dead"
  coin: MemeCoin
  createdAt: Date
}

export interface MemeCoin {
  name: string
  symbol: string
  price: number
  marketCap: number
  popularityScore: number
  priceHistory: number[]
  change24h: number
}

const memeNames = [
  "Distracted Boyfriend 2.0",
  "Galaxy Brain Take",
  "NPC Energy",
  "Sigma Grindset",
  "Skibidi Toilet",
  "Ohio Final Boss",
  "Mewing Master",
  "Rizz Lord",
  "Gigachad Moment",
  "Side Eye Chloe",
  "Woman Yelling at Cat",
  "Drake Hotline Bling",
  "Two Buttons",
  "Change My Mind",
  "Bernie Sanders Mittens",
  "This Is Fine Dog",
  "Expanding Brain",
  "Surprised Pikachu",
  "Stonks Man",
  "Doge 2.0",
]

const origins: Meme["origin"][] = ["TikTok", "X", "Reddit", "Instagram", "Discord", "YouTube"]

const originStories = [
  "This meme exploded after a viral TikTok video showing everyday reactions to absurd situations. It quickly spread across all platforms.",
  "Born from the depths of Reddit, this format emerged when users started applying it to increasingly niche scenarios.",
  "X (formerly Twitter) gave birth to this gem during a trending topic that spiraled into pure chaos.",
  "Instagram Reels propelled this meme to viral status when influencers started their own versions.",
  "Discord servers were the breeding ground, with gaming communities spreading it like wildfire.",
  "A YouTube video sparked this phenomenon, inspiring countless remixes and variations.",
]

const descriptions = [
  "The ultimate reaction to choosing between two impossible options",
  "When the internet collectively loses its mind over something mundane",
  "Peak absurdist humor that somehow makes perfect sense",
  "The energy of someone who has transcended normal human concerns",
  "Chaos incarnate in meme form",
  "Relatable content that hits different at 3am",
  "The perfect visual representation of modern life",
  "When you need to express emotions words cannot capture",
]

function generateSymbol(name: string): string {
  const words = name.split(" ")
  if (words.length === 1) return name.substring(0, 4).toUpperCase()
  return words
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .substring(0, 5)
}

function randomInRange(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function generatePriceHistory(): number[] {
  const history: number[] = []
  let price = Math.random() * 0.5 + 0.01
  for (let i = 0; i < 20; i++) {
    price = price * (1 + (Math.random() - 0.5) * 0.2)
    history.push(Math.max(0.001, price))
  }
  return history
}

function getCategory(velocity: number, age: number): Meme["category"] {
  if (velocity > 80) return "hot"
  if (velocity > 60) return "viral"
  if (velocity > 40) return "trending"
  if (velocity > 20) return "cooling"
  return "dead"
}

function getTrend(velocity: number): Meme["trend"] {
  if (velocity > 60) return "rising"
  if (velocity > 30) return "stable"
  return "dropping"
}

export function generateMeme(index: number): Meme {
  const name = memeNames[index % memeNames.length]
  const velocity = randomInRange(5, 100)
  const priceHistory = generatePriceHistory()
  const currentPrice = priceHistory[priceHistory.length - 1]
  const previousPrice = priceHistory[priceHistory.length - 2]
  const change24h = ((currentPrice - previousPrice) / previousPrice) * 100

  return {
    id: `meme-${index}-${Date.now()}`,
    name,
    image: `/placeholder.svg?height=200&width=200&query=${encodeURIComponent(name + " meme funny")}`,
    description: descriptions[index % descriptions.length],
    hashtag: `#${name.replace(/\s+/g, "")}`,
    origin: origins[index % origins.length],
    originStory: originStories[index % originStories.length],
    metrics: {
      reposts: randomInRange(1000, 500000),
      shares: randomInRange(500, 200000),
      hashtagMentions: randomInRange(10000, 1000000),
      trendVelocity: velocity,
    },
    trend: getTrend(velocity),
    category: getCategory(velocity, index),
    coin: {
      name: `${name} Coin`,
      symbol: generateSymbol(name),
      price: currentPrice,
      marketCap: currentPrice * randomInRange(1000000, 100000000),
      popularityScore: velocity,
      priceHistory,
      change24h,
    },
    createdAt: new Date(Date.now() - randomInRange(0, 86400000)),
  }
}

export function generateMemes(count: number): Meme[] {
  return Array.from({ length: count }, (_, i) => generateMeme(i))
}

export function updateMemeMetrics(meme: Meme): Meme {
  const velocityChange = (Math.random() - 0.5) * 20
  const newVelocity = Math.max(5, Math.min(100, meme.metrics.trendVelocity + velocityChange))

  const newPriceHistory = [...meme.coin.priceHistory.slice(1)]
  const lastPrice = newPriceHistory[newPriceHistory.length - 1]
  const newPrice = Math.max(0.001, lastPrice * (1 + (Math.random() - 0.5) * 0.15))
  newPriceHistory.push(newPrice)

  const change24h = ((newPrice - newPriceHistory[0]) / newPriceHistory[0]) * 100

  return {
    ...meme,
    metrics: {
      ...meme.metrics,
      reposts: meme.metrics.reposts + randomInRange(-1000, 5000),
      shares: meme.metrics.shares + randomInRange(-500, 2000),
      hashtagMentions: meme.metrics.hashtagMentions + randomInRange(-5000, 20000),
      trendVelocity: newVelocity,
    },
    trend: getTrend(newVelocity),
    category: getCategory(newVelocity, 0),
    coin: {
      ...meme.coin,
      price: newPrice,
      marketCap: newPrice * randomInRange(1000000, 100000000),
      popularityScore: newVelocity,
      priceHistory: newPriceHistory,
      change24h,
    },
  }
}
