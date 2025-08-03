import React from 'react'
import { Code, Shield, Zap, Globe } from 'lucide-react'

const TechStack = () => {
  const technologies = [
    {
      category: 'Frontend',
      icon: Code,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      items: [
        { name: 'React.js', description: 'Dynamic user interface for EcoPet interactions' },
        { name: 'HTML/CSS/JavaScript', description: 'Static website foundation' },
        { name: 'Ethers.js', description: 'Smart contract connection and Web3 integration' }
      ]
    },
    {
      category: 'Blockchain',
      icon: Shield,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-100',
      items: [
        { name: 'Solidity', description: 'Smart contracts for token minting and NFT management' },
        { name: 'ERC-20 Tokens', description: 'EcoCred token standard for rewards' },
        { name: 'ERC-721 NFTs', description: 'EcoPet NFAs with XP and evolution tracking' }
      ]
    },
    {
      category: 'Development',
      icon: Zap,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      items: [
        { name: 'Hardhat/Remix IDE', description: 'Smart contract development and deployment' },
        { name: 'Oasis Sapphire Testnet', description: 'Confidential EVM with privacy protection' },
        { name: 'MetaMask Integration', description: 'Wallet connection for token interactions' }
      ]
    },
    {
      category: 'Features',
      icon: Globe,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
      items: [
        { name: 'Privacy-First', description: 'Confidential smart contracts protect user data' },
        { name: 'Cross-Platform', description: 'Tokens recognized across multiple platforms' },
        { name: 'Scalable', description: 'Built for global expansion beyond Malaysia' }
      ]
    }
  ]

  const smartContracts = [
    {
      name: 'EcoCredToken.sol',
      type: 'ERC-20',
      description: 'Manages EcoCred token minting and rewards for sustainable actions',
      functions: ['mint()', 'transfer()', 'balanceOf()', 'approve()']
    },
    {
      name: 'EcoPet.sol',
      type: 'ERC-721',
      description: 'NFT contract storing pet data, XP levels, and evolution stages',
      functions: ['feedPet()', 'getLevel()', 'levelUp()', 'evolve()']
    }
  ]

  return (
    <section id="technology" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-gray-100 text-gray-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Code className="w-4 h-4" />
            <span>Technology Stack</span>
          </div>
          
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Built with Cutting-Edge
            <span className="block bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
              Blockchain Technology
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            EcoCred leverages the latest Web3 technologies to create a secure, scalable, 
            and privacy-focused platform for sustainable action rewards.
          </p>
        </div>

        {/* Technology Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {technologies.map((tech, index) => (
            <div key={index} className="bg-gray-50 p-6 rounded-3xl hover:shadow-lg transition-all duration-300">
              <div className={`inline-flex items-center justify-center w-12 h-12 ${tech.bgColor} rounded-2xl mb-4`}>
                <tech.icon className={`w-6 h-6 ${tech.color}`} />
              </div>
              
              <h3 className="text-lg font-bold text-gray-900 mb-4">{tech.category}</h3>
              
              <div className="space-y-3">
                {tech.items.map((item, itemIndex) => (
                  <div key={itemIndex}>
                    <div className="font-semibold text-gray-900 text-sm">{item.name}</div>
                    <div className="text-gray-600 text-xs">{item.description}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Smart Contracts */}
        <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-3xl border border-gray-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Smart Contracts Architecture</h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {smartContracts.map((contract, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-bold text-gray-900">{contract.name}</h4>
                  <span className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-3 py-1 rounded-full">
                    {contract.type}
                  </span>
                </div>
                
                <p className="text-gray-600 text-sm mb-4">{contract.description}</p>
                
                <div className="space-y-2">
                  <div className="text-sm font-semibold text-gray-900">Key Functions:</div>
                  <div className="flex flex-wrap gap-2">
                    {contract.functions.map((func, funcIndex) => (
                      <code key={funcIndex} className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded font-mono">
                        {func}
                      </code>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 p-6 bg-gradient-to-r from-emerald-50 to-blue-50 rounded-2xl border border-emerald-200">
            <h4 className="font-bold text-gray-900 mb-2">Why Oasis Sapphire?</h4>
            <p className="text-gray-600 text-sm">
              We chose Oasis Sapphire Testnet for its confidential EVM capabilities, allowing us to protect user privacy 
              while maintaining blockchain transparency. This ensures your personal data and usage patterns remain secure 
              while still enabling token rewards and NFT interactions.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TechStack
