import { useMemo, useEffect, useRef, useState } from 'react'
import './App.css'
import TopBar from './Components/TopBar'
import Sidebar from './Components/Sidebar'
import MainContent from './Components/MainContent'
import SignupModal from './Components/SignupModal'
import Home from './Components/Home'

function App() {
  const [isModalOpen, setModalOpen] = useState(false)
  const [authMode, setAuthMode] = useState('signup')
  const [chats, setChats] = useState([])
  const [activeChatId, setActiveChatId] = useState(null)
  const objectUrlsRef = useRef([])

  const openModal = (mode = 'signup') => {
    setAuthMode(mode)
    setModalOpen(true)
  }
  const closeModal = () => setModalOpen(false)
  const switchMode = (mode) => setAuthMode(mode)

  const handleFileUpload = (file) => {
    if (!file) return
    const url = URL.createObjectURL(file)
    const newChat = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: file.name,
      url,
      uploadedAt: new Date(),
    }
    objectUrlsRef.current.push(url)
    setChats((prev) => [newChat, ...prev])
    setActiveChatId(newChat.id)
  }

  useEffect(() => {
    return () => {
      objectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url))
    }
  }, [])

  const activeChat = chats.find((chat) => chat.id === activeChatId) || chats[0]

  const chatSuggestions = useMemo(
    () => [
      'Summarize this report',
      'Which cars are closest to their next service based on kilometers?',
      'How does the service interval vary by car model or make?',
    ],
    []
  )

  return (
    
    <div className="app-container">
      <Home />
      <TopBar
        onSignUpClick={() => openModal('signup')}
        onUploadFile={handleFileUpload}
      />
      <div className="main-layout">
        <Sidebar
          onSignUpClick={() => openModal('signup')}
          chats={chats}
          activeChatId={activeChat?.id}
          onSelectChat={setActiveChatId}
        />
        <MainContent
          currentChat={activeChat}
          onFileUpload={handleFileUpload}
          chatSuggestions={chatSuggestions}
        />
      </div>
      <SignupModal
        isOpen={isModalOpen}
        onClose={closeModal}
        mode={authMode}
        onSwitchMode={switchMode}
      />
    </div>
  )
}

export default App
