'use client'

import { useState } from 'react'
import SearchBar from '@/components/SearchBar'
import BusinessCard from '@/components/BusinessCard'
import { searchPlaces } from '@/lib/places'

interface Business {
  place_id: string
  name: string
  rating: number
  user_ratings_total: number
  vicinity: string
  types: string[]
}

interface FriendReview {
  name: string
  degree: 1 | 2 | 3
  rating: number
  text: string
  date: string
}

// Mock friend reviews for demo - randomly assign to some businesses
function generateMockReviews(): FriendReview[] {
  const reviews: FriendReview[] = [
    { name: 'Sarah K.', degree: 1, rating: 5, text: 'Best coffee in town! Go here every morning.', date: '2 days ago' },
    { name: 'Mike R.', degree: 1, rating: 4, text: 'Good food, service was a bit slow but worth the wait.', date: '1 week ago' },
    { name: 'Jenny L.', degree: 2, rating: 5, text: 'Amazing experience! Highly recommend.', date: '3 days ago' },
    { name: 'Tom B.', degree: 2, rating: 3, text: 'Its okay, nothing special but decent prices.', date: '2 weeks ago' },
    { name: 'Lisa M.', degree: 3, rating: 4, text: 'Nice atmosphere, will definitely come back.', date: '5 days ago' },
  ]
  const count = Math.floor(Math.random() * 3)
  return reviews.slice(0, count)
}

export default function Home() {
  const [businesses, setBusinesses] = useState<Business[]>([])
  const [friendReviewsMap, setFriendReviewsMap] = useState<Record<string, FriendReview[]>>({})
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)

  const handleSearch = async (query: string, location: string) => {
    setLoading(true)
    setSearched(true)
    try {
      const results = await searchPlaces(query, location)
      setBusinesses(results)
      
      // Generate mock friend reviews for demo
      const reviewsMap: Record<string, FriendReview[]> = {}
      results.forEach((biz: Business) => {
        if (Math.random() > 0.4) { // 60% chance of having friend reviews
          reviewsMap[biz.place_id] = generateMockReviews()
        }
      })
      setFriendReviewsMap(reviewsMap)
    } catch (error) {
      console.error('Search failed:', error)
    }
    setLoading(false)
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-indigo-50 to-white pb-20">
      {/* Header */}
      <header className="bg-indigo-600 text-white py-6 px-4 shadow-lg">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <span className="text-3xl">🔮</span> TrustCircle
          </h1>
          <p className="text-indigo-200 text-sm mt-1">Reviews from people you trust</p>
        </div>
      </header>

      {/* Search Section */}
      <div className="max-w-2xl mx-auto px-4 py-6">
        <SearchBar onSearch={handleSearch} />

        {/* Results */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-indigo-600 border-t-transparent"></div>
            <p className="mt-2 text-gray-600">Searching...</p>
          </div>
        )}

        {!loading && searched && businesses.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No businesses found. Try a different search.
          </div>
        )}

        {!loading && businesses.length > 0 && (
          <div className="space-y-4 mt-6">
            <p className="text-sm text-gray-500">{businesses.length} results found</p>
            {businesses.map((business) => (
              <BusinessCard 
                key={business.place_id} 
                business={business}
                friendReviews={friendReviewsMap[business.place_id] || []}
              />
            ))}
          </div>
        )}

        {!searched && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h2 className="text-xl font-semibold text-gray-700">Find Trusted Businesses</h2>
            <p className="text-gray-500 mt-2">Search for restaurants, coffee shops, services...</p>
            <p className="text-indigo-600 mt-1 text-sm font-medium">See reviews from your network first!</p>
          </div>
        )}
      </div>

      {/* Bottom Nav (PWA style) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-2 px-4 shadow-lg">
        <div className="max-w-2xl mx-auto flex justify-around">
          <button className="flex flex-col items-center text-indigo-600 py-1">
            <span className="text-xl">🔍</span>
            <span className="text-xs font-medium">Search</span>
          </button>
          <button className="flex flex-col items-center text-gray-400 py-1">
            <span className="text-xl">👥</span>
            <span className="text-xs">Friends</span>
          </button>
          <button className="flex flex-col items-center text-gray-400 py-1">
            <span className="text-xl">⭐</span>
            <span className="text-xs">My Reviews</span>
          </button>
          <button className="flex flex-col items-center text-gray-400 py-1">
            <span className="text-xl">👤</span>
            <span className="text-xs">Profile</span>
          </button>
        </div>
      </nav>
    </main>
  )
}
