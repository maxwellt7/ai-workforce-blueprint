'use client'

import { useState } from 'react'
import { ChevronDown, ChevronRight, HelpCircle, CheckCircle, Clock, Users } from 'lucide-react'

export default function FAQ() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(0)

  const faqs = [
    {
      category: "Technical",
      icon: HelpCircle,
      question: "I'm not technical enough for this...",
      answer: "Neither was I. I was swinging hammers 5 years ago. If a construction guy from the suburbs can deploy 18+ AI agents... You can definitely deploy 3-5. Plus, everything is done-for-you. Copy, paste, deploy. We provide step-by-step video walkthroughs for every single agent setup. No coding required.",
      highlight: "If Max can do it coming from construction, so can you."
    },
    {
      category: "Time",
      icon: Clock,
      question: "I don't have time to learn another system...",
      answer: "This doesn't add to your workload. It removes it. The first agent you deploy will save you 3-5 hours per week. The second will save another 5-8 hours. After 30 days, you'll have more time than you've had in years. Most members see time savings within the first week of implementation.",
      highlight: "You'll save more time than you spend learning the system."
    },
    {
      category: "Results",
      icon: CheckCircle,
      question: "What if I can't make it work for my business?",
      answer: "I've deployed this across: Construction companies, Digital agencies, E-commerce brands, Course creators, Consultants, SaaS companies. The framework works because it's based on workflows... Not industry-specific tactics. Plus, you get a 30-day money-back guarantee. If you can't deploy at least 3 agents in 30 days... I'll refund every penny. And you keep everything.",
      highlight: "Works across every industry - guaranteed or your money back."
    },
    {
      category: "Technical",
      icon: HelpCircle,
      question: "I tried automation before and it was too complicated...",
      answer: "Most automation fails because it's rigid. When something breaks, everything breaks. AI agents are different. They adapt. They handle edge cases. They get smarter over time. This isn't 'if this, then that' automation... This is intelligent workflow management. The agents actually think through problems instead of just following scripts.",
      highlight: "AI agents adapt and get smarter, unlike rigid automation."
    },
    {
      category: "Support",
      icon: Users,
      question: "What kind of support do I get?",
      answer: "You get weekly live implementation calls with me personally every Wednesday. Plus access to our private community of AI operators. VIP onboarding session to map your specific deployment plan. And monthly updates as I deploy new agents. This isn't a course you buy and forget - it's ongoing support and development.",
      highlight: "Direct access to Max and ongoing support every week."
    },
    {
      category: "Pricing",
      icon: HelpCircle,
      question: "Why is the price so low compared to the value?",
      answer: "Because I'm building a community of AI operators, not just selling a course. The real value comes from the network effect - everyone sharing what works, what doesn't, and new implementations. Plus, I have backend services (Attora) that generate significant revenue. This is about building relationships, not maximizing course sales.",
      highlight: "Community value + backend services allow lower pricing."
    },
    {
      category: "Results",
      icon: CheckCircle,
      question: "How quickly will I see results?",
      answer: "Most members deploy their first agent within 7 days and start seeing time savings immediately. Full AI workforce (3-5 agents) typically deployed within 30 days. CAC reduction and conversion improvements usually visible within the first month. Remember, this is about immediate operational impact, not long-term strategy.",
      highlight: "First results within 7 days, full system within 30 days."
    },
    {
      category: "Technical",
      icon: HelpCircle,
      question: "Do I need special software or tools?",
      answer: "The blueprint works with Paperclip/OpenClaw (which you can access) or you can adapt the principles to other platforms. We provide templates for the most common business tools: CRM integrations, email platforms, calendar systems, etc. No need to switch your entire tech stack.",
      highlight: "Works with existing tools or provided platform access."
    },
    {
      category: "Competitive",
      icon: CheckCircle,
      question: "What if my competitors get this too?",
      answer: "Good question. But here's the thing - most people won't implement. They'll buy, get excited, then never deploy. Even if they do implement, the advantage goes to whoever executes fastest and most completely. McKinsey hired 20,000 AI agents because first-mover advantage is real. Plus, there are only 50 spots this month.",
      highlight: "Execution beats access. First-mover advantage is real."
    },
    {
      category: "Long-term",
      icon: Users,
      question: "Is this a one-time purchase or ongoing?",
      answer: "$27/month gets you everything: new agent templates, weekly calls, community access, monthly updates, and all future developments. Founding members lock in this price forever - no increases ever. Compare that to hiring one employee ($50K+ per year) and you'll see why this is the best business investment you can make.",
      highlight: "Monthly subscription locked at founding price forever."
    }
  ]

  const categories = [
    { name: "All", icon: HelpCircle },
    { name: "Technical", icon: HelpCircle },
    { name: "Results", icon: CheckCircle },
    { name: "Time", icon: Clock },
    { name: "Support", icon: Users }
  ]

  const [activeCategory, setActiveCategory] = useState("All")

  const filteredFAQs = activeCategory === "All" 
    ? faqs 
    : faqs.filter(faq => faq.category === activeCategory)

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index)
  }

  return (
    <section id="faq" className="py-24 bg-gradient-to-b from-black to-gray-900">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-display mb-6">
            <span className="gradient-text">Frequently Asked Questions</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Here are the most common questions from entrepreneurs considering their first AI workforce deployment.
          </p>
        </div>

        {/* Category Filter */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => (
              <button
                key={index}
                onClick={() => setActiveCategory(category.name)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300 ${
                  activeCategory === category.name
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                <category.icon className="w-4 h-4" />
                {category.name}
                <span className="text-xs bg-gray-700 px-2 py-1 rounded-full">
                  {category.name === "All" ? faqs.length : faqs.filter(faq => faq.category === category.name).length}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* FAQ List */}
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {filteredFAQs.map((faq, index) => (
              <div key={index} className="premium-border rounded-xl overflow-hidden">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full p-6 text-left hover:bg-gray-800/50 transition-colors duration-200"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <faq.icon className="w-6 h-6 text-purple-400 flex-shrink-0" />
                      <h3 className="text-lg lg:text-xl font-semibold text-white">
                        {faq.question}
                      </h3>
                    </div>
                    <div className="flex-shrink-0">
                      {openFAQ === index ? (
                        <ChevronDown className="w-6 h-6 text-gray-400" />
                      ) : (
                        <ChevronRight className="w-6 h-6 text-gray-400" />
                      )}
                    </div>
                  </div>
                </button>
                
                {openFAQ === index && (
                  <div className="px-6 pb-6">
                    <div className="pl-10 border-l-2 border-purple-600 ml-3">
                      <p className="text-gray-300 leading-relaxed mb-4">
                        {faq.answer}
                      </p>
                      <div className="bg-blue-900/20 border border-blue-800 rounded-lg p-4">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5 text-blue-400" />
                          <span className="font-semibold text-blue-300">Key Takeaway:</span>
                        </div>
                        <p className="text-blue-200 mt-2">{faq.highlight}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Still Have Questions */}
        <div className="max-w-4xl mx-auto mt-20">
          <div className="premium-border rounded-2xl p-8 lg:p-12 text-center bg-gradient-to-r from-purple-900/20 to-blue-900/20">
            <h3 className="text-3xl font-bold text-white mb-6">
              Still have questions?
            </h3>
            <p className="text-xl text-gray-300 mb-8">
              DM me "WORKFORCE" and I'll personally answer any questions you have.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-secondary px-8 py-4">
                Send DM on X/Twitter
              </button>
              <button className="btn-secondary px-8 py-4">
                Email Max Directly
              </button>
            </div>
            
            <div className="mt-8 pt-8 border-t border-gray-700">
              <p className="text-gray-400 text-sm">
                <strong className="text-white">But don't wait too long.</strong> The window for founding member pricing closes soon, 
                and once it's gone... it's gone forever.
              </p>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="max-w-6xl mx-auto mt-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="premium-border rounded-xl p-6">
              <div className="text-3xl font-bold gradient-text mb-2">30 Day</div>
              <div className="text-gray-300">Money-Back Guarantee</div>
              <div className="text-sm text-gray-500 mt-2">Deploy 3+ agents or full refund</div>
            </div>
            <div className="premium-border rounded-xl p-6">
              <div className="text-3xl font-bold gradient-text mb-2">Weekly</div>
              <div className="text-gray-300">Live Implementation Calls</div>
              <div className="text-sm text-gray-500 mt-2">Direct access to Max every Wednesday</div>
            </div>
            <div className="premium-border rounded-xl p-6">
              <div className="text-3xl font-bold gradient-text mb-2">$27/month</div>
              <div className="text-gray-300">Locked Forever</div>
              <div className="text-sm text-gray-500 mt-2">No price increases for founding members</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}