import React from 'react'
import { Coins, Smartphone, Gift, BarChart3, Shield, Globe } from 'lucide-react'

const Features = () => {
  const features = [
    {
      icon: Smartphone,
      title: 'Action Tracking',
      description: 'Simply check in when you use public transport or complete sustainable actions. Our smart system automatically verifies and rewards your eco-friendly choices.',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-100'
    },
    {
      icon: Coins,
      title: 'Token Generation',
      description: 'Each sustainable action mints EcoCred tokens using smart contracts. Your positive impact is immediately converted into valuable blockchain assets.',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      icon: Gift,
      title: 'Token Redemption',
      description: 'Redeem tokens for real rewards like free train rides, discount coupons, eco-friendly products, and exclusive partner benefits.',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      icon: BarChart3,
      title: 'Profile Dashboard',
      description: 'Track your token balance, view your sustainability impact, monitor your EcoPet\'s growth, and see your contribution to environmental goals.',
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    },
    {
      icon: Shield,
      title: 'Blockchain Security',
      description: 'Built on Oasis Sapphire Testnet with confidential EVM technology, ensuring your data privacy while maintaining transparency.',
      color: 'text-red-600',
      bgColor: 'bg-red-100'
    },
    {
      icon: Globe,
      title: 'Global Impact',
      description: 'Join a worldwide community of eco-warriors. Your tokens are portable and recognized across platforms, making sustainability borderless.',
      color: 'text-teal-600',
      bgColor: 'bg-teal-100'
    }
  ]

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Coins className="w-4 h-4" />
            <span>Key Features</span>
          </div>
          
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Everything You Need for
            <span className="block bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
              Sustainable Living
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our comprehensive platform makes it easy to track, reward, and gamify your sustainable actions 
            while building a better future for everyone.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="group bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-emerald-200">
              <div className={`inline-flex items-center justify-center w-16 h-16 ${feature.bgColor} rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className={`w-8 h-8 ${feature.color}`} />
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
