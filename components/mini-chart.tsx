"use client"

import { useEffect, useRef } from "react"

interface MiniChartProps {
  data: number[]
  positive: boolean
}

export default function MiniChart({ data, positive }: MiniChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const width = canvas.width
    const height = canvas.height

    ctx.clearRect(0, 0, width, height)

    const min = Math.min(...data)
    const max = Math.max(...data)
    const range = max - min || 1

    const color = positive ? "#22c55e" : "#ef4444"

    ctx.beginPath()
    ctx.strokeStyle = color
    ctx.lineWidth = 1.5

    data.forEach((value, index) => {
      const x = (index / (data.length - 1)) * width
      const y = height - ((value - min) / range) * height * 0.8 - height * 0.1

      if (index === 0) {
        ctx.moveTo(x, y)
      } else {
        ctx.lineTo(x, y)
      }
    })

    ctx.stroke()

    // Gradient fill
    const gradient = ctx.createLinearGradient(0, 0, 0, height)
    gradient.addColorStop(0, positive ? "rgba(34, 197, 94, 0.3)" : "rgba(239, 68, 68, 0.3)")
    gradient.addColorStop(1, "transparent")

    ctx.lineTo(width, height)
    ctx.lineTo(0, height)
    ctx.closePath()
    ctx.fillStyle = gradient
    ctx.fill()
  }, [data, positive])

  return <canvas ref={canvasRef} width={64} height={32} className="w-full h-full" />
}
