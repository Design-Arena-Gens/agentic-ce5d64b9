'use client'

import { useState } from 'react'
import { Heart } from 'lucide-react'

interface Product {
  id: number
  name: string
  price: number
  image: string
  category: string
}

interface ProductCardProps {
  product: Product
  onAddToCart: (product: Product) => void
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [isLiked, setIsLiked] = useState(false)

  return (
    <div className="group relative">
      <div className="relative overflow-hidden rounded-lg bg-gray-200 aspect-[3/4] mb-4">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
          <span className="text-gray-500 text-lg font-semibold">{product.name}</span>
        </div>
        <button
          onClick={() => setIsLiked(!isLiked)}
          className="absolute top-4 right-4 bg-white rounded-full p-2 hover:scale-110 transition"
        >
          <Heart
            size={20}
            className={isLiked ? 'fill-red-500 text-red-500' : 'text-gray-700'}
          />
        </button>
        <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition"></div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-semibold text-lg">{product.name}</h3>
            <p className="text-gray-500 text-sm">{product.category}</p>
          </div>
          <p className="font-bold text-lg">${product.price}</p>
        </div>

        <button
          onClick={() => onAddToCart(product)}
          className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition font-medium"
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}
