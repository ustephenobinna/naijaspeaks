import { useState, useEffect } from 'react'
import { translateText, getApiKey, saveApiKey } from '../../services/geminiService'

export default function TranslatorTab() {
  const [inputText, setInputText] = useState('')
  const [outputText, setOutputText] = useState('')
  const [pronunciation, setPronunciation] = useState('')
  const [contextNote, setContextNote] = useState('')
  const [sourceLang, setSourceLang] = useState('English')
  const [targetLang, setTargetLang] = useState('Yoruba')
  const [isLoading, setIsLoading] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [error, setError] = useState(null)
  
  // Custom API key settings modal state
  const [showSettings, setShowSettings] = useState(false)
  const [tempKey, setTempKey] = useState('')
  const [hasCustomKey, setHasCustomKey] = useState(false)

  // Translation history list
  const [history, setHistory] = useState([])

  useEffect(() => {
    // Check if custom key is saved in localStorage
    const saved = localStorage.getItem('naijaspeak_gemini_api_key')
    setHasCustomKey(!!saved)
    if (saved) setTempKey(saved)

    // Load recent translation history
    const cachedHistory = JSON.parse(localStorage.getItem('naijaspeak_history') || '[]')
    setHistory(cachedHistory)
  }, [])

  const handleTranslate = async () => {
    if (!inputText.trim()) return
    setIsLoading(true)
    setError(null)
    try {
      const response = await translateText(inputText, targetLang, sourceLang)
      setOutputText(response.translation)
      setPronunciation(response.pronunciation || '')
      setContextNote(response.context || '')

      // Add to history
      const newHistoryItem = {
        input: inputText,
        output: response.translation,
        pronunciation: response.pronunciation || '',
        langTag: `${sourceLang} → ${targetLang}`,
        time: 'Just now',
        id: Date.now()
      }

      setHistory(prev => {
        const updated = [newHistoryItem, ...prev].slice(0, 15) // Keep last 15 items
        localStorage.setItem('naijaspeak_history', JSON.stringify(updated))
        return updated
      })
    } catch (err) {
      setError(err.message || 'Translation failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleLanguageSwap = () => {
    setSourceLang(prev => prev === 'English' ? targetLang : 'English')
    setTargetLang(prev => prev === 'English' ? sourceLang : 'English')
    setInputText(outputText)
    setOutputText(inputText)
  }

  const handleClear = () => {
    setInputText('')
    setOutputText('')
    setPronunciation('')
    setContextNote('')
    setError(null)
  }

  const handleRecording = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      const recognition = new SpeechRecognition()
      recognition.continuous = false
      recognition.interimResults = false
      recognition.lang = sourceLang === 'English' ? 'en-US' : 'en-NG'

      if (isRecording) {
        setIsRecording(false)
        return
      }

      setIsRecording(true)
      recognition.start()

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript
        setInputText(transcript)
        setIsRecording(false)
      }

      recognition.onerror = () => {
        setIsRecording(false)
      }

      recognition.onend = () => {
        setIsRecording(false)
      }
    } else {
      // Simulation for fallback if browser lacks support
      setIsRecording(true)
      setTimeout(() => {
        setIsRecording(false)
        setInputText('Hello, how is everything today?')
      }, 2000)
    }
  }

  const handleSpeak = (text) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = targetLang === 'English' ? 'en-US' : 'en-NG'
      window.speechSynthesis.speak(utterance)
    }
  }

  const handleCopy = () => {
    if (outputText) {
      navigator.clipboard.writeText(outputText)
    }
  }

  const handleClearHistory = () => {
    setHistory([])
    localStorage.removeItem('naijaspeak_history')
  }

  const handleSaveApiKey = () => {
    saveApiKey(tempKey.trim())
    setHasCustomKey(!!tempKey.trim())
    setShowSettings(false)
  }

  return (
    <div className="px-container-padding max-w-md mx-auto mt-6">
      {/* Top Banner for Custom API Key Config */}
      <div className="flex justify-between items-center bg-surface-container border border-outline-variant p-3 rounded-xl mb-4 shadow-sm">
        <span className="text-label-sm text-on-surface-variant flex items-center gap-1">
          <span className="material-symbols-outlined text-primary text-lg">vpn_key</span>
          {hasCustomKey ? 'Using your custom Gemini API key' : 'Using default Google App Studio key'}
        </span>
        <button
          onClick={() => setShowSettings(true)}
          className="text-primary text-label-sm font-semibold hover:underline cursor-pointer"
        >
          Manage Key
        </button>
      </div>

      {/* Main Interface */}
      <section className="flex flex-col gap-4">
        {/* Input Area */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm">
          <div className="flex justify-between items-center mb-2">
            <span className="text-label-md text-on-surface-variant font-semibold">{sourceLang}</span>
            {inputText && (
              <button onClick={handleClear} className="text-primary hover:bg-surface-container-low p-1 rounded-full transition-colors cursor-pointer">
                <span className="material-symbols-outlined">close</span>
              </button>
            )}
          </div>
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="w-full bg-transparent border-none outline-none focus:ring-0 text-body-lg resize-none min-h-[100px] placeholder-outline-variant"
            placeholder="Type text to translate..."
          ></textarea>
          <div className="flex justify-end gap-2 mt-2">
            <button
              onClick={handleRecording}
              className={`p-2 rounded-full transition-all duration-200 cursor-pointer ${
                isRecording
                  ? 'bg-error/10 text-error animate-pulse-ring'
                  : 'text-primary hover:bg-surface-container-low'
              }`}
            >
              <span className="material-symbols-outlined">mic</span>
            </button>
          </div>
        </div>

        {/* Language Swap Button */}
        <div className="flex justify-center -my-3 z-10">
          <button
            onClick={handleLanguageSwap}
            className="bg-primary text-on-primary w-10 h-10 rounded-full flex items-center justify-center shadow-lg active:rotate-180 transition-transform duration-300 cursor-pointer"
          >
            <span className="material-symbols-outlined">swap_vert</span>
          </button>
        </div>

        {/* Output Area */}
        <div className="bg-secondary-container/20 border-2 border-primary rounded-xl p-4 relative shadow-sm">
          <div className="flex justify-between items-center mb-2">
            <div className="flex items-center gap-1 relative">
              <select
                value={targetLang}
                onChange={(e) => setTargetLang(e.target.value)}
                className="text-label-md text-primary bg-transparent border-none font-semibold focus:ring-0 pr-6 pl-0 py-0 cursor-pointer appearance-none"
              >
                {sourceLang !== 'Yoruba' && <option value="Yoruba">Yoruba</option>}
                {sourceLang !== 'Igbo' && <option value="Igbo">Igbo</option>}
                {sourceLang !== 'Hausa' && <option value="Hausa">Hausa</option>}
                {sourceLang !== 'English' && <option value="English">English</option>}
              </select>
              <span className="material-symbols-outlined text-primary text-base absolute right-0 pointer-events-none">expand_more</span>
            </div>
          </div>

          {isLoading ? (
            <div className="min-h-[100px] flex flex-col items-center justify-center text-primary gap-2">
              <span className="material-symbols-outlined animate-spin text-2xl">sync</span>
              <span className="text-label-sm font-medium">Translating with local context...</span>
            </div>
          ) : (
            <div className="min-h-[100px] flex flex-col justify-between">
              <div>
                <p className="text-body-lg text-on-surface font-medium">{outputText || 'Translation will appear here...'}</p>
                {pronunciation && (
                  <p className="text-label-sm text-primary bg-primary-container/10 border border-primary/20 px-2 py-1 rounded-lg mt-2 inline-block">
                    🗣️ Phonetic: {pronunciation}
                  </p>
                )}
                {contextNote && (
                  <p className="text-label-sm text-on-surface-variant bg-surface-container p-2 rounded-lg mt-2">
                    💡 <strong>Context:</strong> {contextNote}
                  </p>
                )}
              </div>
            </div>
          )}

          {error && (
            <div className="text-error text-label-sm mt-2 flex items-center gap-1">
              <span className="material-symbols-outlined text-base">error</span>
              <span>{error}</span>
            </div>
          )}

          <div className="flex justify-between items-center mt-3 border-t border-outline-variant/30 pt-2">
            <div className="flex gap-2">
              <button onClick={handleCopy} className="text-primary hover:bg-surface-container-low p-2 rounded-full transition-colors cursor-pointer">
                <span className="material-symbols-outlined">content_copy</span>
              </button>
            </div>
            <button
              onClick={() => handleSpeak(outputText)}
              disabled={!outputText}
              className={`text-primary hover:bg-surface-container-low p-2 rounded-full transition-colors cursor-pointer ${
                !outputText && 'opacity-40 cursor-not-allowed'
              }`}
            >
              <span className="material-symbols-outlined">volume_up</span>
            </button>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={handleTranslate}
          disabled={isLoading || !inputText.trim()}
          className={`h-14 rounded-xl text-headline-sm flex items-center justify-center gap-2 shadow-md active:scale-95 transition-all cursor-pointer font-semibold ${
            isLoading || !inputText.trim()
              ? 'bg-surface-container-high text-on-surface-variant opacity-60 cursor-not-allowed'
              : 'bg-primary text-on-primary hover:bg-primary-container'
          }`}
        >
          <span className="material-symbols-outlined">translate</span>
          Translate Now
        </button>
      </section>

      {/* History Section */}
      <section className="mt-8 mb-8">
        <div className="flex justify-between items-end mb-4">
          <h2 className="text-headline-sm text-on-surface font-bold">Recent History</h2>
          {history.length > 0 && (
            <button onClick={handleClearHistory} className="text-primary text-label-md hover:underline font-semibold cursor-pointer">
              Clear All
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="bg-surface-container-low border border-outline-variant rounded-xl p-6 text-center text-on-surface-variant text-body-md">
            No recent translations. Try translating something!
          </div>
        ) : (
          <div className="space-y-3">
            {history.map((item) => (
              <div key={item.id} className="bg-surface-container-low border border-outline-variant rounded-xl p-4 flex gap-4 items-start shadow-sm">
                <div className="bg-primary-container/10 p-2 rounded-lg text-primary">
                  <span className="material-symbols-outlined">history</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-body-md text-on-surface font-semibold truncate">{item.input}</p>
                  <p className="text-body-md text-primary mt-1">{item.output}</p>
                  {item.pronunciation && (
                    <p className="text-xs text-on-surface-variant italic mt-0.5">🗣️ {item.pronunciation}</p>
                  )}
                  <p className="text-label-sm text-on-surface-variant mt-2 font-medium">
                    {item.langTag}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Visual Accent */}
        <div className="relative h-24 mt-8 rounded-xl overflow-hidden shadow-md group">
          <img
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            alt="Traditional West African textile patterns"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmUR93JWpslgl1AkyZrYCrR-RBcWopNOFOoRzcBudn-b4U9LosOKhcwDWdKhU-B2rLC2HmBFuG0isuIEKy2D21fonuASTSlMLZz5wcLwjjAukaTr5PiLaJDWoP7NXsNhM4qzSYaK2ev6Q7vxtBpLHZou6C-WuOEEOG_j-0MQl3f16n2fEm1SpKVA6XPErP1uDKG3xhsuzOn2YmXr0mX6ks7LNdxrVavlYkexoD3OLOkE2E_eU3dLvo9QgOZq3ZLkaqn7hIU2PKins"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent flex items-end p-4">
            <p className="text-on-primary text-label-md font-semibold">Learn colloquial phrases in our library</p>
          </div>
        </div>
      </section>

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-surface border border-outline-variant p-6 rounded-2xl max-w-sm w-full shadow-2xl">
            <h3 className="text-headline-md text-primary font-bold mb-2">Gemini API Settings</h3>
            <p className="text-label-md text-on-surface-variant mb-4">
              Enter your Gemini API key to customize translation intelligence.
            </p>
            <input
              type="password"
              placeholder="AIzaSy..."
              value={tempKey}
              onChange={(e) => setTempKey(e.target.value)}
              className="w-full p-3 bg-surface-container border border-outline-variant rounded-xl text-body-md outline-none focus:border-primary mb-4"
            />
            <div className="flex gap-2 justify-end">
              <button
                onClick={() => setShowSettings(false)}
                className="px-4 py-2 border border-outline text-on-surface rounded-xl text-label-md hover:bg-surface-container font-medium cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveApiKey}
                className="px-4 py-2 bg-primary text-on-primary rounded-xl text-label-md hover:bg-primary-container font-semibold cursor-pointer shadow-sm"
              >
                Save Key
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
