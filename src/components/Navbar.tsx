import React from 'react'
import { Link } from 'react-router-dom'
import { ConnectButton } from '@rainbow-me/rainbowkit'

const Navbar: React.FC = () => {
  return (
    <nav className="bg-primary text-white p-4 flex justify-between items-center">
      <div className="flex items-center space-x-4">
        <Link to="/" className="text-2xl font-bold">PerpetualTrade</Link>
        <Link to="/education" className="hover:underline">Education</Link>
      </div>
      <ConnectButton />
    </nav>
  )
}

export default Navbar