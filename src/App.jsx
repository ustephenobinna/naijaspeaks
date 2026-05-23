import { useState } from 'react'
import Header from './components/Header'
import BottomNav from './components/BottomNav'
import FlashcardsTab from './components/flashcards/FlashcardsTab'
import TranslatorTab from './components/translator/TranslatorTab'
import PhrasesTab from './components/phrases/PhrasesTab'

function App() {
  const [activeTab, setActiveTab] = useState('flashcards')

  const renderTab = () => {
    switch (activeTab) {
      case 'flashcards':
        return <FlashcardsTab />
      case 'translator':
        return <TranslatorTab />
      case 'phrases':
        return <PhrasesTab />
      default:
        return <FlashcardsTab />
    }
  }

  return (
    <div className="min-h-dvh bg-background text-on-background">
      <Header />
      <main className="pt-14 pb-24" key={activeTab}>
        <div className="tab-enter">
          {renderTab()}
        </div>
      </main>
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  )
}

export default App
