'use client'

import { useState, useEffect } from 'react'
import { ArrowRight, Clock, AlertTriangle, CheckCircle, Star, CreditCard, Users, TrendingUp } from 'lucide-react'

export default function FinalCTA() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  useEffect(() => {
    // Set urgent deadline (6 hours from now)
    const deadline = new Date().getTime() + (6 * 60 * 60 * 1000)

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

  const handleFinalCTA = () => {
    // Track final CTA conversion
    if (typeof window !== 'undefined' && window.fbq) {
      window.fbq('track', 'Purchase', { value: 27, currency: 'USD' })
    }
    
    // Redirect to checkout
    window.open('/checkout', '_blank')
  }

  const realityCheck = [
    "While you're reading this... Your competitors are deploying digital workforces.",
    "McKinsey hired 20,000 AI agents.",
    "Google is using AI for 25% of new code.",
    "Netflix uses AI for content recommendations.", 
    "Amazon uses AI for logistics."
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-gray-900 via-black to-gray-900">
      <div className="section-container">
        {/* Reality Check */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-display mb-8">
            Look...
          </h2>
          
          <div className="space-y-6 text-xl lg:text-2xl text-gray-300">
            {realityCheck.map((statement, index) => (
              <p key={index} className="leading-relaxed">
                {statement}
              </p>
            ))}
          </div>
          
          <div className="mt-12 p-8 premium-border rounded-2xl bg-gradient-to-r from-red-900/20 to-orange-900/20">
            <p className="text-2xl lg:text-3xl font-bold text-white mb-4">
              The future isn't coming... It's here.
            </p>
            <p className="text-xl text-gray-300">
              The question is: Are you going to lead... Or get left behind?
            </p>
          </div>
        </div>

        {/* Core Message */}
        <div className="max-w-5xl mx-auto text-center mb-16">
          <div className="premium-border rounded-3xl p-8 lg:p-16 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-cyan-900/20">
            <h3 className="text-3xl lg:text-5xl font-display mb-8 leading-tight">
              <span className="gradient-text">The AI revolution isn't happening TO your industry.</span>
              <br />
              <span className="text-white">It's happening WITH OR WITHOUT you.</span>
            </h3>
            
            <p className="text-xl lg:text-2xl text-gray-300 mb-8">
              But it doesn't have to be complicated...
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="flex items-center justify-center gap-3 text-lg text-gray-300">
                <CheckCircle className="w-6 h-6 text-green-400" />
                <span>You don't need to become a programmer</span>
              </div>
              <div className="flex items-center justify-center gap-3 text-lg text-gray-300">
                <CheckCircle className="w-6 h-6 text-green-400" />
                <span>You don't need expensive developers</span>
              </div>
              <div className="flex items-center justify-center gap-3 text-lg text-gray-300">
                <CheckCircle className="w-6 h-6 text-green-400" />
                <span>You just need the right blueprint</span>
              </div>
            </div>
            
            <p className="text-xl font-semibold text-white">
              And that's exactly what this is.
            </p>
          </div>
        </div>

        {/* Final Urgency */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="premium-border rounded-2xl p-8 lg:p-12 text-center bg-gradient-to-r from-red-900/30 to-orange-900/30 border-red-700">
            <div className="flex items-center justify-center gap-3 mb-6">
              <AlertTriangle className="w-8 h-8 text-red-400" />
              <h3 className="text-3xl font-bold text-white">Final Warning</h3>
              <AlertTriangle className="w-8 h-8 text-red-400" />
            </div>
            
            <p className="text-xl text-gray-200 mb-8">
              Founding member pricing expires in:
            </p>
            
            <div className="flex justify-center items-center gap-8 mb-8">
              <div className="text-center">
                <div className="text-5xl font-bold text-red-400">{timeLeft.hours}</div>
                <div className="text-sm text-gray-400">HOURS</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-red-400">{timeLeft.minutes}</div>
                <div className="text-sm text-gray-400">MINUTES</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-red-400">{timeLeft.seconds}</div>
                <div className="text-sm text-gray-400">SECONDS</div>
              </div>
            </div>
            
            <div className="bg-black/50 rounded-xl p-6 mb-8">
              <p className="text-white font-semibold text-lg mb-2">After the deadline:</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                <div className="flex items-center gap-2">
                  <span className="text-red-400">✗</span>
                  <span className="text-gray-300">Price increases to $97/month</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-red-400">✗</span>
                  <span className="text-gray-300">No more founding member benefits</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-red-400">✗</span>
                  <span className="text-gray-300">Limited spots available</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-red-400">✗</span>
                  <span className="text-gray-300">Join the 200+ person waitlist</span>
                </div>
              </div>
            </div>
            
            <p className="text-yellow-300 font-bold text-xl">
              This opportunity won't come again.
            </p>
          </div>
        </div>

        {/* Main CTA */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <h3 className="text-4xl font-bold text-white mb-8">
            Ready to Build Your <span className="gradient-text">AI Workforce</span>?
          </h3>
          
          <div className="space-y-4 mb-8">
            <div className="flex items-center justify-center gap-3 text-xl text-gray-300">
              <Users className="w-6 h-6 text-blue-400" />
              <span>Deploy your first 3 AI agents in 30 days</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-xl text-gray-300">
              <Clock className="w-6 h-6 text-green-400" />
              <span>Reclaim 10-15 hours per week</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-xl text-gray-300">
              <TrendingUp className="w-6 h-6 text-purple-400" />
              <span>Scale without adding headcount</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-xl text-gray-300">
              <Star className="w-6 h-6 text-yellow-400" />
              <span>Build a business that feels like an asset</span>
            </div>
          </div>
          
          <button
            onClick={handleFinalCTA}
            className="w-full mb-8 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white font-bold py-8 px-12 rounded-2xl transition-all duration-200 hover:scale-105 shadow-2xl text-2xl"
          >
            <div className="flex items-center justify-center gap-4">
              <CreditCard className="w-8 h-8" />
              <div>
                <div>YES MAX, GIVE ME THE AI WORKFORCE BLUEPRINT!</div>
                <div className="text-lg font-normal opacity-90">Secure My Spot - $27/month (Locked Forever)</div>
              </div>
              <ArrowRight className="w-8 h-8" />
            </div>
          </button>
          
          <div className="space-y-3">
            <div className="flex items-center justify-center gap-2 text-green-400">
              <CheckCircle className="w-5 h-5" />
              <span>30-Day Money-Back Guarantee</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-blue-400">
              <Clock className="w-5 h-5" />
              <span>Instant Access After Payment</span>
            </div>
            <p className="text-gray-500 text-sm">
              Secure checkout powered by Stripe • Cancel anytime • No hidden fees
            </p>
          </div>
        </div>

        {/* Risk Reversal */}
        <div className="max-w-4xl mx-auto">
          <div className="premium-border rounded-2xl p-8 lg:p-12 text-center bg-gradient-to-r from-green-900/20 to-blue-900/20 border-green-700">
            <h3 className="text-3xl font-bold text-white mb-6">
              Here's My Promise to You:
            </h3>
            
            <div className="text-lg text-gray-300 space-y-4 mb-8">
              <p>Join The AI Workforce Blueprint...</p>
              <p>Deploy the system for 30 days...</p>
              <p><strong className="text-white">If you don't save at least 10 hours per week...</strong></p>
              <p><strong className="text-white">If you don't see immediate improvements in response time and conversion...</strong></p>
              <p><strong className="text-white">If you don't deploy at least 3 AI agents...</strong></p>
            </div>
            
            <div className="bg-green-900/30 border border-green-800 rounded-xl p-6 mb-8">
              <p className="text-2xl font-bold text-green-400 mb-4">
                I'll refund every penny.
              </p>
              <div className="text-green-300 space-y-2">
                <p>• No questions asked.</p>
                <p>• No hoops to jump through.</p>
                <p>• And you keep everything.</p>
              </div>
            </div>
            
            <p className="text-xl text-white font-semibold mb-4">
              The templates, the training, the bonuses... All yours.
            </p>
            <p className="text-lg text-gray-300">
              Because I'm that confident this will change your business.
            </p>
          </div>
        </div>

        {/* P.S. Section */}
        <div className="max-w-3xl mx-auto mt-20 text-center">
          <div className="bg-gray-900/50 border border-gray-700 rounded-xl p-6">
            <p className="text-gray-400 mb-2">To your digital workforce,</p>
            <p className="text-2xl font-bold text-white mb-4">Max Mayes</p>
            
            <div className="border-t border-gray-700 pt-4">
              <p className="text-lg text-gray-300 mb-2">
                <strong>P.S.</strong> Remember, you get 30 days to try everything risk-free. 
              </p>
              <p className="text-gray-400">
                If you don't deploy at least 3 agents and save 10+ hours per week, 
                I'll refund every penny. The only risk is missing out on founding member pricing.
              </p>
            </div>
          </div>
        </div>

        {/* Final Notice */}
        <div className="max-w-2xl mx-auto mt-12 text-center">
          <p className="text-sm text-gray-500 italic">
            *This page is only available to subscribers of Max's Substack. 
            If you're seeing this, you're already part of the community that gets first access to everything I build.
          </p>
        </div>
      </div>
    </section>
  )
}