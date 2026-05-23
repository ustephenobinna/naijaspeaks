import { useState } from 'react'
import { phrasesData, categoriesMeta } from '../../data/phrasesData'

export default function PhrasesTab() {
  const [selectedCategory, setSelectedCategory] = useState('Greetings')
  const [playingPhrase, setPlayingPhrase] = useState(null)

  const handleSpeak = (e, text, lang) => {
    e.stopPropagation()
    setPlayingPhrase(text)
    setTimeout(() => {
      setPlayingPhrase(null)
    }, 800)

    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'en-NG'
      window.speechSynthesis.speak(utterance)
    }
  }

  const activePhrases = phrasesData[selectedCategory] || []

  return (
    <div className="max-w-lg mx-auto mt-6">
      {/* Context Title */}
      <section className="px-container-padding pb-stack-gap">
        <div className="flex flex-col gap-1">
          <h2 className="text-headline-md text-on-surface">Common Phrases</h2>
          <p className="text-body-md text-on-surface-variant">
            Master everyday expressions in Nigerian Pidgin and major local languages.
          </p>
        </div>
      </section>

      {/* Categories Horizontal Scroll */}
      <section className="mb-6">
        <div className="flex overflow-x-auto gap-inline-gap px-container-padding hide-scrollbar py-2">
          {Object.keys(categoriesMeta).map((catName) => {
            const meta = categoriesMeta[catName]
            const isSelected = selectedCategory === catName
            return (
              <button
                key={catName}
                onClick={() => setSelectedCategory(catName)}
                className={`flex-shrink-0 w-40 aspect-[4/3] rounded-xl p-4 flex flex-col justify-between text-left hover:scale-[1.02] active:scale-95 transition-all shadow-sm cursor-pointer ${
                  isSelected
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface border border-outline-variant text-on-surface hover:bg-surface-container-low'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-3xl ${
                    isSelected ? 'text-on-primary' : 'text-primary'
                  }`}
                >
                  {meta.icon}
                </span>
                <div>
                  <p className={`text-label-sm ${isSelected ? 'text-on-primary/80' : 'text-on-surface-variant'}`}>
                    {meta.count} Phrases
                  </p>
                  <h3 className={`text-headline-sm font-semibold ${isSelected ? 'text-on-primary' : 'text-on-surface'}`}>
                    {catName}
                  </h3>
                </div>
              </button>
            )
          })}
        </div>
      </section>

      {/* Phrase List */}
      <section className="px-container-padding">
        <div className="flex items-center justify-between mb-stack-gap">
          <h4 className="text-label-md text-on-surface-variant uppercase tracking-wider">
            {selectedCategory} Phrases
          </h4>
          <span className="text-primary text-label-sm font-semibold flex items-center gap-1">
            {activePhrases.length} Found
          </span>
        </div>

        <div className="space-y-3" id="phrase-list">
          {activePhrases.map((phrase, index) => {
            const isPlaying = playingPhrase === phrase.text
            return (
              <div
                key={index}
                onClick={(e) => handleSpeak(e, phrase.text, phrase.language)}
                className="flex items-center justify-between p-4 bg-white border border-outline-variant rounded-xl hover:bg-surface-container-low transition-colors group cursor-pointer shadow-sm"
              >
                <div className="flex flex-col gap-1 pr-4">
                  <span className="text-headline-sm text-on-surface font-semibold">{phrase.text}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-body-md text-on-surface-variant italic">{phrase.translation}</span>
                    <span className="text-xs bg-secondary-container text-on-secondary-container px-2 py-0.5 rounded-full font-medium">
                      {phrase.language}
                    </span>
                  </div>
                </div>
                <button
                  className={`w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-full transition-all duration-300 ${
                    isPlaying
                      ? 'bg-primary text-on-primary scale-90'
                      : 'bg-secondary-container text-primary hover:bg-primary/10'
                  }`}
                >
                  <span
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: isPlaying ? "'FILL' 1" : "'FILL' 0" }}
                  >
                    volume_up
                  </span>
                </button>
              </div>
            )
          })}
        </div>
      </section>

      {/* Weekly Streak Card */}
      <section className="mt-8 px-container-padding mb-8">
        <div className="bg-primary-container p-5 rounded-xl relative overflow-hidden shadow-md">
          <div className="relative z-10">
            <h3 className="text-headline-sm text-on-primary-container mb-1">Weekly Streak</h3>
            <p className="text-body-md text-on-primary-container/90">
              You've learned {activePhrases.length + 12} phrases this week! Keep it up to earn the Heritage Gold badge.
            </p>
          </div>
          <div className="mt-4 h-2 w-full bg-white/20 rounded-full overflow-hidden relative z-10">
            <div className="h-full bg-white w-3/4"></div>
          </div>
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16"></div>
        </div>
      </section>
    </div>
  )
}
