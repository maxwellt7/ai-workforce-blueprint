"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, CheckCircle, Star, Users, TrendingUp, Clock, Shield } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl mx-auto"
          >
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight text-white mb-8">
              Build a Digital Workforce That Makes Your Business{" "}
              <span className="bg-gradient-to-r from-blue-400 to-yellow-400 bg-clip-text text-transparent">Impossible to Compete With</span>
            </h1>
            
            <p className="text-xl lg:text-2xl text-gray-300 leading-relaxed mb-12 max-w-4xl mx-auto">
              The same AI systems I use to run 4 companies simultaneously—and how you can deploy them in the next 30 days
            </p>

            {/* Video Placeholder */}
            <div className="relative max-w-4xl mx-auto mb-12">
              <div className="video-placeholder aspect-video rounded-2xl mb-8 cursor-pointer hover:scale-[1.02] transition-transform duration-300">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-blue-600 rounded-full p-6 hover:bg-blue-700 transition-colors">
                    <Play className="w-8 h-8 text-white ml-1" />
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center group">
                JOIN THE AI WORKFORCE
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-lg font-medium transition-all duration-200 border border-white/20 hover:border-white/40">
                Learn More
              </button>
            </div>

            <p className="text-sm text-gray-400">
              ⚡ Founding member pricing ends April 30th • No contracts, cancel anytime
            </p>
          </motion.div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <section className="py-12 bg-white/5 border-y border-white/10">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          >
            <div>
              <div className="text-3xl font-bold text-white mb-2">$100M+</div>
              <div className="text-gray-400">Client Revenue Generated</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-2">54+</div>
              <div className="text-gray-400">Successful Launches</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-2">18+</div>
              <div className="text-gray-400">AI Agents Running</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-2">20%</div>
              <div className="text-gray-400">Average CAC Reduction</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-3xl lg:text-5xl font-bold leading-tight text-white mb-8"
            >
              While You're Stuck in the Old Way of Thinking...
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl lg:text-2xl text-gray-300 leading-relaxed"
            >
              Your competitors are building digital workforces that operate 24/7
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="bg-white/5 rounded-2xl p-8 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 border-l-4 border-red-500">
                <h3 className="text-xl font-semibold text-white mb-3">❌ The OLD Way</h3>
                <ul className="space-y-2 text-gray-300">
                  <li>• Every decision flows through you</li>
                  <li>• 60+ hour weeks with no end in sight</li>
                  <li>• Can't scale without expensive headcount</li>
                  <li>• Competing with outdated weapons</li>
                  <li>• Missing leads because you're asleep</li>
                </ul>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-6"
            >
              <div className="bg-white/5 rounded-2xl p-8 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 border-l-4 border-green-500">
                <h3 className="text-xl font-semibold text-white mb-3">✅ The AI Workforce Way</h3>
                <ul className="space-y-2 text-gray-300">
                  <li>• Digital workforce that never sleeps</li>
                  <li>• Instant response to every opportunity</li>
                  <li>• Scale without management headaches</li>
                  <li>• Personalize at impossible speeds</li>
                  <li>• 20% reduction in customer acquisition costs</li>
                </ul>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-center mt-16"
          >
            <div className="inline-flex items-center gap-2 bg-yellow-500/20 text-yellow-300 px-6 py-3 rounded-full border border-yellow-500/30">
              <TrendingUp className="w-5 h-5" />
              <span className="font-semibold">McKinsey just hired 20,000 AI agents. What are you doing?</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-blue-900/20 to-purple-900/20">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-3xl lg:text-5xl font-bold leading-tight text-white mb-8"
            >
              The AI Workforce Blueprint Isn't About Automation...
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl lg:text-2xl text-gray-300 leading-relaxed"
            >
              It's about <span className="bg-gradient-to-r from-blue-400 to-yellow-400 bg-clip-text text-transparent font-semibold">amplification</span>. 
              Building a digital workforce that makes your business impossible to compete with.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="max-w-3xl mx-auto"
          >
            <div className="bg-white/5 rounded-2xl p-12 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mx-auto mb-6 flex items-center justify-center">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl lg:text-3xl font-bold text-white mb-6">Currently Running 4 Companies With 18+ AI Agents</h3>
              <p className="text-lg text-gray-300 leading-relaxed mb-8">
                While I write this email, my agents are responding to leads, writing content, 
                optimizing campaigns, handling support, and closing deals. It's like having 
                a team of 20 people without the overhead, drama, or management headaches.
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-300">
                <span className="bg-white/10 px-3 py-1 rounded-full">Paperclip</span>
                <span className="bg-white/10 px-3 py-1 rounded-full">Attora</span>
                <span className="bg-white/10 px-3 py-1 rounded-full">VH Labs</span>
                <span className="bg-white/10 px-3 py-1 rounded-full">ASL</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4-Step System */}
      <section className="py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-3xl lg:text-5xl font-bold leading-tight text-white mb-8"
            >
              The 4-Step AI Workforce System
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl lg:text-2xl text-gray-300 leading-relaxed"
            >
              The exact system I use to run 4 companies simultaneously
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "DEPLOY",
                subtitle: "Revenue Agents",
                description: "AI agents that handle lead qualification, instant responses, and personalization at scale.",
                icon: <TrendingUp className="w-8 h-8" />
              },
              {
                step: "02", 
                title: "AUTOMATE",
                subtitle: "Operations Agents",
                description: "Workflow management, edge case handling, and system coordination without human intervention.",
                icon: <Clock className="w-8 h-8" />
              },
              {
                step: "03",
                title: "SCALE",
                subtitle: "Content Agents", 
                description: "Automated content pipeline from your Limitless recordings to published articles and social posts.",
                icon: <Users className="w-8 h-8" />
              },
              {
                step: "04",
                title: "DOMINATE",
                subtitle: "Sales Agents",
                description: "Full sales conversations, objection handling, and deal closing while you sleep.",
                icon: <Star className="w-8 h-8" />
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 rounded-2xl p-8 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 text-center group hover:scale-105"
              >
                <div className="text-blue-400 text-2xl font-bold mb-4">{item.step}</div>
                <div className="text-blue-400 mb-2 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="text-2xl lg:text-3xl font-bold text-white mb-2 text-xl">{item.title}</h3>
                <h4 className="text-lg font-semibold text-blue-400 mb-4">{item.subtitle}</h4>
                <p className="text-gray-300 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Value Stack */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-purple-900/20 to-blue-900/20">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-3xl lg:text-5xl font-bold leading-tight text-white mb-8"
            >
              Everything You Get Inside The AI Workforce Blueprint
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl lg:text-2xl text-gray-300 leading-relaxed"
            >
              The complete system running my 4 companies, ready to deploy in your business
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {[
              { title: "The Complete AI Workforce Training", value: "$7,500", description: "The exact system I use to run 4 companies simultaneously. Every template, workflow, and integration." },
              { title: "Done-For-You AI Agent Templates", value: "$3,500", description: "Ready-to-deploy agents for Paperclip/OpenClaw that handle revenue, operations, content, and sales." },
              { title: "The CAC Reduction Framework", value: "$2,500", description: "The personalization engine that cuts acquisition costs 20% (currently running for $500M+ revenue)." },
              { title: "Weekly Live Implementation Calls", value: "$2,000/mo", description: "Every Wednesday, I personally help you deploy and optimize your AI workforce." },
              { title: "The AI Content Pipeline System", value: "$2,000", description: "Limitless → Substack → X automation. Never manually create content again." },
              { title: "54-Offer Launch Playbook", value: "$1,997", description: "Templates from 54+ real launches with real revenue data. Every funnel, email, and ad." },
              { title: "Personalization Engine Access", value: "$1,500", description: "First-party data optimization that makes every customer interaction feel custom." },
              { title: "Voice & Workflow AI Agents", value: "$1,500", description: "Done-for-you setup for phone calls, SMS, email, and complex workflows." },
              { title: "Private Community of AI Operators", value: "$997/mo", description: "Network with other entrepreneurs deploying AI at scale." },
              { title: "VIP Onboarding Strategy Session", value: "$1,000", description: "We'll map out your specific AI workforce deployment plan." }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 rounded-2xl p-8 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 flex items-start gap-4"
              >
                <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-white">{item.title}</h3>
                    <span className="text-blue-400 font-bold text-sm">{item.value}</span>
                  </div>
                  <p className="text-gray-300 text-sm">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="bg-white/5 rounded-2xl p-8 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 max-w-lg mx-auto">
              <div className="text-3xl font-bold text-white mb-2">Total Value: $23,847+</div>
              <div className="text-gray-400 mb-4 line-through text-lg">Regular Price: $97/month</div>
              <div className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-yellow-400 bg-clip-text text-transparent mb-4">$27/month</div>
              <div className="text-green-400 text-sm">Founding Member Pricing • Locked In Forever</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-3xl lg:text-5xl font-bold leading-tight text-white mb-8"
            >
              Your Investment vs Your Results
            </motion.h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="bg-white/5 rounded-2xl p-12 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 text-center border-2 border-blue-500/50"
            >
              <div className="inline-flex items-center gap-2 bg-blue-500/20 text-blue-300 px-4 py-2 rounded-full text-sm font-semibold mb-8">
                <Star className="w-4 h-4" />
                FOUNDING MEMBER SPECIAL
              </div>
              
              <div className="mb-8">
                <div className="text-gray-400 text-lg mb-2">Instead of $97/month</div>
                <div className="text-6xl font-bold bg-gradient-to-r from-blue-400 to-yellow-400 bg-clip-text text-transparent mb-2">$27</div>
                <div className="text-gray-300 text-xl">/month</div>
                <div className="text-green-400 text-sm font-semibold">Locked in forever • No price increases</div>
              </div>

              <div className="space-y-4 mb-8 text-left max-w-md mx-auto">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-gray-300">Deploy 3-5 AI agents in 30 days</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-gray-300">Save 10-15 hours per week immediately</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-gray-300">Cut customer acquisition costs 15-25%</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-gray-300">Weekly live calls with Max personally</span>
                </div>
              </div>

              <button className="bg-blue-600 hover:bg-blue-700 text-white px-12 py-4 rounded-lg font-semibold text-xl transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center group mb-6 mx-auto">
                GET INSTANT ACCESS
                <ArrowRight className="ml-2 h-6 w-6 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="text-sm text-gray-400">
                ⏰ Founding member pricing ends April 30th • 30-day money-back guarantee
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-green-900/20 to-blue-900/20">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="bg-white/5 rounded-2xl p-8 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all duration-300"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-blue-600 rounded-2xl mx-auto mb-6 flex items-center justify-center">
                <Shield className="w-10 h-10 text-white" />
              </div>
              
              <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6">Iron-Clad 30-Day Guarantee</h2>
              
              <p className="text-lg text-gray-300 leading-relaxed mb-8">
                Deploy the system for 30 days. If you don't save at least 10 hours per week, 
                don't see immediate improvements in response time and conversion, and don't 
                deploy at least 3 AI agents...
              </p>
              
              <div className="text-2xl font-bold text-green-400 mb-4">
                I'll refund every penny. No questions asked.
              </div>
              
              <p className="text-gray-300">
                And you keep everything. The templates, training, bonuses—all yours.
                Because I'm that confident this will change your business.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-3xl lg:text-5xl font-bold leading-tight text-white text-center mb-16"
            >
              Frequently Asked Questions
            </motion.h2>

            <div className="space-y-4">
              {[
                {
                  q: "I'm not technical enough for this...",
                  a: "Neither was I. I was swinging hammers 5 years ago. If a construction guy can deploy 18+ AI agents, you can deploy 3-5. Everything is done-for-you. Copy, paste, deploy."
                },
                {
                  q: "I don't have time to learn another system...",
                  a: "This doesn't add to your workload—it removes it. Your first agent will save 3-5 hours per week. After 30 days, you'll have more time than you've had in years."
                },
                {
                  q: "What if I can't make it work for my business?",
                  a: "I've deployed this across construction, agencies, e-commerce, courses, consulting, and SaaS. It works because it's workflow-based, not industry-specific. Plus, 30-day guarantee."
                },
                {
                  q: "How is this different from regular automation?",
                  a: "Most automation breaks when something changes. AI agents adapt, handle edge cases, and get smarter over time. This isn't 'if this, then that'—it's intelligent workflow management."
                }
              ].map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/5 rounded-2xl p-8 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all duration-300"
                >
                  <h3 className="font-semibold text-white text-lg mb-3">{faq.q}</h3>
                  <p className="text-gray-300 leading-relaxed">{faq.a}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-blue-900/40 to-purple-900/40">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <h2 className="text-3xl lg:text-5xl font-bold leading-tight text-white mb-8">
                The AI Revolution Isn't Coming...
                <br />
                <span className="bg-gradient-to-r from-blue-400 to-yellow-400 bg-clip-text text-transparent">It's Here.</span>
              </h2>
              
              <p className="text-xl lg:text-2xl text-gray-300 leading-relaxed mb-12 max-w-3xl mx-auto">
                While you're reading this, your competitors are deploying digital workforces. 
                McKinsey hired 20,000 AI agents. The question is: are you going to lead or get left behind?
              </p>

              <div className="bg-white/5 rounded-2xl p-12 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 max-w-2xl mx-auto">
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-yellow-400 bg-clip-text text-transparent mb-4">Ready to Dominate?</div>
                
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-12 py-4 rounded-lg font-semibold text-xl transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center group mb-6 mx-auto">
                  JOIN THE AI WORKFORCE NOW
                  <ArrowRight className="ml-2 h-6 w-6 group-hover:translate-x-1 transition-transform" />
                </button>
                
                <div className="text-sm text-gray-400 space-y-1">
                  <div>✅ 30-day money-back guarantee</div>
                  <div>✅ Founding member pricing: $27/month (reg. $97)</div>
                  <div>✅ Deploy your first agent in 7 days</div>
                </div>
              </div>

              <div className="mt-12 text-center">
                <p className="text-gray-300 text-lg mb-2">
                  Still have questions? DM "WORKFORCE" for personal answers.
                </p>
                <p className="text-sm text-gray-400">
                  From the desk of Max Mayes • Building the future, one AI agent at a time.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}