"use client"

import { Zap, Github } from "lucide-react"
import { XIcon } from "@/components/icons/x-icon"

export default function Footer() {
  return (
    <footer className="border-t border-border/50 bg-card/30 backdrop-blur-sm py-8 px-4">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-primary" />
            <span className="font-bold">
              <span className="text-primary">Meme</span>
              <span className="text-secondary">Oracle</span>
            </span>
          </div>

          {/* Message */}
          <p className="text-sm text-muted-foreground text-center">
            Built for the <span className="text-primary font-semibold">Solana App Competition</span> — MemeOracle
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <XIcon className="h-5 w-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Github className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-6 pt-6 border-t border-border/50">
          <p className="text-xs text-center text-muted-foreground">
            ⚠️ This is a simulation. No actual blockchain transactions occur. All data is generated for demonstration
            purposes.
          </p>
        </div>
      </div>
    </footer>
  )
}
