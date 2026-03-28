'use client'

interface FriendReview {
  name: string
  degree: 1 | 2 | 3
  rating: number
  text: string
  date: string
}

interface Business {
  place_id: string
  name: string
  rating: number
  user_ratings_total: number
  vicinity: string
  types: string[]
}

interface BusinessCardProps {
  business: Business
  friendReviews: FriendReview[]
}

function getDegreeLabel(degree: 1 | 2 | 3) {
  switch (degree) {
    case 1: return '1st'
    case 2: return '2nd'
    case 3: return '3rd'
  }
}

function getDegreeColor(degree: 1 | 2 | 3) {
  switch (degree) {
    case 1: return 'bg-green-100 text-green-700 border-green-200'
    case 2: return 'bg-blue-100 text-blue-700 border-blue-200'
    case 3: return 'bg-gray-100 text-gray-700 border-gray-200'
  }
}

export default function BusinessCard({ business, friendReviews }: BusinessCardProps) {
  const hasNetworkReviews = friendReviews.length > 0

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
      {/* Network badge */}
      {hasNetworkReviews && (
        <div className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-4 py-2 text-sm font-medium">
          👥 {friendReviews.length} friend{friendReviews.length > 1 ? 's' : ''} reviewed this
        </div>
      )}

      <div className="p-4">
        {/* Business info */}
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <h3 className="font-semibold text-lg text-gray-900">{business.name}</h3>
            <p className="text-sm text-gray-500 mt-1">{business.vicinity}</p>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-1">
              <span className="text-yellow-500">★</span>
              <span className="font-semibold">{business.rating?.toFixed(1) || 'N/A'}</span>
            </div>
            <p className="text-xs text-gray-400">{business.user_ratings_total || 0} reviews</p>
          </div>
        </div>

        {/* Friend reviews */}
        {hasNetworkReviews && (
          <div className="mt-4 space-y-3">
            <div className="text-sm font-medium text-gray-700">From your network:</div>
            {friendReviews.map((review, idx) => (
              <div key={idx} className="bg-gray-50 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center text-xs">
                    {review.name[0]}
                  </div>
                  <span className="font-medium text-sm">{review.name}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full border ${getDegreeColor(review.degree)}`}>
                    {getDegreeLabel(review.degree)}
                  </span>
                  <span className="text-yellow-500 text-sm ml-auto">
                    {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{review.text}</p>
                <p className="text-xs text-gray-400 mt-1">{review.date}</p>
              </div>
            ))}
          </div>
        )}

        {/* No network reviews */}
        {!hasNetworkReviews && (
          <div className="mt-4 text-center py-3 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-500">No reviews from your network yet</p>
            <button className="text-indigo-600 text-sm font-medium mt-1 hover:underline">
              Be the first to review →
            </button>
          </div>
        )}

        {/* Action buttons */}
        <div className="mt-4 flex gap-2">
          <button className="flex-1 py-2 text-sm font-medium text-indigo-600 border border-indigo-200 rounded-lg hover:bg-indigo-50 transition">
            📝 Write Review
          </button>
          <button className="flex-1 py-2 text-sm font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
            📍 Directions
          </button>
        </div>
      </div>
    </div>
  )
}
