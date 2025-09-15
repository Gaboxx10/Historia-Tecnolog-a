"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown, Cpu, Zap, Globe } from "lucide-react"

export function HeroSection() {
  const scrollToTimeline = () => {
    const element = document.getElementById("timeline")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/futuristic-technology-circuit-board-with-glowing-c.jpg')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-secondary/90 to-accent/95" />

      <div className="absolute inset-0 overflow-hidden">
        <Cpu className="absolute top-20 left-10 h-8 w-8 text-white/20 animate-float" style={{ animationDelay: "0s" }} />
        <Zap
          className="absolute top-40 right-20 h-6 w-6 text-white/20 animate-float"
          style={{ animationDelay: "1s" }}
        />
        <Globe
          className="absolute bottom-40 left-20 h-10 w-10 text-white/20 animate-float"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="relative z-10 container mx-auto text-center max-w-5xl px-4">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 mb-6 border border-white/30">
            <Cpu className="h-5 w-5 text-white" />
            <span className="text-white font-medium">Explora la Evolución Tecnológica</span>
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 text-balance leading-tight">
          Historia de la
          <span className="block bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent">
            Tecnología
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-white mb-12 max-w-3xl mx-auto text-pretty leading-relaxed">
          Un viaje fascinante desde los primeros inventos mecánicos hasta la inteligencia artificial moderna. Descubre
          cómo la innovación ha transformado nuestro mundo.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Button
            size="lg"
            onClick={scrollToTimeline}
            className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-4 rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300"
          >
            Comenzar el Viaje
            <ArrowDown className="ml-2 h-5 w-5" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-white border-2 text-white hover:bg-white hover:text-primary text-lg px-8 py-4 rounded-full backdrop-blur-sm bg-black/20"
          >
            Ver Línea de Tiempo
          </Button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  )
}
