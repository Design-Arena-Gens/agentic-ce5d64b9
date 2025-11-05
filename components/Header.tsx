'use client'

import { useState } from 'react'
import { ShoppingBag, Menu, X, Search, User } from 'lucide-react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <button
              className="md:hidden mr-4"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <h1 className="text-2xl font-bold">StyleHub</h1>
          </div>

          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-gray-700 hover:text-black font-medium">Men</a>
            <a href="#" className="text-gray-700 hover:text-black font-medium">Women</a>
            <a href="#" className="text-gray-700 hover:text-black font-medium">Kids</a>
            <a href="#" className="text-gray-700 hover:text-black font-medium">Sale</a>
          </nav>

          <div className="flex items-center space-x-4">
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <Search size={20} />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <User size={20} />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full relative">
              <ShoppingBag size={20} />
              <span className="absolute top-0 right-0 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t">
            <a href="#" className="block py-2 text-gray-700 hover:text-black font-medium">Men</a>
            <a href="#" className="block py-2 text-gray-700 hover:text-black font-medium">Women</a>
            <a href="#" className="block py-2 text-gray-700 hover:text-black font-medium">Kids</a>
            <a href="#" className="block py-2 text-gray-700 hover:text-black font-medium">Sale</a>
          </nav>
        )}
      </div>
    </header>
  )
}
