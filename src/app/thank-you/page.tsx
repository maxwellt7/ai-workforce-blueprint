'use client'

import { useEffect } from 'react'
import { 
  CheckCircle, 
  ArrowRight, 
  Calendar, 
  Users, 
  FileText, 
  Bot,
  Star,
  Clock,
  Mail,
  Download
} from 'lucide-react'

export default function ThankYouPage() {
  useEffect(() => {
    // Track purchase conversion
    if (typeof window !== 'undefined' && window.fbq) {
      window.fbq('track', 'Purchase', {
        value: 27,
        currency: 'USD',
        content_name: 'AI Workforce Blueprint'
      })
    }

    // Send welcome email trigger (in real implementation)
    // API call to your backend to trigger onboarding sequence
  }, [])

  const nextSteps = [
    {
      icon: Mail,
      title: "Check Your Email",
      description: "You'll receive login credentials and setup instructions within 2 minutes.",
      time: "Now"
    },
    {
      icon: Calendar,
      title: "Book Your VIP Onboarding",
      description: "Schedule your 1:1 strategy session to map out your AI workforce deployment.",
      time: "Next 24 hours"
    },
    {
      icon: Bot,
      title: "Deploy Your First Agent",
      description: "Follow the getting started guide to set up your first revenue agent.",
      time: "Week 1"
    },
    {
      icon: Users,
      title: "Join Weekly Implementation Call",
      description: "Attend your first live call this Wednesday for hands-on help.",
      time: "This Wednesday"
    }
  ]

  const quickWins = [
    "Access the private community and introduce yourself",
    "Download the Quick Start Checklist",
    "Watch the 'Your First 7 Days' orientation video",
    "Set up your Paperclip/OpenClaw account"
  ]

  const bonuses = [
    {
      icon: FileText,
      title: "54-Offer Launch Playbook",
      description: "Templates from real launches with revenue data",
      value: "$1,997 value"
    },
    {
      icon: Bot,
      title: "Voice Agent Templates",
      description: "Ready-to-deploy phone and SMS agents", 
      value: "$1,500 value"
    },
    {
      icon: Users,
      title: "CAC Reduction Framework",
      description: "Cut acquisition costs by 20%+",
      value: "$2,500 value"
    }
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <div className="section-container py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Success Animation */}
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-green-500 to-blue-500 rounded-full mb-6">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
          </div>

          <h1 className="text-4xl lg:text-6xl font-display mb-6">
            Welcome to the <span className="gradient-text">AI Workforce</span>
          </h1>
          
          <p className="text-xl lg:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            You've just joined an exclusive community of entrepreneurs building digital workforces 
            that make their businesses impossible to compete with.
          </p>

          {/* Order Confirmation */}
          <div className="premium-border rounded-2xl p-8 mb-12 bg-gradient-to-r from-green-900/20 to-blue-900/20 border-green-700">
            <h2 className="text-2xl font-bold text-white mb-4">Order Confirmed! 🎉</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400">$27/month</div>
                <div className="text-sm text-gray-400">Locked Forever</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400">$23,847+</div>
                <div className="text-sm text-gray-400">Total Value</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400">30 Days</div>
                <div className="text-sm text-gray-400">Money-Back Guarantee</div>
              </div>
            </div>
          </div>

          {/* Immediate Access */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <button className="btn-primary text-lg py-6 flex items-center justify-center gap-3">
              <Download className="w-6 h-6" />
              Access Member Area
            </button>
            <button className="btn-secondary text-lg py-6 flex items-center justify-center gap-3">
              <Calendar className="w-6 h-6" />
              Book VIP Onboarding
            </button>
          </div>
        </div>
      </div>

      {/* Next Steps */}
      <div className="section-container py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl lg:text-5xl font-display text-center mb-12">
            Your <span className="gradient-text">Next Steps</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {nextSteps.map((step, index) => (
              <div key={index} className="premium-border rounded-xl p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg p-3">
                    <step.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-bold text-white">{step.title}</h3>
                      <span className="text-sm text-blue-400 bg-blue-900/20 px-3 py-1 rounded-full">
                        {step.time}
                      </span>
                    </div>
                    <p className="text-gray-300">{step.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Wins */}
          <div className="premium-border rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6 text-center">
              Quick Wins for Your First Hour
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {quickWins.map((win, index) => (
                <div key={index} className="flex items-center gap-3 p-4 bg-gray-800/30 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span className="text-gray-300">{win}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bonus Content */}
      <div className="section-container py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl lg:text-5xl font-display text-center mb-12">
            <span className="gradient-text">Bonus Content</span> Unlocked
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {bonuses.map((bonus, index) => (
              <div key={index} className="premium-border rounded-xl p-6 text-center">
                <bonus.icon className="w-12 h-12 text-purple-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">{bonus.title}</h3>
                <p className="text-gray-300 mb-4">{bonus.description}</p>
                <div className="text-green-400 font-semibold">{bonus.value}</div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-xl text-gray-300 mb-6">
              All bonus content is available in your member area right now.
            </p>
            <button className="btn-primary text-xl px-12 py-6">
              Explore All Content
            </button>
          </div>
        </div>
      </div>

      {/* Community Welcome */}
      <div className="section-container py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl lg:text-5xl font-display mb-8">
            Welcome to the <span className="gradient-text">Community</span>
          </h2>
          
          <p className="text-xl text-gray-300 mb-8">
            You're now part of an exclusive group of entrepreneurs building AI-powered businesses. 
            The community is where the real magic happens.
          </p>

          <div className="premium-border rounded-2xl p-8 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold gradient-text">200+</div>
                <div className="text-gray-400">Active Members</div>
              </div>
              <div>
                <div className="text-3xl font-bold gradient-text">500+</div>
                <div className="text-gray-400">AI Agents Deployed</div>
              </div>
              <div>
                <div className="text-3xl font-bold gradient-text">$5M+</div>
                <div className="text-gray-400">Revenue Impact</div>
              </div>
            </div>
          </div>

          <button className="btn-primary text-xl px-12 py-6 mb-12">
            Join Community Chat
          </button>

          {/* Max's Personal Message */}
          <div className="premium-border rounded-2xl p-8 bg-gradient-to-r from-blue-900/20 to-purple-900/20">
            <h3 className="text-2xl font-bold text-white mb-4">A Personal Message from Max</h3>
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              "I'm excited to work with you personally over the next 30 days to build your AI workforce. 
              This isn't just another course - it's the beginning of a transformation that will change 
              how you think about business forever. See you on Wednesday's call!"
            </p>
            <div className="text-xl font-bold gradient-text">- Max Mayes</div>
          </div>
        </div>
      </div>

      {/* Support */}
      <div className="section-container py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-white mb-8">Need Help Getting Started?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="premium-border rounded-xl p-6">
              <Mail className="w-8 h-8 text-blue-400 mx-auto mb-4" />
              <h3 className="font-bold text-white mb-2">Email Support</h3>
              <p className="text-gray-400 mb-4">Get help within 24 hours</p>
              <button className="btn-secondary w-full">Contact Support</button>
            </div>
            <div className="premium-border rounded-xl p-6">
              <Users className="w-8 h-8 text-purple-400 mx-auto mb-4" />
              <h3 className="font-bold text-white mb-2">Community Help</h3>
              <p className="text-gray-400 mb-4">Ask questions, share wins</p>
              <button className="btn-secondary w-full">Join Discussion</button>
            </div>
            <div className="premium-border rounded-xl p-6">
              <Calendar className="w-8 h-8 text-green-400 mx-auto mb-4" />
              <h3 className="font-bold text-white mb-2">Weekly Calls</h3>
              <p className="text-gray-400 mb-4">Live help every Wednesday</p>
              <button className="btn-secondary w-full">View Schedule</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}