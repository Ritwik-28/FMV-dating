'use client'
import { useState } from 'react'
import { trackCTAClick } from '../utils/analytics'

type Scene = {
  id: string
  text: string
  choices: {
    text: string
    nextScene: string
    action?: () => void
  }[]
}

const story: Record<string, Scene> = {
  start: {
    id: 'start',
    text: 'You walk into the Sunset Café after years away. The familiar smell of coffee and pastries brings back memories. At the counter, you see Alex, your old flame, who seems surprised to see you.',
    choices: [
      { text: 'Wave and approach with a smile', nextScene: 'approach' },
      { text: 'Act like you didn\'t notice and find a table', nextScene: 'ignore' },
      { text: 'Order your favorite drink from the barista', nextScene: 'order' }
    ]
  },
  approach: {
    id: 'approach',
    text: 'Alex lights up when they see you. "Is that really you?" they say with a warm smile. "I haven\'t seen you in ages!"',
    choices: [
      { text: '"I was just thinking about this place. It hasn\'t changed a bit!"', nextScene: 'reminisce' },
      { text: '"Yeah, I was in the neighborhood. How have you been?"', nextScene: 'catch_up' },
      { text: '"I should go, just wanted to grab a quick coffee"', nextScene: 'leave' }
    ]
  },
  ignore: {
    id: 'ignore',
    text: 'You find a quiet corner and pull out your laptop. After a few minutes, you notice someone standing by your table. Looking up, you see Alex holding two cups of coffee.',
    choices: [
      { text: '"I thought that was you. Mind if I join? I brought your usual."', nextScene: 'coffee_gift' },
      { text: '"Sorry, I didn\'t see you there. How have you been?"', nextScene: 'awkward_meeting' },
      { text: 'Pretend to be busy and hope they go away', nextScene: 'missed_chance' }
    ]
  },
  order: {
    id: 'order',
    text: 'The barista smiles. "The usual?" You nod, surprised they remember. As you wait, you feel a tap on your shoulder.',
    choices: [
      { text: 'Turn around to see who it is', nextScene: 'surprise_encounter' },
      { text: 'Pretend you didn\'t feel anything', nextScene: 'missed_connection' },
      { text: 'Quickly grab your drink and leave', nextScene: 'quick_exit' }
    ]
  },
  // Add more scenes as needed
  reminisce: {
    id: 'reminisce',
    text: '"Remember when we used to study here in college?" Alex asks, their eyes lighting up with nostalgia.',
    choices: [
      { text: '"How could I forget? Those were the best times."', nextScene: 'happy_memories' },
      { text: '"Yeah, but we were just kids back then."', nextScene: 'distant_memories' },
      { text: '"Actually, I need to run. Maybe another time?"', nextScene: 'hasty_exit' }
    ]
  },
  catch_up: {
    id: 'catch_up',
    text: '"I\'ve been good! Still working at the bookstore down the street," Alex says. "What about you? What brings you back to town?"',
    choices: [
      { text: '"I just moved back actually. Looking for a fresh start."', nextScene: 'new_beginnings' },
      { text: '"Just visiting family. I live in the city now."', nextScene: 'just_visiting' },
      { text: '"Oh, you know... just passing through."', nextScene: 'vague_response' }
    ]
  }
  // Add more scene continuations as needed
}

export default function InteractiveDemo() {
  const [currentScene, setCurrentScene] = useState<string>('start')
  const [history, setHistory] = useState<string[]>(['start'])

  const handleChoice = (nextScene: string, action?: () => void) => {
    trackCTAClick(`choice_made_${nextScene}`)
    setCurrentScene(nextScene)
    setHistory([...history, nextScene])
    if (action) action()
  }

  const handleBack = () => {
    if (history.length > 1) {
      const newHistory = [...history]
      newHistory.pop()
      const previousScene = newHistory[newHistory.length - 1]
      setCurrentScene(previousScene)
      setHistory(newHistory)
    }
  }

  const handleRestart = () => {
    trackCTAClick('restart_story')
    setCurrentScene('start')
    setHistory(['start'])
  }

  const scene = story[currentScene] || story.start

  return (
    <section 
      id="demo-section"
      className="section-padding bg-white"
      aria-labelledby="demo-title"
    >
      <div className="container-custom max-w-3xl">
        <div className="text-center mb-12">
          <h2 
            id="demo-title"
            className="fluid-text-4xl font-bold text-dark-brown mb-6 text-balance"
          >
            Interactive Story Demo
          </h2>
          
          <p className="fluid-text-xl text-warm-brown/80 max-w-3xl mx-auto text-pretty">
            Your choices shape the story. What will happen next?
          </p>
        </div>

        <div className="bg-cream/50 rounded-xl p-8 shadow-lg mb-8">
          <div className="min-h-[200px] flex flex-col justify-between">
            <p className="text-lg text-dark-brown mb-8 leading-relaxed">
              {scene.text}
            </p>
            
            <div className="space-y-4">
              {scene.choices.map((choice, index) => (
                <button
                  key={index}
                  onClick={() => handleChoice(choice.nextScene, choice.action)}
                  className="block w-full text-left p-4 bg-white/80 hover:bg-white text-dark-brown rounded-lg border border-warm-brown/20 hover:border-warm-brown/40 transition-all duration-200 hover:shadow-md"
                >
                  {choice.text}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center">
          <button
            onClick={handleBack}
            disabled={history.length <= 1}
            className={`px-6 py-2 rounded-full text-sm font-medium ${
              history.length > 1 
                ? 'text-warm-brown hover:text-dark-brown' 
                : 'text-warm-brown/30 cursor-not-allowed'
            }`}
            aria-label="Go back to previous choice"
          >
            ← Back
          </button>
          
          <button
            onClick={handleRestart}
            className="px-6 py-2 rounded-full text-sm font-medium text-warm-brown hover:text-dark-brown"
            aria-label="Restart the story"
          >
            Start Over
          </button>
        </div>
      </div>
    </section>
  )
}