import React from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'

const Home: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="py-12 md:py-20 bg-gradient-to-r from-primary to-primary-dark text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-10 md:mb-0">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Next-Gen Perpetual Trading Platform
              </h1>
              <p className="text-xl mb-8 text-gray-100">
                Experience effortless perpetual contract trading with powerful AI-driven tools and analytics.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  variant="secondary" 
                  size="lg"
                  className="font-bold"
                >
                  Start Trading
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="bg-white/10 border-white text-white hover:bg-white/20"
                >
                  Learn More
                </Button>
              </div>
            </div>
            <div className="md:w-1/2 md:pl-10">
              <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm shadow-xl">
                <img 
                  src="https://via.placeholder.com/600x400?text=Trading+Chart" 
                  alt="Trading Platform Preview" 
                  className="rounded-lg w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose PerpetualTrade</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <div className="flex justify-center mb-4">
                <div className="bg-primary-light p-3 rounded-full">
                  <svg className="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z"></path>
                  </svg>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">AI-Powered Trading</h3>
              <p className="text-gray-600">
                Our advanced AI algorithms analyze market trends and provide personalized trading recommendations.
              </p>
            </Card>
            
            <Card className="text-center">
              <div className="flex justify-center mb-4">
                <div className="bg-secondary-light p-3 rounded-full">
                  <svg className="w-8 h-8 text-secondary" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                  </svg>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">Secure & Reliable</h3>
              <p className="text-gray-600">
                Enterprise-grade security with multi-signature wallets and real-time fraud detection.
              </p>
            </Card>
            
            <Card className="text-center">
              <div className="flex justify-center mb-4">
                <div className="bg-accent-light p-3 rounded-full">
                  <svg className="w-8 h-8 text-accent" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z"></path>
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd"></path>
                  </svg>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">Low Fees</h3>
              <p className="text-gray-600">
                Competitive fee structure with volume-based discounts and loyalty rewards.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Market Overview Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Market Overview</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {['BTC/USD', 'ETH/USD', 'SOL/USD', 'AVAX/USD'].map((pair) => (
              <Card key={pair} className="border border-gray-200">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-bold">{pair}</span>
                  <span className={Math.random() > 0.5 ? 'text-success' : 'text-error'}>
                    {Math.random() > 0.5 ? '+' : '-'}{(Math.random() * 5).toFixed(2)}%
                  </span>
                </div>
                <div className="text-2xl font-bold mb-2">
                  ${(Math.random() * 50000).toFixed(2)}
                </div>
                <div className="h-16 bg-gray-100 rounded-md">
                  {/* Placeholder for chart */}
                </div>
              </Card>
            ))}
          </div>
          
          <div className="mt-10 text-center">
            <Button variant="primary">View All Markets</Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Trading?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of traders who have already discovered the benefits of PerpetualTrade.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button 
              variant="secondary" 
              size="lg"
              className="font-bold"
            >
              Create Account
            </Button>
            <Link to="/education">
              <Button 
                variant="outline" 
                size="lg"
                className="bg-white/10 border-white text-white hover:bg-white/20"
              >
                Learn Trading
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
