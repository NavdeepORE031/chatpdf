import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import './ChatPage.css'

export default function ChatPage() {
  const navigate = useNavigate()
  const messagesEndRef = useRef(null)
  const [chatHistory, setChatHistory] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [selectedChat, setSelectedChat] = useState(null)
  const [messages, setMessages] = useState({}) // Store messages by chat ID

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, selectedChat])

  const generateChatTitle = (messages) => {
    if (!messages || messages.length === 0) {
      return 'New Chat'
    }
    
    // Get the first user message and create a title from it
    const firstUserMessage = messages.find(msg => msg.sender === 'user')
    if (firstUserMessage) {
      const text = firstUserMessage.text.trim()
      // Take first 50 characters and add ellipsis if longer
      if (text.length <= 50) {
        return text
      }
      return text.substring(0, 50) + '...'
    }
    
    return 'New Chat'
  }

  const updateChatTitle = (chatId, newMessages) => {
    if (newMessages && newMessages.length > 0) {
      const newTitle = generateChatTitle(newMessages)
      setChatHistory(prev => 
        prev.map(chat => 
          chat.id === chatId 
            ? { ...chat, title: newTitle }
            : chat
        )
      )
    }
  }

  const handleSendMessage = (e) => {
    e.preventDefault()
    if (inputValue.trim()) {
      let chatId = selectedChat
      
      // If no chat is selected, create a new one
      if (!chatId) {
        chatId = Date.now()
        const newChat = {
          id: chatId,
          title: 'New Chat',
          timestamp: new Date()
        }
        setChatHistory([newChat, ...chatHistory])
        setSelectedChat(chatId)
      }

      const newMessage = {
        id: Date.now(),
        text: inputValue.trim(),
        timestamp: new Date(),
        sender: 'user'
      }

      // Add message to the current chat
      setMessages(prev => {
        const updatedMessages = {
          ...prev,
          [chatId]: [...(prev[chatId] || []), newMessage]
        }
        
        // Update chat title based on conversation
        const chatMessages = updatedMessages[chatId] || []
        updateChatTitle(chatId, chatMessages)
        
        return updatedMessages
      })

      setInputValue('')
    }
  }

  const handleNewChat = () => {
    const newChat = {
      id: Date.now(),
      title: 'New Chat',
      timestamp: new Date()
    }
    setChatHistory([newChat, ...chatHistory])
    setSelectedChat(newChat.id)
    setInputValue('')
  }

  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      console.log('Uploading file:', file.name)
      // Handle file upload logic here
    }
  }

  const formatTime = (date) => {
    const now = new Date()
    const diff = now - date
    const minutes = Math.floor(diff / 60000)
    
    if (minutes < 1) return 'Just now'
    if (minutes < 60) return `${minutes}m ago`
    const hours = Math.floor(minutes / 60)
    if (hours < 24) return `${hours}h ago`
    const days = Math.floor(hours / 24)
    return `${days}d ago`
  }

  return (
    <div className="chat-page">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="top-bar-content">
          <h1 className="top-bar-title">chatpdf</h1>
        </div>
      </div>

      <div className="chat-layout">
        {/* Sidebar */}
        <div className="sidebar">
          <div className="sidebar-content">
            <button 
              className="new-chat-button"
              onClick={handleNewChat}
            >
              + New Chat
            </button>
            
            <div className="chat-history">
              <h3 className="chat-history-title">Chat History</h3>
              <div className="chat-list">
                {chatHistory.map((chat) => (
                  <button
                    key={chat.id}
                    className={`chat-item ${selectedChat === chat.id ? 'active' : ''}`}
                    onClick={() => setSelectedChat(chat.id)}
                  >
                    <span className="chat-item-title">{chat.title}</span>
                    <span className="chat-item-time">{formatTime(chat.timestamp)}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="main-content-area">
          <div className="chat-messages">
            {(() => {
              const currentChatId = selectedChat || (chatHistory.length > 0 ? chatHistory[0].id : null)
              const currentMessages = currentChatId ? (messages[currentChatId] || []) : []
              
              if (!currentChatId && chatHistory.length === 0) {
                return (
                  <div className="empty-state-container">
                    <h2 className="empty-state-title">Welcome to ChatPDF</h2>
                    <p className="empty-state-text">Select a chat or start a new conversation</p>
                  </div>
                )
              }
              
              return (
                <div className="messages-container">
                  {currentMessages.length > 0 ? (
                    <div className="messages-list">
                      {currentMessages.map((message) => (
                        <div key={message.id} className={`message ${message.sender}`}>
                          <div className="message-content">
                            <p className="message-text">{message.text}</p>
                            <span className="message-time">
                              {new Date(message.timestamp).toLocaleTimeString([], { 
                                hour: '2-digit', 
                                minute: '2-digit' 
                              })}
                            </span>
                          </div>
                        </div>
                      ))}
                      <div ref={messagesEndRef} />
                    </div>
                  ) : (
                    <div className="empty-state-container">
                      <h2 className="empty-state-title">Start a conversation</h2>
                      <p className="empty-state-text">Type a message below to begin chatting</p>
                    </div>
                  )}
                </div>
              )
            })()}
          </div>

          {/* Input Area */}
          <div className="input-area">
            <form onSubmit={handleSendMessage} className="input-form">
              <label className="upload-button">
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileUpload}
                  className="file-input"
                />
                <span className="upload-icon">+</span>
                <span className="upload-text">Upload</span>
              </label>
              
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your message..."
                className="message-input"
              />
              
              <button
                type="submit"
                className="send-button"
              >
                <span className="send-icon">&gt;</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

