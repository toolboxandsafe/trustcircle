const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_PLACES_API_KEY

export interface PlaceResult {
  place_id: string
  name: string
  rating: number
  user_ratings_total: number
  vicinity: string
  types: string[]
  geometry: {
    location: {
      lat: number
      lng: number
    }
  }
  photos?: {
    photo_reference: string
    height: number
    width: number
  }[]
}

export async function searchPlaces(query: string, location: string): Promise<PlaceResult[]> {
  try {
    const response = await fetch('/api/places/search', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query, location }),
    })

    if (!response.ok) {
      throw new Error('Search failed')
    }

    const data = await response.json()
    return data.results || []
  } catch (error) {
    console.error('Places search error:', error)
    return []
  }
}
