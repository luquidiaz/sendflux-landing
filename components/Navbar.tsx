import Link from 'next/link'
import { MessageSquare } from 'lucide-react'
import { ROUTES } from '@/lib/config'

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">SendFlux</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-gray-600 hover:text-gray-900 transition-colors">
              Features
            </Link>
            <Link href="#pricing" className="text-gray-600 hover:text-gray-900 transition-colors">
              Pricing
            </Link>
            <Link href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
              Contact
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={ROUTES.LOGIN}
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              Sign in
            </a>
            <a
              href={ROUTES.SIGNUP}
              className="px-4 py-2 bg-gradient-to-r from-gray-900 to-gray-700 text-white rounded-lg hover:from-gray-800 hover:to-gray-600 transition-all font-medium shadow-md shadow-gray-900/20"
            >
              Get started
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
