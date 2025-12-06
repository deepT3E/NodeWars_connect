"use client"

import type React from "react"

import { useState, useRef, useCallback } from "react"
import { Plus, Upload, Sparkles, Zap, ImageIcon, X } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { generateMeme, type Meme } from "@/lib/meme-data"

interface CreateMemeCoinProps {
  onMemeCreated: (meme: Meme) => void
  onShowSuccess: (meme: Meme) => void
}

export default function CreateMemeCoin({ onMemeCreated, onShowSuccess }: CreateMemeCoinProps) {
  const [memeName, setMemeName] = useState("")
  const [memeDescription, setMemeDescription] = useState("")
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [isCreating, setIsCreating] = useState(false)
  const [creationStep, setCreationStep] = useState(0)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const creationSteps = [
    "Analyzing meme...",
    "Calculating popularity potential...",
    "Generating token metadata...",
    "Minting on Solana...",
    "Finalizing...",
    "Success!",
  ]

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setUploadedImage(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleNameChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setMemeName(e.target.value)
  }, [])

  const handleDescriptionChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMemeDescription(e.target.value)
  }, [])

  const handleCreate = async () => {
    if (!memeName.trim()) return

    setIsCreating(true)
    setCreationStep(0)

    for (let i = 0; i < creationSteps.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 800))
      setCreationStep(i + 1)
    }

    const newMeme = generateMeme(Math.floor(Math.random() * 1000))
    const customMeme: Meme = {
      ...newMeme,
      name: memeName,
      description: memeDescription || "A custom meme coin created by a true degen",
      image: uploadedImage || `/placeholder.svg?height=200&width=200&query=${encodeURIComponent(memeName + " meme")}`,
      coin: {
        ...newMeme.coin,
        name: `${memeName} Coin`,
        symbol:
          memeName
            .split(" ")
            .map((w) => w[0])
            .join("")
            .toUpperCase()
            .substring(0, 5) || "MEME",
      },
    }

    onMemeCreated(customMeme)

    setTimeout(() => {
      setIsCreating(false)
      setCreationStep(0)
      setMemeName("")
      setMemeDescription("")
      setUploadedImage(null)
      onShowSuccess(customMeme)
    }, 1000)
  }

  return (
    <section className="py-16 px-4 bg-muted/20">
      <div className="container mx-auto max-w-2xl">
        {/* Section Header */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="relative">
            <Plus className="h-6 w-6 text-primary" />
            <div className="absolute inset-0 blur-sm bg-primary/50 rounded-full" />
          </div>
          <div className="text-center">
            <h2 className="text-2xl font-bold">Create Your Own Meme Coin</h2>
            <p className="text-muted-foreground text-sm">Turn any meme into a token</p>
          </div>
        </div>

        <Card className="p-6 bg-card/50 border-border/50 backdrop-blur-sm">
          {!isCreating ? (
            <div className="space-y-6">
              {/* Image Upload */}
              <div className="space-y-2">
                <Label>Meme Image</Label>
                <div
                  className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
                    uploadedImage ? "border-primary bg-primary/10" : "border-border/50 hover:border-primary/50"
                  }`}
                  onClick={() => fileInputRef.current?.click()}
                >
                  {uploadedImage ? (
                    <div className="relative inline-block">
                      <img
                        src={uploadedImage || "/placeholder.svg"}
                        alt="Uploaded meme"
                        className="max-h-48 rounded-lg mx-auto"
                      />
                      <Button
                        size="sm"
                        variant="destructive"
                        className="absolute -top-2 -right-2 h-6 w-6 p-0 rounded-full"
                        onClick={(e) => {
                          e.stopPropagation()
                          setUploadedImage(null)
                        }}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Upload className="h-10 w-10 mx-auto text-muted-foreground" />
                      <p className="text-muted-foreground">Click to upload or drag and drop</p>
                      <p className="text-xs text-muted-foreground">PNG, JPG, GIF up to 10MB</p>
                    </div>
                  )}
                </div>
                <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
              </div>

              {/* Or Generate */}
              <div className="flex items-center gap-4">
                <div className="flex-1 h-px bg-border" />
                <span className="text-xs text-muted-foreground">OR</span>
                <div className="flex-1 h-px bg-border" />
              </div>

              {/* Meme Name - using optimized handler */}
              <div className="space-y-2">
                <Label htmlFor="memeName">Meme Name *</Label>
                <Input
                  id="memeName"
                  placeholder="e.g., Surprised Hamster"
                  value={memeName}
                  onChange={handleNameChange}
                  className="bg-muted/50"
                />
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <ImageIcon className="h-3 w-3" />
                  Image will be auto-generated if not uploaded
                </p>
              </div>

              {/* Description - using optimized handler */}
              <div className="space-y-2">
                <Label htmlFor="memeDesc">Description (Optional)</Label>
                <Textarea
                  id="memeDesc"
                  placeholder="Describe your meme..."
                  value={memeDescription}
                  onChange={handleDescriptionChange}
                  className="bg-muted/50 resize-none"
                  rows={3}
                />
              </div>

              {/* Create Button */}
              <Button
                className="w-full bg-primary hover:bg-primary/80 text-primary-foreground glow-border-pink"
                size="lg"
                onClick={handleCreate}
                disabled={!memeName.trim()}
              >
                <Sparkles className="h-4 w-4 mr-2" />
                Create Meme Coin
              </Button>
            </div>
          ) : (
            <div className="py-8 space-y-6">
              {/* Creation Animation */}
              <div className="text-center space-y-4">
                <div className="relative inline-block">
                  <Zap className="h-16 w-16 text-primary animate-pulse" />
                  <div className="absolute inset-0 blur-xl bg-primary/50 animate-pulse" />
                </div>
                <h3 className="text-xl font-bold">{creationSteps[creationStep - 1] || "Initializing..."}</h3>
              </div>

              {/* Progress Steps */}
              <div className="space-y-2">
                {creationSteps.map((step, index) => (
                  <div
                    key={step}
                    className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
                      index < creationStep
                        ? "bg-accent/20 text-accent"
                        : index === creationStep
                          ? "bg-primary/20 text-primary animate-pulse"
                          : "text-muted-foreground"
                    }`}
                  >
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        index < creationStep
                          ? "bg-accent text-accent-foreground"
                          : index === creationStep
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted"
                      }`}
                    >
                      {index < creationStep ? "✓" : index + 1}
                    </div>
                    <span className="text-sm">{step}</span>
                  </div>
                ))}
              </div>

              {/* Progress Bar */}
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
                  style={{ width: `${(creationStep / creationSteps.length) * 100}%` }}
                />
              </div>
            </div>
          )}
        </Card>
      </div>
    </section>
  )
}
