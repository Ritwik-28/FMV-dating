'use client'
import { useState, useRef } from 'react'
import { Play, Pause } from 'lucide-react'
import { trackVideoPlay, trackCTAClick } from '@/utils/analytics'

export default function InteractiveDemo() {
  const [isPlaying, setIsPlaying] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
        setIsPlaying(false)
      } else {
        videoRef.current.play()
        setIsPlaying(true)
        trackVideoPlay('interactive_demo')
      }
    }
  }

  const handleFeedbackClick = () => {
    trackCTAClick('demo_feedback')
    const feedbackSection = document.getElementById('feedback-section')
    if (feedbackSection) {
      feedbackSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section 
      id="demo-section"
      className="section-padding bg-white"
      aria-labelledby="demo-title"
    >
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 
            id="demo-title"
            className="fluid-text-4xl font-bold text-dark-brown mb-6 text-balance"
          >
            Experience the Magic
          </h2>
          
          <p className="fluid-text-xl text-warm-brown/80 max-w-3xl mx-auto text-pretty">
            Get a taste of the full experience with our interactive demo. 
            See how your choices shape the story in real-time.
          </p>
        </div>

        {/* Video Player Container */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="relative card overflow-hidden">
            <div className="video-container">
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                poster="https://images.pexels.com/photos/3184423/pexels-photo-3184423.jpeg"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
                data-analytics="video_play"
                preload="metadata"
              >
                <source src="/assets/demo.mp4" type="video/mp4" />
                <source src="/assets/demo.webm" type="video/webm" />
                <track 
                  kind="captions" 
                  src="/assets/demo-captions.vtt" 
                  srcLang="en" 
                  label="English" 
                  default
                />
                {/* Fallback content */}
                <div className="flex items-center justify-center h-full bg-gray-100">
                  <p>Your browser doesn't support HTML5 video. 
                    <a href="/assets/demo.mp4" className="text-warm-brown underline ml-1">
                      Download the video instead.
                    </a>
                  </p>
                </div>
              </video>
              
              {/* Play/Pause Overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  onClick={handlePlayPause}
                  className={`w-20 h-20 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-all duration-300 hover:scale-110 ${isPlaying ? 'opacity-0 hover:opacity-100' : 'opacity-100'}`}
                  aria-label={isPlaying ? 'Pause demo video' : 'Play demo video'}
                >
                  {isPlaying ? (
                    <Pause className="w-8 h-8 ml-1" />
                  ) : (
                    <Play className="w-8 h-8 ml-1" />
                  )}
                </button>
              </div>
            </div>
            
            {/* Video Info */}
            <div className="absolute bottom-4 left-4 right-4">
              <div className="bg-black/70 rounded-lg p-3 text-white">
                <p className="text-sm font-medium">Interactive Demo</p>
                <p className="text-xs opacity-80">Click to see how your choices matter</p>
              </div>
            </div>
          </div>
        </div>

        {/* Alternative: Embedded Demo (if using iframe) */}
        <div className="max-w-4xl mx-auto mb-12 hidden">
          <div className="card">
            <div className="video-container">
              <iframe
                src="https://player.vimeo.com/video/demo-placeholder"
                frameBorder="0"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                title="Second Chance at Sunset Café - Interactive Demo"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <button
            onClick={handleFeedbackClick}
            className="btn-secondary text-lg px-8 py-4"
            data-analytics="cta_feedback"
            aria-describedby="feedback-description"
          >
            Tell Us What You Think
          </button>
          
          <p id="feedback-description" className="mt-4 text-warm-brown/60 text-sm">
            Your feedback helps us create the best possible experience
          </p>
        </div>
      </div>
    </section>
  )
}