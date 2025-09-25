'use client'
import Image from 'next/image'
import { Heart, Users, Film } from 'lucide-react'

const features = [
  {
    icon: Heart,
    title: 'Branching Choices',
    description: 'Every decision shapes your story'
  },
  {
    icon: Users,
    title: 'Multiple Endings',
    description: 'Discover different relationship outcomes'
  },
  {
    icon: Film,
    title: 'Real Actors, Real Stories',
    description: 'Professional cinematography and performances'
  }
]

const characters = [
  {
    name: 'Alex',
    description: 'The protagonist - that\'s you! Navigate relationships and rediscover connections.',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
  },
  {
    name: 'Jamie',
    description: 'Your high school crush who\'s full of surprises and hidden depths.',
    image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg',
  },
]

export default function StorySummary() {
  return (
    <section 
      id="main-content"
      className="section-padding bg-gradient-to-b from-cream to-white"
      aria-labelledby="story-title"
    >
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 
            id="story-title"
            className="fluid-text-4xl font-bold text-dark-brown mb-6 text-balance"
          >
            Your Story Awaits
          </h2>
          
          <div className="max-w-4xl mx-auto">
            <p className="fluid-text-xl text-warm-brown/80 mb-8 text-pretty leading-relaxed">
              You play as <strong>Alex</strong>, who unexpectedly reunites with <strong>Jamie</strong>, 
              their high school crush, at the quirky Sunset Café. Your choices will determine if old 
              sparks fly, new friendships blossom, or the past stays in the past.
            </p>
          </div>
        </div>

        {/* Character Showcase */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mb-20">
          {characters.map((character, index) => (
            <div 
              key={character.name}
              className="card p-8 text-center group hover:scale-105 transition-transform duration-300"
            >
              <div className="relative w-32 h-32 mx-auto mb-6">
                <Image
                  src={character.image}
                  alt={`${character.name} - character portrait`}
                  fill
                  className="rounded-full object-cover shadow-lg group-hover:shadow-xl transition-shadow duration-300"
                  sizes="(max-width: 768px) 128px, 128px"
                  loading="lazy"
                />
                <div className="absolute inset-0 rounded-full bg-gradient-to-t from-warm-brown/20 to-transparent group-hover:from-warm-brown/30 transition-colors duration-300" />
              </div>
              
              <h3 className="fluid-text-2xl font-semibold text-dark-brown mb-4">
                {character.name}
              </h3>
              
              <p className="fluid-text-base text-warm-brown/80 text-pretty">
                {character.description}
              </p>
            </div>
          ))}
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={feature.title}
              className="text-center group"
            >
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-pastel-pink to-light-mint rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <feature.icon className="w-8 h-8 text-warm-brown" />
              </div>
              
              <h3 className="fluid-text-xl font-semibold text-dark-brown mb-3">
                {feature.title}
              </h3>
              
              <p className="fluid-text-base text-warm-brown/80 text-pretty">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}