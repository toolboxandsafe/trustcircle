import { NextRequest, NextResponse } from 'next/server'

const API_KEY = process.env.GOOGLE_PLACES_API_KEY

export async function POST(request: NextRequest) {
  try {
    const { query, location } = await request.json()

    if (!query) {
      return NextResponse.json({ error: 'Query required' }, { status: 400 })
    }

    // First, geocode the location
    const geocodeUrl = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(location)}&key=${API_KEY}`
    const geocodeRes = await fetch(geocodeUrl)
    const geocodeData = await geocodeRes.json()

    let lat = 33.4484
    let lng = -112.0740

    if (geocodeData.results && geocodeData.results[0]) {
      lat = geocodeData.results[0].geometry.location.lat
      lng = geocodeData.results[0].geometry.location.lng
    }

    // Search for places
    const searchUrl = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=10000&keyword=${encodeURIComponent(query)}&key=${API_KEY}`
    const searchRes = await fetch(searchUrl)
    const searchData = await searchRes.json()

    return NextResponse.json({
      results: searchData.results || [],
      location: { lat, lng }
    })
  } catch (error) {
    console.error('Places API error:', error)
    return NextResponse.json({ error: 'Search failed' }, { status: 500 })
  }
}
