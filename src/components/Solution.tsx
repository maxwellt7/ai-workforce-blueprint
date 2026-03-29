'use client'

import { useState } from 'react'
import React from 'react'
import { 
  Bot, 
  TrendingUp, 
  Clock, 
  Target, 
  MessageSquare, 
  Settings, 
  FileText, 
  Users,
  CheckCircle,
  ArrowRight
} from 'lucide-react'

export default function Solution() {
  const [activeAgent, setActiveAgent] = useState(0)

  const agents = [
    {
      icon: TrendingUp,
      name: "Revenue Agents",
      description: "Handle lead qualification, follow-up, and personalization",
      result: "Cut our CAC by 20% across 4 different brands",
      features: [
        "Instant lead response (under 60 seconds)",
        "Personalized follow-up sequences",
        "Lead scoring and qualification",
        "CRM integration and data sync"
      ],
      metrics: {
        responseTime: "< 1 minute",
        conversionLift: "+23%",
        leadsHandled: "500+ daily"
      }
    },
    {
      icon: Settings,
      name: "Operations Agents",
      description: "Manage workflows, handle edge cases, coordinate between systems",
      result: "Running my entire Paperclip operation right now",
      features: [
        "Complex workflow management",
        "Exception handling and escalation",
        "System coordination and monitoring",
        "Performance optimization"
      ],
      metrics: {
        uptime: "99.8%",
        tasksAutomated: "1,200+",
        errorReduction: "-85%"
      }
    },
    {
      icon: FileText,
      name: "Content Agents",
      description: "Create, optimize, and distribute content across all channels",
      result: "My Limitless pendant records everything, agents turn it into content automatically",
      features: [
        "Audio-to-article conversion",
        "Multi-platform distribution",
        "SEO optimization",
        "Brand voice consistency"
      ],
      metrics: {
        articlesPerWeek: "15+",
        platforms: "5",
        engagement: "+40%"
      }
    },
    {
      icon: Users,
      name: "Sales Agents",
      description: "Qualify prospects, book calls, handle objections, and close deals",
      result: "Having full sales conversations right now",
      features: [
        "Intelligent conversation flow",
        "Objection handling",
        "Calendar integration",
        "Deal tracking and follow-up"
      ],
      metrics: {
        callsBooked: "50+ weekly",
        showRate: "78%",
        closeRate: "+35%"
      }
    }
  ]

  const realTimeActivities = [
    "Responding to 12 new leads",
    "Writing tomorrow's Substack article", 
    "Optimizing ad campaigns for 3 clients",
    "Handling customer support tickets",
    "Booking strategy calls",
    "Following up with prospects"
  ]

  return (
    <section id="solution" className="py-24 bg-gradient-to-b from-black to-gray-900">
      <div className="section-container">
        {/* Story Introduction */}
        <div className="max-w-4xl mx-auto text-center mb-20">
          <h2 className="text-4xl lg:text-6xl font-display mb-8">
            <span className="gradient-text">The Breakthrough Moment</span>
          </h2>
          
          <div className="premium-border rounded-2xl p-8 lg:p-12 mb-12">
            <h3 className="text-2xl font-bold mb-6">Three months ago, I deployed my first AI agent.</h3>
            <div className="text-left max-w-3xl mx-auto space-y-4 text-lg text-gray-300">
              <p>It was simple... Just handled lead qualification for one of my companies.</p>
              <p>But something interesting happened...</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8 p-6 bg-green-900/20 border border-green-800 rounded-xl">
                <div className="text-center">
                  <div className="text-green-400 font-bold text-2xl">Hours → Seconds</div>
                  <div className="text-sm text-gray-400">Response Time</div>
                </div>
                <div className="text-center">
                  <div className="text-green-400 font-bold text-2xl">+40%</div>
                  <div className="text-sm text-gray-400">Lead Quality</div>
                </div>
                <div className="text-center">
                  <div className="text-green-400 font-bold text-2xl">+23%</div>
                  <div className="text-sm text-gray-400">Conversion Rate</div>
                </div>
              </div>
              <p>But here's the crazy part... <strong className="text-white">I didn't even notice at first.</strong></p>
              <p>The agent was just... working. In the background. 24/7.</p>
              <p>No breaks. No sick days. No attitude problems. <strong className="text-green-400">Just results.</strong></p>
            </div>
            
            <div className="mt-8 pt-8 border-t border-gray-700">
              <p className="text-2xl font-bold text-white">That's when I realized...</p>
              <p className="text-xl text-blue-400 mt-2">
                <strong>I wasn't building a business anymore.</strong>
                <br />
                <strong>I was building a digital workforce.</strong>
              </p>
            </div>
          </div>
        </div>

        {/* Framework Overview */}
        <div className="max-w-6xl mx-auto mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-5xl font-display mb-6">
              The AI Workforce Blueprint isn't about automation...
              <br />
              It's about <span className="gradient-text">amplification</span>.
            </h3>
            <p className="text-xl text-gray-300">
              Most people think AI is about using ChatGPT to write emails... That's like using a Ferrari to deliver pizza.
            </p>
          </div>

          {/* Agent Types Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Agent Navigation */}
            <div className="space-y-4">
              {agents.map((agent, index) => (
                <button
                  key={index}
                  onClick={() => setActiveAgent(index)}
                  className={`w-full text-left p-6 rounded-xl transition-all duration-300 border ${
                    activeAgent === index
                      ? 'border-purple-500 bg-purple-500/10'
                      : 'border-gray-700 bg-gray-800/30 hover:border-gray-600'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <agent.icon className={`w-10 h-10 ${
                      activeAgent === index ? 'text-purple-400' : 'text-gray-500'
                    }`} />
                    <div>
                      <h3 className="font-bold text-xl text-white">{agent.name}</h3>
                      <p className="text-gray-400">{agent.description}</p>
                      <p className="text-sm text-green-400 mt-1">✓ {agent.result}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Agent Details */}
            <div className="lg:sticky lg:top-8">
              <div className="premium-border rounded-2xl p-8 min-h-[500px]">
                <div className="flex items-center gap-4 mb-6">
                  {React.createElement(agents[activeAgent].icon, { 
                    className: "w-12 h-12 text-purple-400" 
                  })}
                  <h3 className="text-2xl font-bold">{agents[activeAgent].name}</h3>
                </div>
                
                <p className="text-lg text-gray-300 mb-6">{agents[activeAgent].description}</p>
                
                <div className="bg-green-900/20 border border-green-800 rounded-lg p-4 mb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="font-semibold text-green-400">Real Result</span>
                  </div>
                  <p className="text-green-200">{agents[activeAgent].result}</p>
                </div>

                <div className="space-y-4 mb-6">
                  <h4 className="font-semibold text-white">Key Capabilities:</h4>
                  {agents[activeAgent].features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <CheckCircle className="w-4 h-4 text-blue-400 flex-shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-4 p-4 bg-gray-800/30 rounded-lg">
                  {Object.entries(agents[activeAgent].metrics).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <div className="font-bold text-white">{value}</div>
                      <div className="text-xs text-gray-400 capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Real-Time Activity */}
        <div className="max-w-4xl mx-auto">
          <div className="premium-border rounded-2xl p-8 lg:p-12 text-center">
            <h3 className="text-3xl font-bold mb-6">
              This isn't theory. This isn't a course about prompts.
              <br />
              <span className="gradient-text">This is the exact system running my businesses today.</span>
            </h3>
            
            <p className="text-xl text-gray-300 mb-8">While I write this email... My agents are:</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {realTimeActivities.map((activity, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-3 p-4 bg-blue-900/20 border border-blue-800 rounded-lg"
                >
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-gray-200">{activity}</span>
                </div>
              ))}
            </div>
            
            <div className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 border border-purple-700 rounded-xl p-8">
              <p className="text-2xl font-bold text-white mb-4">
                It's like having a team of 20 people...
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl mb-2">💸</div>
                  <p className="text-purple-200">Without the overhead</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl mb-2">🎭</div>
                  <p className="text-purple-200">Without the drama</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl mb-2">🎯</div>
                  <p className="text-purple-200">Without the management headaches</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA to Next Section */}
        <div className="text-center mt-20">
          <button
            onClick={() => document.getElementById('value-stack')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary text-xl px-12 py-6 inline-flex items-center gap-3"
          >
            Show Me The Complete System
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  )
}