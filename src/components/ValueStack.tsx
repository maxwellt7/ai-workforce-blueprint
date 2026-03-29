'use client'

import { CheckCircle, ArrowRight, Star } from 'lucide-react'

export default function ValueStack() {
  const valueItems = [
    {
      title: "The Complete AI Workforce Training",
      description: "The exact system I use to run 4 companies simultaneously. Every template, every workflow, every integration.",
      value: "$7,500",
      highlights: ["18+ Agent Templates", "Complete Setup Guides", "Integration Walkthroughs"]
    },
    {
      title: "Done-For-You AI Agent Templates",
      description: "Ready-to-deploy agents for Paperclip/OpenClaw that handle revenue, operations, content, and sales.",
      value: "$3,500", 
      highlights: ["Revenue Agents", "Operations Agents", "Content Agents", "Sales Agents"]
    },
    {
      title: "The CAC Reduction Framework",
      description: "The personalization engine that cuts acquisition costs 20% (currently running for $500M+ in annual revenue).",
      value: "$2,500",
      highlights: ["Personalization Engine", "First-Party Data Optimization", "Conversion Tracking"]
    },
    {
      title: "Weekly Live Implementation Calls",
      description: "Every Wednesday, I personally help you deploy and optimize your AI workforce.",
      value: "$2,000/month",
      highlights: ["Direct Access to Max", "Group Problem Solving", "Real-Time Optimization"]
    },
    {
      title: "The AI Content Pipeline System", 
      description: "Limitless → Substack → X automation. Never manually create content again.",
      value: "$2,000",
      highlights: ["Voice-to-Article AI", "Multi-Platform Publishing", "Brand Voice Training"]
    },
    {
      title: "54-Offer Launch Playbook",
      description: "Templates from 54+ real launches with real revenue data. Every funnel, every email, every ad.",
      value: "$1,997",
      highlights: ["Funnel Templates", "Email Sequences", "Ad Copy Library"]
    },
    {
      title: "Personalization Engine Access",
      description: "First-party data optimization that makes every customer interaction feel custom.",
      value: "$1,500",
      highlights: ["Dynamic Content", "Behavioral Triggers", "Custom Audiences"]
    },
    {
      title: "Voice & Workflow AI Agents",
      description: "Done-for-you setup for phone calls, SMS, email, and complex workflows.",
      value: "$1,500",
      highlights: ["Voice AI Setup", "SMS Automation", "Workflow Design"]
    },
    {
      title: "Private Community of AI Operators",
      description: "Network with other entrepreneurs deploying AI at scale.",
      value: "$997/month",
      highlights: ["Exclusive Community", "Peer Learning", "Success Stories"]
    },
    {
      title: "VIP Onboarding Strategy Session",
      description: "We'll map out your specific AI workforce deployment plan.",
      value: "$1,000",
      highlights: ["1:1 Strategy Call", "Custom Deployment Plan", "Priority Support"]
    },
    {
      title: "Monthly Updates & New Training",
      description: "As I deploy new agents and systems, you get immediate access.",
      value: "$300/month",
      highlights: ["Latest AI Developments", "New Agent Types", "Updated Strategies"]
    }
  ]

  const totalValue = 23847

  return (
    <section id="value-stack" className="py-24 bg-gradient-to-b from-gray-900 to-black">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-display mb-6">
            When you join The AI Workforce Blueprint today,
            <br />
            <span className="gradient-text">you get everything</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            The complete system, templates, training, and ongoing support to build your digital workforce
          </p>
        </div>

        {/* Value Stack */}
        <div className="max-w-5xl mx-auto">
          <div className="space-y-6 mb-12">
            {valueItems.map((item, index) => (
              <div 
                key={index}
                className="premium-border rounded-xl p-6 lg:p-8 hover:border-purple-500/50 transition-all duration-300 group"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
                      <h3 className="text-xl lg:text-2xl font-bold text-white group-hover:text-purple-300 transition-colors">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-gray-300 mb-4 text-lg">
                      {item.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {item.highlights.map((highlight, idx) => (
                        <span 
                          key={idx}
                          className="text-sm px-3 py-1 bg-blue-900/30 border border-blue-800 rounded-full text-blue-300"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold gradient-text mb-1">
                      {item.value}
                    </div>
                    <div className="text-sm text-gray-400">value</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Total Value */}
          <div className="premium-border rounded-2xl p-8 lg:p-12 text-center mb-12 bg-gradient-to-r from-purple-900/20 to-blue-900/20 border-purple-700">
            <div className="flex items-center justify-center gap-4 mb-6">
              <Star className="w-8 h-8 text-yellow-400" />
              <h3 className="text-3xl font-bold text-white">Total Value</h3>
              <Star className="w-8 h-8 text-yellow-400" />
            </div>
            <div className="text-6xl lg:text-8xl font-bold gradient-text mb-4">
              ${totalValue.toLocaleString()}+
            </div>
            <p className="text-xl text-gray-300">
              That's the value of everything you get when you join today
            </p>
          </div>

          {/* Pricing Reveal */}
          <div className="premium-border rounded-2xl p-8 lg:p-12 text-center bg-gradient-to-r from-green-900/20 to-blue-900/20 border-green-700">
            <h3 className="text-2xl font-bold text-white mb-4">Your Investment Today:</h3>
            <div className="flex items-center justify-center gap-6 mb-6">
              <div className="text-4xl text-gray-400 line-through">$97/month</div>
              <div className="text-6xl lg:text-8xl font-bold gradient-text">$27</div>
              <div className="text-2xl text-gray-300">/month</div>
            </div>
            <div className="inline-flex items-center gap-2 bg-red-900/30 border border-red-800 rounded-full px-6 py-3 mb-6">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-red-400 font-semibold">Founding Member Pricing - Limited Time</span>
            </div>
            <p className="text-lg text-gray-300 mb-8">
              Less than the cost of a nice dinner. Locked in forever. No price increases. Ever.
            </p>
            <button className="btn-primary text-xl px-12 py-6 inline-flex items-center gap-3">
              Secure My Founding Member Spot
              <ArrowRight className="w-6 h-6" />
            </button>
          </div>

          {/* Guarantee */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-3 bg-blue-900/20 border border-blue-800 rounded-full px-6 py-3">
              <CheckCircle className="w-5 h-5 text-blue-400" />
              <span className="text-blue-300 font-semibold">30-Day Money-Back Guarantee</span>
            </div>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              If you don't deploy at least 3 AI agents and save 10+ hours per week in 30 days, 
              I'll refund every penny. No questions asked. Keep everything.
            </p>
          </div>
        </div>

        {/* Social Proof Teaser */}
        <div className="max-w-4xl mx-auto mt-20">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-white mb-4">
              But don't just take my word for it...
            </h3>
            <p className="text-lg text-gray-300">
              Here's what's happening for people who've already deployed their AI workforce:
            </p>
          </div>
          
          <button
            onClick={() => document.getElementById('testimonials')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-secondary w-full text-xl py-6 flex items-center justify-center gap-3"
          >
            See Real Results From Real People
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  )
}