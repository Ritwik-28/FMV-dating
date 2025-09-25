'use client'
import { useState, useRef } from 'react'
import { Play, Volume2, VolumeX } from 'lucide-react'
import { trackCTAClick, trackVideoPlay } from '@/utils/analytics'

export default function HeroSection() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)

  const handlePlayTeaser = () => {
    trackCTAClick('hero_play_teaser')
    // Scroll to demo section
    const demoSection = document.getElementById('demo-section')
    if (demoSection) {
      demoSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const toggleVideoPlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
        setIsPlaying(false)
      } else {
        videoRef.current.play()
        setIsPlaying(true)
        trackVideoPlay('hero_background_video')
      }
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  return (
    <section 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero section with video background"
    >
      {/* Skip link for accessibility */}
      <a 
        href="#main-content" 
        className="skip-link"
        aria-label="Skip to main content"
      >
        Skip to main content
      </a>

      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          autoPlay
          muted={isMuted}
          loop
          playsInline
          poster="https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg"
          aria-hidden="true"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        >
          <source src="/assets/hero-video.mp4" type="video/mp4" />
          <source src="/assets/hero-video.webm" type="video/webm" />
          {/* Fallback image for browsers that don't support video */}
          <img
            src="https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg"
            alt="Cozy café interior with warm lighting"
            className="w-full h-full object-cover"
            loading="eager"
          />
        </video>
        
        {/* Gradient overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
      </div>

      {/* Video Controls */}
      <div className="absolute bottom-4 right-4 z-20 flex gap-2">
        <button
          onClick={toggleVideoPlay}
          className="p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
          aria-label={isPlaying ? 'Pause video' : 'Play video'}
        >
          <Play className={`w-4 h-4 ${isPlaying ? 'hidden' : 'block'}`} />
          <div className={`w-4 h-4 ${isPlaying ? 'block' : 'hidden'}`}>⏸</div>
        </button>
        <button
          onClick={toggleMute}
          className="p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
          aria-label={isMuted ? 'Unmute video' : 'Mute video'}
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="animate-fade-in-up">
          <h1 
            className="fluid-text-5xl font-bold text-white mb-6 text-balance"
            aria-label="Second Chance at Sunset Café - Interactive Dating Adventure"
          >
            Second Chance at{' '}
            <span className="text-pastel-pink">Sunset Café</span>
          </h1>
          
          <h2 className="fluid-text-2xl font-medium text-cream/90 mb-8 text-pretty">
            A Full Motion Video Dating Adventure
          </h2>
          
          <p className="fluid-text-lg text-cream/80 mb-12 max-w-2xl mx-auto text-pretty">
            Where every choice matters, every glance tells a story, and second chances 
            might be the sweetest of all.
          </p>

          <button
            onClick={handlePlayTeaser}
            className="btn-primary text-lg px-8 py-4 shadow-2xl hover:shadow-pastel-pink/20 group"
            role="button"
            aria-describedby="teaser-description"
          >
            <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
            Play the Interactive Teaser
          </button>
          
          <p id="teaser-description" className="sr-only">
            Watch our interactive teaser to experience the gameplay and story
          </p>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-1 h-12 bg-white/30 rounded-full">
            <div className="w-1 h-3 bg-white rounded-full animate-pulse-soft" />
          </div>
        </div>
      </div>
    </section>
  )
}