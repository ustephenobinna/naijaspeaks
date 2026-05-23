import { useState, useEffect } from 'react'
import { flashcardData, getCards, languageMeta } from '../../data/flashcardData'

export default function FlashcardsTab() {
  const [selectedLanguage, setSelectedLanguage] = useState('Yoruba')
  const [cards, setCards] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [streak, setStreak] = useState(() => {
    return parseInt(localStorage.getItem('naijaspeak_streak') || '12', 10)
  })
  const [knownCount, setKnownCount] = useState(0)

  useEffect(() => {
    const loadedCards = getCards(selectedLanguage)
    setCards(loadedCards)
    setCurrentIndex(0)
    setIsFlipped(false)
    setKnownCount(0)
  }, [selectedLanguage])

  const handleCardClick = () => {
    setIsFlipped(!isFlipped)
  }

  const handleNext = (isKnown) => {
    if (isKnown) {
      setKnownCount(prev => prev + 1)
      // Increment streak if they complete some cards
      if (knownCount + 1 === cards.length) {
        setStreak(prev => {
          const newStreak = prev + 1
          localStorage.setItem('naijaspeak_streak', newStreak.toString())
          return newStreak
        })
      }
    }
    
    setIsFlipped(false)
    setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % cards.length)
    }, 200)
  }

  const currentCard = cards[currentIndex]

  // Native speech synthesis fallback or simulated audio feedback
  const handleSpeak = (e, text, lang) => {
    e.stopPropagation()
    const button = e.currentTarget
    button.classList.add('bg-primary', 'text-white')
    setTimeout(() => {
      button.classList.remove('bg-primary', 'text-white')
    }, 600)

    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      // Choose appropriate voices based on language tag if available
      if (lang === 'Yoruba' || lang === 'Igbo' || lang === 'Hausa') {
        utterance.lang = 'en-NG' // Nigeria English / voice accent fallback
      } else {
        utterance.lang = 'en-US'
      }
      window.speechSynthesis.speak(utterance)
    }
  }

  const progressPercentage = cards.length > 0 ? ((currentIndex + 1) / cards.length) * 100 : 0

  return (
    <div className="px-container-padding max-w-lg mx-auto mt-6">
      {/* Daily Streak Section */}
      <section className="mb-section-margin">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-stack-gap shadow-sm flex items-center justify-between">
          <div>
            <h2 className="text-label-md text-on-surface-variant mb-1">Daily Streak</h2>
            <div className="flex items-baseline gap-2">
              <span className="text-display-lg text-primary">{streak}</span>
              <span className="text-label-md text-on-surface-variant">Days</span>
            </div>
          </div>
          <div className="relative w-16 h-16 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                className="text-secondary-fixed-dim"
                cx="32"
                cy="32"
                fill="transparent"
                r="28"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <circle
                className="text-primary"
                cx="32"
                cy="32"
                fill="transparent"
                r="28"
                stroke="currentColor"
                strokeDasharray="175.9"
                strokeDashoffset={175.9 - (175.9 * (streak % 30)) / 30}
                strokeWidth="4"
                style={{ transition: 'stroke-dashoffset 0.5s ease-in-out' }}
              ></circle>
            </svg>
            <span
              className="absolute material-symbols-outlined text-tertiary text-2xl"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              local_fire_department
            </span>
          </div>
        </div>
      </section>

      {/* Language Selector (Bento Style) */}
      <section className="mb-section-margin">
        <h3 className="text-headline-sm mb-stack-gap">Select Language</h3>
        <div className="grid grid-cols-2 gap-inline-gap">
          {Object.keys(languageMeta).map((lang) => {
            const isSelected = selectedLanguage === lang
            const meta = languageMeta[lang]
            return (
              <button
                key={lang}
                onClick={() => setSelectedLanguage(lang)}
                className={`flex flex-col items-start p-stack-gap rounded-xl border-2 text-left transition-all active:scale-95 duration-150 cursor-pointer ${
                  isSelected
                    ? 'border-primary bg-surface shadow-sm'
                    : 'border-outline-variant bg-surface hover:bg-surface-container-low shadow-sm'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                    isSelected ? 'bg-primary-container text-on-primary-container' : 'bg-secondary-container text-secondary'
                  }`}
                >
                  <span className="material-symbols-outlined">{meta.icon}</span>
                </div>
                <span className="text-headline-sm">{lang}</span>
                <span className="text-label-sm text-on-surface-variant">{meta.learners} Learners</span>
              </button>
            )
          })}
        </div>
      </section>

      {/* Flashcard Stack */}
      {currentCard && (
        <section className="mb-stack-gap relative h-[320px] perspective-[1000px]">
          <div
            className={`flashcard w-full h-full cursor-pointer select-none ${isFlipped ? 'flipped' : ''}`}
            onClick={handleCardClick}
          >
            <div className="flashcard-inner relative w-full h-full shadow-lg rounded-2xl">
              {/* Front (English) */}
              <div className="flashcard-front absolute inset-0 bg-surface-container-lowest border-2 border-outline-variant rounded-2xl flex flex-col items-center justify-center p-6">
                <span className="text-label-md text-on-surface-variant uppercase tracking-widest mb-4">English</span>
                <p className="text-headline-md text-on-surface text-center font-bold px-4">{currentCard.english}</p>
                <div className="mt-auto flex items-center gap-2 text-primary text-label-sm">
                  <span className="material-symbols-outlined text-base">touch_app</span>
                  <span>Tap to flip</span>
                </div>
              </div>

              {/* Back (Target Language) */}
              <div className="flashcard-back absolute inset-0 bg-primary border-2 border-primary rounded-2xl flex flex-col items-center justify-center p-6">
                <span className="text-label-md text-primary-fixed-dim uppercase tracking-widest mb-2">{selectedLanguage}</span>
                <p className="text-display-lg text-on-primary text-center font-bold px-4 mb-2">{currentCard.translation}</p>
                
                {currentCard.pronunciation && (
                  <p className="text-label-md text-primary-fixed-dim bg-primary-container/20 px-3 py-1 rounded-full mb-4">
                    🗣️ Pronounce: "{currentCard.pronunciation}"
                  </p>
                )}

                {currentCard.example && (
                  <p className="text-body-md text-on-primary/80 italic text-center px-4 mb-4">
                    "{currentCard.example}"
                  </p>
                )}

                <button
                  onClick={(e) => handleSpeak(e, currentCard.translation, selectedLanguage)}
                  className="mt-auto bg-surface-container-lowest text-primary px-8 py-3 rounded-full text-label-md flex items-center gap-2 active:scale-95 transition-all shadow-sm"
                >
                  <span className="material-symbols-outlined">volume_up</span>
                  Listen
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Card Progress Pill */}
      <div className="w-full bg-secondary-fixed h-2 rounded-full mb-6 overflow-hidden">
        <div
          className="bg-primary h-full transition-all duration-300 ease-out"
          style={{ width: `${progressPercentage}%` }}
        ></div>
      </div>

      <div className="flex justify-between items-center gap-inline-gap mb-8">
        <button
          onClick={() => handleNext(false)}
          className="flex-1 border-2 border-primary text-primary text-label-md py-4 rounded-xl active:scale-95 transition-transform flex items-center justify-center gap-2 cursor-pointer"
        >
          <span className="material-symbols-outlined">close</span>
          Skip
        </button>
        <button
          onClick={() => handleNext(true)}
          className="flex-1 bg-primary text-on-primary text-label-md py-4 rounded-xl active:scale-95 transition-transform flex items-center justify-center gap-2 cursor-pointer font-semibold shadow-sm"
        >
          <span className="material-symbols-outlined">check</span>
          I know this
        </button>
      </div>
    </div>
  )
}
