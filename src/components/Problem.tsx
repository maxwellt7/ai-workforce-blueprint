'use client'

import { useState } from 'react'
import React from 'react'
import { Clock, AlertTriangle, TrendingDown, Users, MessageSquare } from 'lucide-react'

export default function Problem() {
  const [activeTab, setActiveTab] = useState(0)

  const painPoints = [
    {
      icon: Clock,
      title: "You're Still the Bottleneck",
      description: "Every decision flows through you. Every client email. Every project detail. You thought once you hit $30K months you'd feel different... but you're working 60-hour weeks.",
      stats: "78% of entrepreneurs work more hours as they scale"
    },
    {
      icon: TrendingDown,
      title: "Your Competitors Are Moving Faster",
      description: "While you're manually responding to leads, they're responding instantly. While you're personalizing one email at a time, they're personalizing at scale.",
      stats: "Response time under 1 minute increases conversion by 391%"
    },
    {
      icon: Users,
      title: "Good People Are Expensive & Hard to Find",
      description: "You need to hire, train, manage, and hope they don't leave. Plus benefits, office space, and the drama that comes with humans.",
      stats: "Average cost to replace an employee: $15,000"
    },
    {
      icon: AlertTriangle,
      title: "Your Systems Break When Things Get Complex",
      description: "Traditional automation fails the moment something unexpected happens. Edge cases break everything. You're back to doing it manually.",
      stats: "90% of automation projects fail within 2 years"
    }
  ]

  return (
    <section id="problem" className="py-24 bg-gradient-to-b from-gray-900 to-black">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-display mb-6">
            Here's What Nobody Tells You About the{' '}
            <span className="gradient-text">"Hustle" Phase</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            You think once you hit $10K months you'll feel different... Then it's $30K... Then $100K... 
            But the truth is this: <strong className="text-white">It never ends.</strong>
          </p>
        </div>

        {/* Story Section */}
        <div className="max-w-4xl mx-auto mb-20">
          <div className="premium-border rounded-2xl p-8 lg:p-12">
            <h3 className="text-2xl font-bold mb-6 text-center">Let me paint you a picture...</h3>
            <div className="prose prose-lg prose-invert max-w-none">
              <p className="text-gray-300 leading-relaxed mb-4">
                Three months ago, I was drowning. Running 4 companies... Paperclip (my AI agent platform)... 
                Attora (my done-for-you service)... VH Labs... And ASL...
              </p>
              <p className="text-gray-300 leading-relaxed mb-4">
                The phone never stopped ringing. Slack notifications at 2 AM. "Urgent" emails piling up 
                faster than I could read them.
              </p>
              <p className="text-gray-300 leading-relaxed mb-6">
                I was making good money... But I felt like a <em className="text-red-400">glorified customer service rep</em> for my own companies.
              </p>
              <div className="text-center">
                <p className="text-xl text-white font-semibold">Sound familiar?</p>
              </div>
            </div>
          </div>
        </div>

        {/* Pain Points Tabs */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Tab Navigation */}
            <div className="space-y-4">
              {painPoints.map((point, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTab(index)}
                  className={`w-full text-left p-6 rounded-xl transition-all duration-300 border ${
                    activeTab === index
                      ? 'border-blue-500 bg-blue-500/10 text-white'
                      : 'border-gray-700 bg-gray-800/30 text-gray-300 hover:border-gray-600'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <point.icon className={`w-8 h-8 ${
                      activeTab === index ? 'text-blue-400' : 'text-gray-500'
                    }`} />
                    <div>
                      <h3 className="font-bold text-lg mb-1">{point.title}</h3>
                      <p className="text-sm opacity-80">{point.stats}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Content Display */}
            <div className="lg:sticky lg:top-8">
              <div className="premium-border rounded-2xl p-8 min-h-[400px] flex flex-col justify-center">
                <div className="mb-6">
                  {React.createElement(painPoints[activeTab].icon, { 
                    className: "w-16 h-16 text-blue-400 mb-4" 
                  })}
                  <h3 className="text-2xl font-bold mb-4">{painPoints[activeTab].title}</h3>
                </div>
                <p className="text-lg text-gray-300 leading-relaxed mb-6">
                  {painPoints[activeTab].description}
                </p>
                <div className="bg-red-900/20 border border-red-800 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="w-5 h-5 text-red-400" />
                    <span className="font-semibold text-red-400">Reality Check</span>
                  </div>
                  <p className="text-red-200 text-sm">{painPoints[activeTab].stats}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* McKinsey Hook */}
        <div className="max-w-4xl mx-auto mt-20">
          <div className="bg-gradient-to-r from-yellow-900/20 to-orange-900/20 border border-yellow-800 rounded-2xl p-8 lg:p-12 text-center">
            <h3 className="text-3xl font-bold mb-6">Here's what changed everything...</h3>
            <p className="text-xl text-gray-200 leading-relaxed mb-6">
              I realized McKinsey just hired <strong className="text-yellow-400">20,000 AI agents</strong>.
              Not to replace their people... But to work alongside them.
            </p>
            <p className="text-lg text-gray-300 mb-6">
              Think about that for a second. The most prestigious consulting firm in the world...
              Just deployed an army of digital workers.
            </p>
            <p className="text-lg text-gray-300">
              While most entrepreneurs are still trying to <em className="text-red-400">"find good people."</em>
            </p>
            
            <div className="mt-8 pt-8 border-t border-yellow-800">
              <p className="text-2xl font-bold text-white mb-2">And that's when it hit me...</p>
              <p className="text-xl text-yellow-200">
                I wasn't running companies. I was running really sophisticated <em>jobs</em>.
              </p>
            </div>
          </div>
        </div>

        {/* Transition to Solution */}
        <div className="text-center mt-20">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-3xl font-bold mb-6 text-white">
              The worst part?
            </h3>
            <div className="space-y-4 text-lg text-gray-300">
              <p><strong className="text-red-400">Your competitors are starting to move differently.</strong></p>
              <p>They're responding to leads <em>instantly</em>...</p>
              <p>Personalizing <em>every interaction</em>...</p>
              <p>Scaling <em>without adding headcount</em>...</p>
            </div>
            <div className="mt-8 p-6 bg-blue-900/20 border border-blue-800 rounded-xl">
              <p className="text-xl font-semibold text-white">
                Because they figured out what you haven't yet...
              </p>
              <p className="text-2xl font-bold gradient-text mt-4">
                This isn't about replacing yourself.
                <br />
                It's about building a workforce that never sleeps.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}