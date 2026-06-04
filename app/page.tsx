'use client'

import { useState, useEffect } from 'react'
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api'
import PotholeDetector from '@/components/PotholeDetector'

const containerStyle = {
  width: '100%',
  height: '400px'
}

export default function Home() {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [mapLoaded, setMapLoaded] = useState(false)

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.watchPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          })
        },
        (error) => {
          console.error('Error getting location:', error)
        },
        {
          enableHighAccuracy: true,
          timeout: 5000,
          maximumAge: 0,
        }
      )
    }
  }, [])

  const googleMapsApiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ''

  return (
    <div className="container">
      <header className="header">
        <h1>🕳️ Pathole Detector</h1>
        <p>AI-Powered Real-time Pothole Detection on Roads</p>
      </header>

      <div className="main-content">
        <div className="card">
          <h2>📹 Detection Panel</h2>
          <PotholeDetector location={location} />
        </div>

        <div className="card">
          <h2>🗺️ Your Location</h2>
          {googleMapsApiKey ? (
            <LoadScript
              googleMapsApiKey={googleMapsApiKey}
              onLoad={() => setMapLoaded(true)}
            >
              {mapLoaded && location && (
                <GoogleMap
                  mapContainerStyle={containerStyle}
                  center={location}
                  zoom={15}
                  options={{
                    streetViewControl: false,
                    mapTypeControl: false,
                    fullscreenControl: true,
                  }}
                >
                  <Marker position={location} />
                </GoogleMap>
              )}
              {!location && (
                <div className="map-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#666' }}>
                  <p>Getting your location...</p>
                </div>
              )}
            </LoadScript>
          ) : (
            <div className="map-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#666' }}>
              <p>Please add NEXT_PUBLIC_GOOGLE_MAPS_API_KEY to .env.local</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

