'use client'

import { useState } from 'react'
import { Star, Quote, TrendingUp, Clock, Users, Target } from 'lucide-react'

export default function Testimonials() {
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  const testimonials = [
    {
      name: "Sarah Chen",
      title: "Digital Agency Owner",
      company: "Growth Labs",
      image: "/testimonials/sarah.jpg", // Placeholder
      quote: "In 30 days, we cut our CAC by 23% and I got my evenings back. Max's agents handle everything while I focus on strategy.",
      results: {
        metric1: { label: "CAC Reduction", value: "23%" },
        metric2: { label: "Time Saved", value: "15 hrs/week" },
        metric3: { label: "Lead Response", value: "< 2 min" }
      },
      category: "Revenue"
    },
    {
      name: "Marcus Johnson", 
      title: "Course Creator",
      company: "Scale Academy",
      image: "/testimonials/marcus.jpg", // Placeholder
      quote: "I was skeptical about AI, but Max's system is different. It's not automation—it's like having a team that never sleeps. Scaled from $15K to $45K months with the same overhead.",
      results: {
        metric1: { label: "Revenue Growth", value: "200%" },
        metric2: { label: "Same Team Size", value: "3 people" },
        metric3: { label: "Customer Satisfaction", value: "94%" }
      },
      category: "Scale"
    },
    {
      name: "Lisa Rodriguez",
      title: "E-commerce Brand Owner", 
      company: "Urban Wellness Co",
      image: "/testimonials/lisa.jpg", // Placeholder
      quote: "Our competitors can't keep up. Our response time and personalization is impossible to match manually. Clients choose us because we feel 'bigger' even though we're still a small team.",
      results: {
        metric1: { label: "Conversion Rate", value: "+35%" },
        metric2: { label: "Response Time", value: "30 sec" },
        metric3: { label: "Win Rate vs Competitors", value: "78%" }
      },
      category: "Competitive Edge"
    },
    {
      name: "David Park",
      title: "Business Consultant", 
      company: "Park Strategy Group",
      image: "/testimonials/david.jpg", // Placeholder
      quote: "Finally broke through my $50K ceiling. The agents handle all the stuff I used to do, so I can focus on the $500/hour work. Hit $78K last month.",
      results: {
        metric1: { label: "Revenue Ceiling Broken", value: "$78K" },
        metric2: { label: "High-Value Focus", value: "90%" },
        metric3: { label: "Profit Margin", value: "+45%" }
      },
      category: "Breakthrough"
    }
  ]

  const categories = [
    { name: "Revenue", icon: TrendingUp, count: 1 },
    { name: "Scale", icon: Target, count: 1 },
    { name: "Competitive Edge", icon: Users, count: 1 },
    { name: "Breakthrough", icon: Clock, count: 1 }
  ]

  const filteredTestimonials = testimonials.filter(t => 
    categories[activeTestimonial] ? t.category === categories[activeTestimonial].name : true
  )

  return (
    <section id="testimonials" className="py-24 bg-gradient-to-b from-black to-gray-900">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-display mb-6">
            Real Results From Real People
            <br />
            <span className="gradient-text">Who Deployed Their AI Workforce</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            These aren't hypothetical results. These are actual numbers from entrepreneurs 
            who went from doing everything manually to having an AI workforce.
          </p>
        </div>

        {/* Category Filter */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((category, index) => (
              <button
                key={index}
                onClick={() => setActiveTestimonial(index)}
                className={`p-4 rounded-xl transition-all duration-300 border ${
                  activeTestimonial === index
                    ? 'border-purple-500 bg-purple-500/10'
                    : 'border-gray-700 bg-gray-800/30 hover:border-gray-600'
                }`}
              >
                <category.icon className={`w-8 h-8 mx-auto mb-2 ${
                  activeTestimonial === index ? 'text-purple-400' : 'text-gray-500'
                }`} />
                <div className="font-semibold text-white">{category.name}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Testimonial Display */}
        <div className="max-w-6xl mx-auto">
          {filteredTestimonials.map((testimonial, index) => (
            <div key={index} className="premium-border rounded-2xl p-8 lg:p-12 mb-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Testimonial Content */}
                <div className="lg:col-span-2">
                  <div className="flex items-start gap-4 mb-6">
                    <Quote className="w-8 h-8 text-blue-400 flex-shrink-0 mt-1" />
                    <blockquote className="text-xl lg:text-2xl text-gray-200 leading-relaxed">
                      "{testimonial.quote}"
                    </blockquote>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-xl">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <div className="font-bold text-xl text-white">{testimonial.name}</div>
                      <div className="text-gray-400">{testimonial.title}</div>
                      <div className="text-sm text-blue-400">{testimonial.company}</div>
                    </div>
                  </div>

                  {/* Star Rating */}
                  <div className="flex items-center gap-1 mt-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                    <span className="text-gray-400 ml-2">5/5 stars</span>
                  </div>
                </div>

                {/* Results Metrics */}
                <div className="space-y-6">
                  <h4 className="text-xl font-bold text-white mb-4">Key Results:</h4>
                  {Object.values(testimonial.results).map((result, idx) => (
                    <div key={idx} className="bg-green-900/20 border border-green-800 rounded-lg p-4">
                      <div className="text-3xl font-bold text-green-400 mb-1">
                        {result.value}
                      </div>
                      <div className="text-sm text-gray-300">{result.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Stats */}
        <div className="max-w-5xl mx-auto mt-20">
          <div className="premium-border rounded-2xl p-8 lg:p-12">
            <h3 className="text-3xl font-bold text-center text-white mb-8">
              Average Results Across All Members:
            </h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold gradient-text mb-2">15-25%</div>
                <div className="text-gray-300">CAC Reduction</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold gradient-text mb-2">10-20</div>
                <div className="text-gray-300">Hours Saved/Week</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold gradient-text mb-2">30-50%</div>
                <div className="text-gray-300">Faster Response Times</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold gradient-text mb-2">3-5x</div>
                <div className="text-gray-300">Scaling Capability</div>
              </div>
            </div>
          </div>
        </div>

        {/* Video Testimonials Tease */}
        <div className="max-w-4xl mx-auto mt-20 text-center">
          <div className="premium-border rounded-2xl p-8 lg:p-12 bg-gradient-to-r from-blue-900/20 to-purple-900/20">
            <h3 className="text-2xl font-bold text-white mb-4">
              Want to see these results in action?
            </h3>
            <p className="text-lg text-gray-300 mb-6">
              Inside the Blueprint, you'll get access to full video case studies showing exactly 
              how each of these entrepreneurs deployed their AI workforce.
            </p>
            <div className="inline-flex items-center gap-2 bg-green-900/30 border border-green-800 rounded-full px-6 py-3">
              <Star className="w-5 h-5 text-green-400" />
              <span className="text-green-400 font-semibold">Member Exclusive Content</span>
            </div>
          </div>
        </div>

        {/* Industry Diversity */}
        <div className="max-w-6xl mx-auto mt-20">
          <h3 className="text-3xl font-bold text-center text-white mb-12">
            This Works Across <span className="gradient-text">Every Industry</span>
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-6 gap-6 text-center">
            {[
              "Digital Agencies",
              "E-commerce", 
              "Consulting",
              "Course Creators",
              "SaaS Companies", 
              "Service Businesses"
            ].map((industry, index) => (
              <div key={index} className="premium-border rounded-xl p-4">
                <div className="text-lg font-semibold text-white">{industry}</div>
                <div className="text-green-400 text-sm mt-2">✓ Proven Results</div>
              </div>
            ))}
          </div>
        </div>

        {/* Social Proof Numbers */}
        <div className="max-w-4xl mx-auto mt-20 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="premium-border rounded-xl p-6">
              <div className="text-3xl font-bold gradient-text mb-2">200+</div>
              <div className="text-gray-300">Active Members</div>
            </div>
            <div className="premium-border rounded-xl p-6">
              <div className="text-3xl font-bold gradient-text mb-2">500+</div>
              <div className="text-gray-300">Agents Deployed</div>
            </div>
            <div className="premium-border rounded-xl p-6">
              <div className="text-3xl font-bold gradient-text mb-2">$5M+</div>
              <div className="text-gray-300">Revenue Impact</div>
            </div>
          </div>
          
          <div className="mt-12">
            <button
              onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary text-xl px-12 py-6 inline-flex items-center gap-3"
            >
              Join These Success Stories
              <Star className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}