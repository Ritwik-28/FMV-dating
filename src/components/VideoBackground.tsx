'use client'

import { useEffect, useRef } from 'react'

export default function VideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const isMobile = typeof window !== 'undefined' ? window.innerWidth < 768 : false
  const videoSource = isMobile ? '/assets/video.mp4' : '/assets/desktop.mp4'

  useEffect(() => {
    const handleResize = () => {
      if (videoRef.current) {
        videoRef.current.load() // Reload video when window resizes
      }
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div className="fixed inset-0 z-0">
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover"
        key={videoSource} // Force re-render when source changes
      >
        <source src={videoSource} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/40" />
    </div>
  )
}
