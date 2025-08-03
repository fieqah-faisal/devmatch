import React from 'react'
import { Heart, Star, Zap, Trophy } from 'lucide-react'

const EcoPets = () => {
  const pets = [
    {
      name: 'Sprout',
      level: 1,
      type: 'Seedling',
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=300&h=300&fit=crop&crop=center',
      description: 'A young plant just beginning its journey. Feed it tokens to help it grow!',
      xp: 150,
      maxXp: 500,
      traits: ['Beginner', 'Growing', 'Hopeful']
    },
    {
      name: 'Bloom',
      level: 3,
      type: 'Flowering Plant',
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=300&h=300&fit=crop&crop=center',
      description: 'A beautiful flowering plant that attracts beneficial insects and spreads joy.',
      xp: 750,
      maxXp: 1000,
      traits: ['Beautiful', 'Mature', 'Inspiring']
    },
    {
      name: 'Mighty Oak',
      level: 5,
      type: 'Ancient Tree',
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=300&h=300&fit=crop&crop=center',
      description: 'A majestic tree that provides shelter and oxygen. The ultimate eco-warrior!',
      xp: 2000,
      maxXp: 2000,
      traits: ['Legendary', 'Powerful', 'Wise']
    }
  ]

  const rewards = [
    { level: 1, reward: 'Free eco tote bag', icon: Heart },
    { level: 2, reward: '10% discount on sustainable products', icon: Star },
    { level: 3, reward: 'Free train ride voucher', icon: Zap },
    { level: 4, reward: '20% off pharmaceutical essentials', icon: Trophy },
    { level: 5, reward: 'Exclusive partner benefits', icon: Trophy }
  ]

  return (
    <section id="ecopets" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-emerald-50 to-blue-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Heart className="w-4 h-4" />
            <span>EcoPets NFT</span>
          </div>
          
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Meet Your Digital
            <span className="block bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
              Eco Companion
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Every user gets a unique EcoPet NFT that grows and evolves as you feed it with EcoCred tokens. 
            Watch your pet transform while unlocking exclusive rewards!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* EcoPets Gallery */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Evolution Stages</h3>
            
            <div className="space-y-6">
              {pets.map((pet, index) => (
                <div key={index} className="bg-white p-6 rounded-3xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                  <div className="flex items-start space-x-4">
                    <div className="relative">
                      <img
                        src={pet.image}
                        alt={pet.name}
                        className="w-20 h-20 object-cover rounded-2xl"
                      />
                      <div className="absolute -top-2 -right-2 bg-gradient-to-r from-emerald-500 to-blue-600 text-white text-xs font-bold px-2 py-1 rounded-full">
                        Lv.{pet.level}
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-lg font-bold text-gray-900">{pet.name}</h4>
                        <span className="text-sm text-gray-500">{pet.type}</span>
                      </div>
                      
                      <p className="text-gray-600 text-sm mb-3">{pet.description}</p>
                      
                      {/* XP Bar */}
                      <div className="mb-3">
                        <div className="flex justify-between text-xs text-gray-500 mb-1">
                          <span>XP: {pet.xp}/{pet.maxXp}</span>
                          <span>{Math.round((pet.xp / pet.maxXp) * 100)}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-emerald-500 to-blue-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${(pet.xp / pet.maxXp) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                      
                      {/* Traits */}
                      <div className="flex flex-wrap gap-2">
                        {pet.traits.map((trait, traitIndex) => (
                          <span key={traitIndex} className="bg-emerald-100 text-emerald-800 text-xs px-2 py-1 rounded-full">
                            {trait}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Rewards System */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Level Rewards</h3>
            
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
              <div className="space-y-6">
                {rewards.map((reward, index) => (
                  <div key={index} className="flex items-center space-x-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors">
                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold">
                      {reward.level}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <reward.icon className="w-5 h-5 text-emerald-600" />
                        <span className="font-semibold text-gray-900">{reward.reward}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 p-6 bg-gradient-to-r from-emerald-50 to-blue-50 rounded-2xl border border-emerald-200">
                <h4 className="font-bold text-gray-900 mb-2">Pro Tip!</h4>
                <p className="text-gray-600 text-sm">
                  The more you feed your EcoPet, the faster it grows. Higher level pets unlock better rewards 
                  and exclusive partner benefits. Keep taking sustainable actions to keep your pet happy!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default EcoPets
