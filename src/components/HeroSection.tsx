import React from 'react'
import { Link } from 'react-router-dom'

const HeroSection: React.FC = () => {
  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/5 z-0"></div>
      
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-secondary/5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-center">
          {/* Hero content */}
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-gray-800">
              <span className="text-primary">Smart</span> Perpetual Trading
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-600 max-w-lg">
              Effortless perpetual contract trading with powerful AI-driven tools to maximize your strategy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/education" 
                className="bg-primary hover:bg-primary/90 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 text-center"
              >
                Start Learning
              </Link>
              <button 
                className="bg-white hover:bg-gray-100 text-primary border border-primary font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
              >
                Try Demo Trading
              </button>
            </div>
            
            {/* Trust indicators */}
            <div className="mt-12 flex items-center space-x-6">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-secondary mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-600">Secure Trading</span>
              </div>
              <div className="flex items-center">
                <svg className="w-5 h-5 text-secondary mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-600">AI-Powered</span>
              </div>
            </div>
          </div>
          
          {/* Hero image/chart mockup */}
          <div className="md:w-1/2">
            <div className="bg-white p-4 rounded-xl shadow-lg">
              <div className="bg-gray-100 rounded-lg p-2 mb-4">
                <div className="flex justify-between items-center mb-4">
                  <div className="font-semibold text-gray-800">BTC/USD Perpetual</div>
                  <div className="text-green-500 font-semibold">+2.45%</div>
                </div>
                <div className="h-64 w-full bg-white rounded-lg relative overflow-hidden">
                  {/* Mock chart - this would be replaced with a real chart component */}
                  <svg viewBox="0 0 100 30" className="w-full h-full">
                    <path
                      d="M0,30 L1,28 L2,29 L3,26 L4,25 L5,24 L6,25 L7,24 L8,22 L9,20 L10,19 L11,18 L12,17 L13,18 L14,16 L15,15 L16,14 L17,13 L18,14 L19,13 L20,12 L21,13 L22,12 L23,11 L24,12 L25,10 L26,9 L27,8 L28,7 L29,8 L30,7 L31,6 L32,7 L33,6 L34,5 L35,6 L36,5 L37,4 L38,5 L39,4 L40,3 L41,4 L42,3 L43,2 L44,3 L45,2 L46,1 L47,2 L48,1 L49,0 L50,1 L51,2 L52,3 L53,4 L54,3 L55,4 L56,5 L57,6 L58,5 L59,6 L60,7 L61,8 L62,7 L63,8 L64,9 L65,10 L66,9 L67,10 L68,11 L69,10 L70,11 L71,12 L72,11 L73,12 L74,13 L75,12 L76,13 L77,14 L78,13 L79,14 L80,15 L81,14 L82,15 L83,16 L84,15 L85,16 L86,17 L87,16 L88,17 L89,18 L90,17 L91,18 L92,19 L93,18 L94,19 L95,20 L96,19 L97,20 L98,21 L99,20 L100,21"
                      fill="none"
                      stroke="#10B981"
                      strokeWidth="0.5"
                    />
                    <path
                      d="M0,30 L100,30"
                      strokeDasharray="0.5,0.5"
                      stroke="#E5E7EB"
                      strokeWidth="0.5"
                    />
                    <path
                      d="M0,20 L100,20"
                      strokeDasharray="0.5,0.5"
                      stroke="#E5E7EB"
                      strokeWidth="0.5"
                    />
                    <path
                      d="M0,10 L100,10"
                      strokeDasharray="0.5,0.5"
                      stroke="#E5E7EB"
                      strokeWidth="0.5"
                    />
                  </svg>
                  
                  {/* Price indicators */}
                  <div className="absolute top-2 right-2 bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded">
                    $42,856.78
                  </div>
                </div>
              </div>
              
              {/* Trading controls mockup */}
              <div className="flex space-x-2">
                <button className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded transition-colors duration-200 text-sm flex-1">
                  Buy / Long
                </button>
                <button className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded transition-colors duration-200 text-sm flex-1">
                  Sell / Short
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection

