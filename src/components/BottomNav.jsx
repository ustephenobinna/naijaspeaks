const tabs = [
  { id: 'flashcards', label: 'Flashcards', icon: 'style' },
  { id: 'translator', label: 'Translator', icon: 'translate' },
  { id: 'phrases', label: 'Phrases', icon: 'chat_bubble' },
]

export default function BottomNav({ activeTab, onTabChange }) {
  return (
    <nav className="fixed bottom-0 w-full z-50 pb-safe bg-surface/90 backdrop-blur-2xl border-t-2 border-secondary-fixed shadow-sm flex justify-around items-center h-16 px-inline-gap">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id
        return (
          <button
            key={tab.id}
            id={`nav-${tab.id}`}
            onClick={() => onTabChange(tab.id)}
            className={`flex flex-col items-center justify-center transition-colors active:scale-90 duration-200 w-full h-full ${
              isActive ? 'text-primary font-semibold' : 'text-secondary hover:bg-surface-container-high/50'
            }`}
          >
            <span
              className="material-symbols-outlined"
              style={{
                fontVariationSettings: isActive
                  ? "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24"
                  : "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24",
              }}
            >
              {tab.icon}
            </span>
            <span className="text-label-sm">{tab.label}</span>
          </button>
        )
      })}
    </nav>
  )
}
