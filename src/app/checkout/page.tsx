'use client'

import { useState, useEffect } from 'react'
import { loadStripe } from '@stripe/stripe-js'
import { 
  CreditCard, 
  Shield, 
  Clock, 
  CheckCircle, 
  ArrowLeft,
  Star,
  Users,
  Calendar,
  FileText,
  Bot
} from 'lucide-react'

// Initialize Stripe
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || '')

export default function CheckoutPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  useEffect(() => {
    // Urgency timer for checkout page
    const deadline = new Date().getTime() + (3 * 60 * 60 * 1000) // 3 hours
    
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Track checkout initiation
      if (typeof window !== 'undefined' && window.fbq) {
        window.fbq('track', 'InitiateCheckout', { 
          content_name: 'AI Workforce Blueprint',
          value: 27,
          currency: 'USD'
        })
      }

      // In a real implementation, you would:
      // 1. Create a Stripe Checkout Session
      // 2. Redirect to Stripe hosted checkout
      // 3. Handle success/cancel redirects
      
      // For demo purposes, simulate checkout
      setTimeout(() => {
        window.location.href = '/thank-you'
      }, 2000)

    } catch (error) {
      console.error('Checkout error:', error)
      setLoading(false)
    }
  }

  const orderItems = [
    {
      name: "The AI Workforce Blueprint",
      description: "Complete AI workforce training and templates",
      price: "$27/month",
      value: "$23,847+ value"
    }
  ]

  const includes = [
    { icon: FileText, text: "Complete AI Workforce Training" },
    { icon: Bot, text: "Done-For-You Agent Templates" },
    { icon: Users, text: "Weekly Live Implementation Calls" },
    { icon: Calendar, text: "VIP Onboarding Session" }
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="bg-gray-900 border-b border-gray-800 py-4">
        <div className="section-container">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => window.history.back()}
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Offer
            </button>
            <h1 className="text-xl font-bold gradient-text">Secure Checkout</h1>
            <div className="flex items-center gap-2 text-green-400">
              <Shield className="w-5 h-5" />
              <span className="text-sm">256-bit SSL</span>
            </div>
          </div>
        </div>
      </div>

      <div className="section-container py-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Order Summary */}
          <div className="order-2 lg:order-1">
            <h2 className="text-2xl font-bold mb-6">Your Order</h2>
            
            {/* Urgency Timer */}
            <div className="premium-border rounded-xl p-6 mb-6 bg-gradient-to-r from-red-900/20 to-orange-900/20 border-red-700">
              <div className="text-center">
                <p className="text-red-400 font-semibold mb-2">⚡ Founding Member Pricing Expires In:</p>
                <div className="flex justify-center gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-red-400">{timeLeft.hours}</div>
                    <div className="text-xs text-gray-400">HRS</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-red-400">{timeLeft.minutes}</div>
                    <div className="text-xs text-gray-400">MIN</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-red-400">{timeLeft.seconds}</div>
                    <div className="text-xs text-gray-400">SEC</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div className="premium-border rounded-xl p-6 mb-6">
              {orderItems.map((item, index) => (
                <div key={index} className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-white">{item.name}</h3>
                    <p className="text-gray-400">{item.description}</p>
                    <p className="text-green-400 text-sm">{item.value}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold gradient-text">{item.price}</div>
                    <div className="text-sm text-gray-400">Locked Forever</div>
                  </div>
                </div>
              ))}
              
              <div className="border-t border-gray-700 pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold">Total Today:</span>
                  <span className="text-2xl font-bold gradient-text">$27/month</span>
                </div>
                <p className="text-sm text-gray-400 text-right">Billed monthly, cancel anytime</p>
              </div>
            </div>

            {/* What's Included */}
            <div className="premium-border rounded-xl p-6">
              <h3 className="font-bold text-lg mb-4">What You Get Instantly:</h3>
              <div className="space-y-3">
                {includes.map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <item.icon className="w-5 h-5 text-blue-400" />
                    <span className="text-gray-300">{item.text}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 p-4 bg-green-900/20 border border-green-800 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="font-semibold text-green-400">30-Day Guarantee</span>
                </div>
                <p className="text-green-200 text-sm">
                  Deploy 3+ agents or get a full refund. No questions asked.
                </p>
              </div>
            </div>
          </div>

          {/* Payment Form */}
          <div className="order-1 lg:order-2">
            <div className="premium-border rounded-xl p-8">
              <h2 className="text-2xl font-bold mb-6">Complete Your Order</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email */}
                <div>
                  <label className="block text-sm font-medium mb-2">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                    placeholder="your@email.com"
                  />
                  <p className="text-xs text-gray-400 mt-1">
                    You'll receive instant access and setup instructions here
                  </p>
                </div>

                {/* Payment Method */}
                <div>
                  <label className="block text-sm font-medium mb-2">Payment Method</label>
                  <div className="premium-border rounded-lg p-4 bg-gray-800/50">
                    <div className="flex items-center gap-3 mb-3">
                      <CreditCard className="w-5 h-5 text-blue-400" />
                      <span className="font-medium">Credit or Debit Card</span>
                    </div>
                    <div className="text-sm text-gray-400">
                      Secure payment powered by Stripe. Your information is encrypted and safe.
                    </div>
                    
                    {/* Placeholder for Stripe Elements */}
                    <div className="mt-4 p-3 bg-gray-700 rounded border-2 border-dashed border-gray-600 text-center text-gray-400">
                      [Stripe Card Element would be embedded here]
                    </div>
                  </div>
                </div>

                {/* Trust Signals */}
                <div className="flex items-center justify-center gap-6 py-4 text-gray-400 text-sm">
                  <div className="flex items-center gap-1">
                    <Shield className="w-4 h-4" />
                    <span>SSL Secured</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <CheckCircle className="w-4 h-4" />
                    <span>PCI Compliant</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>Instant Access</span>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full py-6 rounded-xl font-bold text-xl transition-all duration-200 ${
                    loading
                      ? 'bg-gray-600 cursor-not-allowed'
                      : 'bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 hover:scale-105'
                  }`}
                >
                  {loading ? (
                    <div className="flex items-center justify-center gap-3">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Processing...
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-3">
                      <Star className="w-6 h-6" />
                      Complete Order - $27/month
                    </div>
                  )}
                </button>

                {/* Terms */}
                <p className="text-xs text-gray-500 text-center">
                  By completing your order, you agree to our{' '}
                  <a href="/terms" className="text-blue-400 hover:underline">Terms of Service</a> and{' '}
                  <a href="/privacy" className="text-blue-400 hover:underline">Privacy Policy</a>.
                  You can cancel your subscription anytime from your account settings.
                </p>
              </form>
            </div>

            {/* Security Notice */}
            <div className="mt-6 p-4 premium-border rounded-lg text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Shield className="w-5 h-5 text-green-400" />
                <span className="font-semibold text-green-400">Secure Checkout</span>
              </div>
              <p className="text-sm text-gray-400">
                Your payment information is encrypted and processed securely by Stripe.
                We never store your credit card details.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}