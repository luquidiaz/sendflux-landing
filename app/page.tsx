import { Navbar } from '@/components/Navbar'
import Link from 'next/link'
import { MessageSquare, Users, Zap, BarChart3, Shield, Clock, Check } from 'lucide-react'
import { ROUTES } from '@/lib/config'

export default function Home() {
  const plans = [
    {
      name: 'Starter',
      price: '$29',
      description: 'Perfect for small businesses getting started',
      features: [
        '1,000 messages/month',
        '500 contacts',
        'Basic automation',
        'Email support',
        '1 WhatsApp number',
      ],
      highlighted: false,
    },
    {
      name: 'Professional',
      price: '$79',
      description: 'For growing teams with advanced needs',
      features: [
        '10,000 messages/month',
        'Unlimited contacts',
        'Advanced automation',
        'Priority support',
        '3 WhatsApp numbers',
        'Analytics dashboard',
        'Custom workflows',
      ],
      highlighted: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'Tailored solutions for large organizations',
      features: [
        'Unlimited messages',
        'Unlimited contacts',
        'Full automation suite',
        'Dedicated support',
        'Unlimited numbers',
        'Custom integrations',
        'Advanced analytics',
        'SLA guarantee',
      ],
      highlighted: false,
    },
  ]

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 text-primary-700 rounded-full text-sm font-medium mb-8">
              <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse"></span>
              Supercharge your WhatsApp communication
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              The <span className="text-primary-500">simplest</span> way to manage WhatsApp
            </h1>

            <p className="text-xl text-gray-600 mb-12 leading-relaxed">
              Send campaigns, automate responses, and manage all your WhatsApp contacts in one platform.
              No complications, no code required.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={ROUTES.SIGNUP}
                className="px-8 py-4 bg-gradient-to-r from-gray-900 to-gray-700 text-white rounded-xl hover:from-gray-800 hover:to-gray-600 transition-all font-semibold text-lg shadow-lg shadow-gray-900/30 text-center"
              >
                Start free trial →
              </a>
              <button className="px-8 py-4 bg-white text-gray-900 rounded-xl hover:bg-gray-50 transition-colors font-semibold text-lg border-2 border-gray-200">
                Watch demo
              </button>
            </div>

            <p className="text-sm text-gray-500 mt-6">
              No credit card required • Setup in 5 minutes
            </p>
          </div>

          {/* Screenshot/Visual placeholder */}
          <div className="mt-20 relative">
            <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10"></div>
            <div className="aspect-video bg-gradient-to-br from-primary-50 to-primary-100 rounded-2xl shadow-2xl border border-gray-200 flex items-center justify-center">
              <MessageSquare className="w-24 h-24 text-primary-300" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Everything you need to grow
            </h2>
            <p className="text-xl text-gray-600">
              Professional tools designed to make your work easier
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                title: 'Contact Management',
                description: 'Organize your contacts with tags, custom audiences, and advanced segmentation.'
              },
              {
                icon: Zap,
                title: 'Mass Campaigns',
                description: 'Send personalized messages to thousands of contacts with a single click.'
              },
              {
                icon: BarChart3,
                title: 'Real-time Analytics',
                description: 'Track your campaign performance with detailed metrics and reports.'
              },
              {
                icon: Clock,
                title: 'Scheduled Messages',
                description: 'Schedule your messages for the perfect moment. Complete automation.'
              },
              {
                icon: Shield,
                title: 'Safe & Reliable',
                description: 'Your data is protected with end-to-end encryption.'
              },
              {
                icon: MessageSquare,
                title: 'Automatic Flows',
                description: 'Create message sequences that send automatically based on actions.'
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl border border-gray-200 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Simple, transparent pricing
            </h2>
            <p className="text-xl text-gray-600">
              Choose the plan that best fits your needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`rounded-2xl p-8 border-2 ${
                  plan.highlighted
                    ? 'border-primary-500 bg-gradient-to-b from-primary-50 to-white shadow-xl scale-105'
                    : 'border-gray-200 bg-white'
                } transition-all hover:shadow-lg`}
              >
                {plan.highlighted && (
                  <div className="inline-block px-3 py-1 bg-primary-500 text-white text-sm font-semibold rounded-full mb-4">
                    Most Popular
                  </div>
                )}

                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {plan.name}
                </h3>
                <p className="text-gray-600 mb-6">
                  {plan.description}
                </p>

                <div className="mb-6">
                  <span className="text-5xl font-bold text-gray-900">
                    {plan.price}
                  </span>
                  {plan.price !== 'Custom' && (
                    <span className="text-gray-600">/month</span>
                  )}
                </div>

                <a
                  href={plan.price === 'Custom' ? '#' : ROUTES.SIGNUP}
                  className={`w-full py-3 px-6 rounded-xl font-semibold transition-all text-center block ${
                    plan.highlighted
                      ? 'bg-gradient-to-r from-gray-900 to-gray-700 text-white hover:from-gray-800 hover:to-gray-600 shadow-lg shadow-gray-900/20'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  {plan.price === 'Custom' ? 'Contact sales' : 'Start free trial'}
                </a>

                <ul className="mt-8 space-y-4">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Ready to supercharge your communication?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join hundreds of businesses already using SendFlux
          </p>
          <a
            href={ROUTES.SIGNUP}
            className="inline-block px-8 py-4 bg-gradient-to-r from-gray-900 to-gray-700 text-white rounded-xl hover:from-gray-800 hover:to-gray-600 transition-all font-semibold text-lg shadow-lg shadow-gray-900/30"
          >
            Start free trial →
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-gray-900">SendFlux</span>
            </div>
            <p className="text-gray-600 text-sm">
              © 2026 SendFlux. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
