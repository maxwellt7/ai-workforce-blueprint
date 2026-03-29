'use client'

import { useState, useEffect } from 'react'
import { Check, Clock, AlertTriangle, CreditCard, Shield, Star, ArrowRight } from 'lucide-react'

export default function Pricing() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  useEffect(() => {
    // Set deadline for pricing urgency (24 hours from now)
    const deadline = new Date().getTime() + (24 * 60 * 60 * 1000)

    const timer = setInterval(() => {
      const now = new Date().getTime()
      const distance = deadline - now

      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((distance % (1000 * 60)) / 1000)

      setTimeLeft({ hours, minutes, seconds })

      if (distance < 0) {
        clearInterval(timer)
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const features = [
    "Complete AI Workforce Training ($7,500 value)",
    "Done-For-You Agent Templates ($3,500 value)",
    "CAC Reduction Framework ($2,500 value)", 
    "Weekly Live Implementation Calls ($2,000/month value)",
    "AI Content Pipeline System ($2,000 value)",
    "54-Offer Launch Playbook ($1,997 value)",
    "Personalization Engine Access ($1,500 value)",
    "Voice & Workflow AI Agents ($1,500 value)",
    "Private Community Access ($997/month value)",
    "VIP Onboarding Session ($1,000 value)",
    "Monthly Updates & New Training ($300/month value)"
  ]

  const handleGetStarted = () => {
    // Track conversion event
    if (typeof window !== 'undefined' && window.fbq) {
      window.fbq('track', 'InitiateCheckout')
    }
    
    // Redirect to checkout
    window.open('/checkout', '_blank')
  }

  return (
    <section id="pricing" className="py-24 bg-gradient-to-b from-gray-900 to-black">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-display mb-6">
            <span className="gradient-text">Founding Member Pricing</span>
            <br />
            Ends Soon
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Lock in your AI workforce at the lowest price it will ever be. 
            Price increases to $97/month after the founding member period ends.
          </p>
        </div>

        {/* Countdown Timer */}
        <div className="max-w-2xl mx-auto mb-16">
          <div className="premium-border rounded-2xl p-8 text-center bg-gradient-to-r from-red-900/20 to-orange-900/20 border-red-700">
            <div className="flex items-center justify-center gap-2 mb-4">
              <AlertTriangle className="w-6 h-6 text-red-400" />
              <h3 className="text-2xl font-bold text-white">Founding Member Pricing Ends In:</h3>
            </div>
            <div className="flex justify-center items-center gap-6 text-white">
              <div className="text-center">
                <div className="text-4xl font-bold text-red-400">{timeLeft.hours}</div>
                <div className="text-sm text-gray-400">HOURS</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-red-400">{timeLeft.minutes}</div>
                <div className="text-sm text-gray-400">MINUTES</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-red-400">{timeLeft.seconds}</div>
                <div className="text-sm text-gray-400">SECONDS</div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Pricing Card */}
        <div className="max-w-4xl mx-auto">
          <div className="premium-border rounded-3xl p-8 lg:p-12 relative overflow-hidden">
            {/* Premium Badge */}
            <div className="absolute top-0 right-0 bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-bold py-2 px-8 rounded-bl-2xl">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4" />
                FOUNDING MEMBER
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Pricing Side */}
              <div className="text-center lg:text-left">
                <h3 className="text-3xl font-bold text-white mb-6">The AI Workforce Blueprint</h3>
                
                {/* Price Comparison */}
                <div className="mb-8">
                  <div className="flex items-center justify-center lg:justify-start gap-4 mb-4">
                    <div className="text-2xl text-gray-400 line-through">$97/month</div>
                    <div className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                      SAVE 72%
                    </div>
                  </div>
                  <div className="flex items-baseline justify-center lg:justify-start gap-2">
                    <div className="text-6xl lg:text-8xl font-bold gradient-text">$27</div>
                    <div className="text-xl text-gray-400">/month</div>
                  </div>
                  <p className="text-gray-400 mt-2">Locked in forever. No price increases. Ever.</p>
                </div>

                {/* Value Props */}
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-400" />
                    <span className="text-gray-300">Deploy 3+ AI agents in 30 days</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-400" />
                    <span className="text-gray-300">Save 10-20 hours per week</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-400" />
                    <span className="text-gray-300">Cut customer acquisition costs 15-25%</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-400" />
                    <span className="text-gray-300">Scale without adding headcount</span>
                  </div>
                </div>

                {/* CTA Button */}
                <button 
                  onClick={handleGetStarted}
                  className="w-full btn-primary text-xl py-6 mb-6 hover:scale-105 transform transition-all duration-200"
                >
                  <div className="flex items-center justify-center gap-3">
                    <CreditCard className="w-6 h-6" />
                    Get Started - $27/month
                  </div>
                </button>

                {/* Trust Signals */}
                <div className="space-y-3 text-center">
                  <div className="flex items-center justify-center gap-2 text-green-400">
                    <Shield className="w-4 h-4" />
                    <span className="text-sm">30-Day Money-Back Guarantee</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-blue-400">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">Instant Access After Payment</span>
                  </div>
                  <p className="text-xs text-gray-500">
                    Secure payment powered by Stripe. Cancel anytime.
                  </p>
                </div>
              </div>

              {/* Features Side */}
              <div className="border-l border-gray-700 pl-8">
                <h4 className="text-2xl font-bold text-white mb-6">Everything You Get:</h4>
                <div className="space-y-3 max-h-96 overflow-y-auto custom-scrollbar">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300 text-sm leading-relaxed">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <div className="mt-8 p-4 bg-blue-900/20 border border-blue-800 rounded-lg">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-400 mb-1">$23,847+</div>
                    <div className="text-sm text-blue-300">Total Value</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Teaser */}
        <div className="max-w-4xl mx-auto mt-16">
          <div className="premium-border rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Still have questions?</h3>
            <p className="text-gray-300 mb-6">
              Check out the most common questions from entrepreneurs just like you.
            </p>
            <button
              onClick={() => document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-secondary px-8 py-4 inline-flex items-center gap-3"
            >
              View FAQ Section
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scarcity Notice */}
        <div className="max-w-3xl mx-auto mt-16">
          <div className="bg-gradient-to-r from-yellow-900/20 to-red-900/20 border border-yellow-700 rounded-2xl p-8 text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <AlertTriangle className="w-6 h-6 text-yellow-400" />
              <h3 className="text-xl font-bold text-white">Important Notice</h3>
            </div>
            <p className="text-gray-300 mb-4">
              I'm only accepting <strong className="text-white">50 new members</strong> this month because I personally review every implementation and help troubleshoot issues on our weekly calls.
            </p>
            <p className="text-yellow-300 font-semibold">
              There are currently 200+ people on the waitlist waiting for the next opening.
            </p>
          </div>
        </div>

        {/* Payment Security */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-4 text-gray-400 text-sm">
            <img src="/stripe-logo.png" alt="Stripe" className="h-6 opacity-60" />
            <span>•</span>
            <span>256-bit SSL encryption</span>
            <span>•</span>
            <span>PCI DSS compliant</span>
          </div>
        </div>
      </div>
    </section>
  )
}