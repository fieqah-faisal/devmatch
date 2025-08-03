import React from 'react'
import { CheckCircle, ArrowRight } from 'lucide-react'

const HowItWorks = () => {
  const steps = [
    {
      step: '01',
      title: 'Connect Your Wallet',
      description: 'Link your MetaMask wallet to start your sustainable journey. New to crypto? No problem - we support social login too.',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=300&fit=crop&crop=center'
    },
    {
      step: '02',
      title: 'Take Sustainable Actions',
      description: 'Use public transport, recycle, join cleanups, or participate in other eco-friendly activities. Check in through our app.',
      image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&h=300&fit=crop&crop=center'
    },
    {
      step: '03',
      title: 'Earn EcoCred Tokens',
      description: 'Our smart contracts automatically mint tokens for verified sustainable actions. Watch your balance grow with every good deed.',
      image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=300&fit=crop&crop=center'
    },
    {
      step: '04',
      title: 'Feed Your EcoPet',
      description: 'Use tokens to feed and grow your unique EcoPet NFT. As it levels up, you unlock better rewards and exclusive benefits.',
      image: 'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=400&h=300&fit=crop&crop=center'
    }
  ]

  return (
    <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <CheckCircle className="w-4 h-4" />
            <span>How It Works</span>
          </div>
          
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Start Your Sustainable Journey
            <span className="block bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
              in 4 Simple Steps
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Getting started with EcoCred is easy. Follow these simple steps to begin earning tokens 
            and making a positive impact on the environment.
          </p>
        </div>

        <div className="space-y-16">
          {steps.map((step, index) => (
            <div key={index} className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12`}>
              {/* Content */}
              <div className="flex-1 space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-blue-600 rounded-2xl flex items-center justify-center text-white text-xl font-bold">
                    {step.step}
                  </div>
                  <div className="h-px bg-gradient-to-r from-emerald-500 to-blue-600 flex-1 max-w-20"></div>
                </div>
                
                <h3 className="text-3xl font-bold text-gray-900">
                  {step.title}
                </h3>
                
                <p className="text-lg text-gray-600 leading-relaxed">
                  {step.description}
                </p>

                {index < steps.length - 1 && (
                  <div className="flex items-center space-x-2 text-emerald-600 font-medium">
                    <span>Next Step</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                )}
              </div>

              {/* Image */}
              <div className="flex-1">
                <div className="relative">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-full h-80 object-cover rounded-3xl shadow-2xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-blue-500/10 rounded-3xl"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
