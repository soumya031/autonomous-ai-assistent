import { useState, useEffect, useRef } from 'react'
import Message from './components/Message'
import AIAssistantService from './services/aiAssistantService'
import useTextareaAutoResize from './hooks/useTextareaAutoResize'
import APP_CONSTANTS from './constants/appConstants'
import './App.css'

function App() {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)
  const textareaRef = useTextareaAutoResize(input)

  // Initialize with welcome message
  useEffect(() => {
    const welcomeMessage = {
      id: 1,
      text: AIAssistantService.getWelcomeMessage(),
      sender: APP_CONSTANTS.MESSAGE_SENDER.AI
    };
    setMessages([welcomeMessage]);
  }, []);

  // Scroll to bottom of messages
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  const handleSend = async () => {
    if (input.trim() === '') return

    // Add user message
    const userMessage = { 
      id: Date.now(), 
      text: input, 
      sender: APP_CONSTANTS.MESSAGE_SENDER.USER 
    }
    setMessages(prevMessages => [...prevMessages, userMessage])

    // Clear input field and set loading state
    setInput('')
    setIsLoading(true)

    // Get AI response
    try {
      const aiResponseText = await AIAssistantService.sendMessage(input);
      const aiResponse = { 
        id: Date.now() + 1, 
        text: aiResponseText, 
        sender: APP_CONSTANTS.MESSAGE_SENDER.AI
      }
      setMessages(prevMessages => [...prevMessages, aiResponse])
    } catch (error) {
      const errorMessage = { 
        id: Date.now() + 1, 
        text: APP_CONSTANTS.ERROR_MESSAGES.DEFAULT, 
        sender: APP_CONSTANTS.MESSAGE_SENDER.AI
      }
      setMessages(prevMessages => [...prevMessages, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend()
    }
  }

  const clearChat = () => {
    AIAssistantService.clearContext();
    const welcomeMessage = {
      id: Date.now(),
      text: AIAssistantService.getWelcomeMessage(),
      sender: APP_CONSTANTS.MESSAGE_SENDER.AI
    };
    setMessages([welcomeMessage]);
  }

  return (
    <div className="App">
      <div className="header">
        <h1>{APP_CONSTANTS.APP_NAME}</h1>
        <p>{APP_CONSTANTS.APP_DESCRIPTION}</p>
      </div>
      
      <div className="chat-container">
        <div className="messages-header">
          <button onClick={clearChat} className="clear-btn">Clear Chat</button>
        </div>
        
        <div className="messages">
          {messages.map((message) => (
            <Message key={message.id} text={message.text} sender={message.sender} />
          ))}
          {isLoading && (
            <div className="message ai">
              <div className="message-content">
                <div className="message-header">
                  <div className="message-sender">AI Assistant</div>
                </div>
                <div className="message-text typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        
        <div className="input-container">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message here... (Press Enter to send, Shift+Enter for new line)"
            rows="1"
          />
          <button onClick={handleSend} disabled={isLoading || input.trim() === ''}>
            {isLoading ? 'Sending...' : 'Send'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default App