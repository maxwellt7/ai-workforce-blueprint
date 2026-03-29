'use client'

import { useState, useEffect } from 'react'
import { ArrowDown, PlayCircle } from 'lucide-react'

export default function Hero() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  useEffect(() => {
    // Set deadline to 7 days from now for urgency
    const deadline = new Date().getTime() + (7 * 24 * 60 * 60 * 1000)

    const timer = setInterval(() => {
      const now = new Date().getTime()
      const distance = deadline - now

      const days = Math.floor(distance / (1000 * 60 * 60 * 24))
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((distance % (1000 * 60)) / 1000)

      setTimeLeft({ days, hours, minutes, seconds })

      if (distance < 0) {
        clearInterval(timer)
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat'
        }}></div>
      </div>

      {/* Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>

      <div className="relative section-container py-20 lg:py-32">
        <div className="text-center max-w-5xl mx-auto">
          {/* Urgency Banner */}
          <div className="mb-8">
            <div className="inline-flex items-center gap-4 bg-gradient-to-r from-red-600/20 to-orange-600/20 border border-red-500/30 rounded-full px-6 py-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-red-400 font-semibold text-sm">LIMITED TIME</span>
              </div>
              <div className="flex items-center gap-4 text-white text-sm">
                <div className="text-center">
                  <div className="font-bold text-lg">{timeLeft.days}</div>
                  <div className="text-xs text-gray-400">DAYS</div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-lg">{timeLeft.hours}</div>
                  <div className="text-xs text-gray-400">HRS</div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-lg">{timeLeft.minutes}</div>
                  <div className="text-xs text-gray-400">MIN</div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-lg">{timeLeft.seconds}</div>
                  <div className="text-xs text-gray-400">SEC</div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display leading-none mb-6">
            Build a{' '}
            <span className="gradient-text">Digital Workforce</span>
            <br />
            That Makes Your Business{' '}
            <span className="gradient-text">Impossible to Compete With</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl lg:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
            The same AI systems I use to run <strong className="text-white">4 companies simultaneously</strong>—and how you can deploy them in the next <strong className="text-white">30 days</strong>
          </p>

          {/* Credibility */}
          <div className="mb-12">
            <p className="text-lg text-gray-400 mb-4">From the desk of <strong className="text-white">Max Mayes</strong>...</p>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-300">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>$100M+ Client Revenue</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>54+ Offer Launches</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>PE Exit ($13M → $60M)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>18+ AI Agents Running</span>
              </div>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
            <button
              onClick={() => scrollToSection('pricing')}
              className="btn-primary text-lg px-12 py-6 shadow-2xl"
            >
              Get The Blueprint - $27/month
            </button>
            <button
              onClick={() => scrollToSection('solution')}
              className="btn-secondary text-lg px-12 py-6 flex items-center gap-3"
            >
              <PlayCircle className="w-6 h-6" />
              See How It Works
            </button>
          </div>

          {/* Social Proof Logos */}
          <div className="mb-8">
            <p className="text-sm text-gray-500 mb-4">Trusted by teams at:</p>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
              <div className="text-2xl font-bold text-gray-400">Lululemon</div>
              <div className="text-2xl font-bold text-gray-400">Stanford</div>
              <div className="text-2xl font-bold text-gray-400">GoHighLevel</div>
              <div className="text-2xl font-bold text-gray-400">Snow Oral Care</div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="animate-bounce">
            <button
              onClick={() => scrollToSection('problem')}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <ArrowDown className="w-8 h-8 mx-auto" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}