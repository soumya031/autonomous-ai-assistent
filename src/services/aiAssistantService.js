import APP_CONSTANTS from '../constants/appConstants';

// Enhanced AI assistant service with more capabilities
class AIAssistantService {
  // Knowledge base for the AI assistant
  static knowledgeBase = {
    greetings: [
      "Hello! How can I assist you today?",
      "Hi there! What can I help you with?",
      "Greetings! I'm here to help with any questions you might have."
    ],
    
    capabilities: [
      "I can help answer questions, provide explanations, assist with research, and help organize your thoughts.",
      "My capabilities include answering questions, explaining concepts, helping with analysis, and providing suggestions.",
      "I'm designed to assist with information retrieval, problem solving, creative tasks, and learning support."
    ],
    
    farewells: [
      "Goodbye! Feel free to reach out if you need assistance later.",
      "See you later! I'll be here whenever you need help.",
      "Take care! Don't hesitate to contact me if you have more questions."
    ]
  };

  // Context for maintaining conversation history
  static conversationContext = [];

  // Simulate sending a message to the AI and getting a response
  static async sendMessage(message) {
    // Add message to context
    this.conversationContext.push({ role: 'user', content: message });
    
    // Keep only the last N messages for context
    if (this.conversationContext.length > APP_CONSTANTS.MAX_CONTEXT_MESSAGES) {
      this.conversationContext.shift();
    }

    // In a real application, this would make an API call to an AI service
    return new Promise((resolve) => {
      setTimeout(() => {
        let response = "";
        
        // Process the message and generate appropriate response
        const lowerMessage = message.toLowerCase();
        
        if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
          response = this.knowledgeBase.greetings[
            Math.floor(Math.random() * this.knowledgeBase.greetings.length)
          ];
        } else if (lowerMessage.includes('bye') || lowerMessage.includes('goodbye')) {
          response = this.knowledgeBase.farewells[
            Math.floor(Math.random() * this.knowledgeBase.farewells.length)
          ];
        } else if (lowerMessage.includes('what can you do') || lowerMessage.includes('capabilities') || lowerMessage.includes('help')) {
          response = this.knowledgeBase.capabilities[
            Math.floor(Math.random() * this.knowledgeBase.capabilities.length)
          ];
        } else if (lowerMessage.includes('thank')) {
          response = "You're welcome! Is there anything else I can help with?";
        } else if (lowerMessage.includes('weather')) {
          response = "I don't have access to real-time weather data, but I recommend checking a weather service for accurate information.";
        } else if (lowerMessage.includes('time') || lowerMessage.includes('date')) {
          const now = new Date();
          response = `The current date and time is: ${now.toLocaleString()}`;
        } else if (lowerMessage.includes('joke') || lowerMessage.includes('funny')) {
          const jokes = [
            "Why don't scientists trust atoms? Because they make up everything!",
            "What did one ocean say to the other ocean? Nothing, they just waved!",
            "Why did the scarecrow win an award? Because he was outstanding in his field!"
          ];
          response = jokes[Math.floor(Math.random() * jokes.length)];
        } else {
          // Default responses with context awareness
          const defaultResponses = [
            `I understand you're asking about "${message}". As an AI assistant, I'm designed to help with various tasks. Could you provide more details?`,
            `Thanks for your message: "${message}". I can help with research, organization, and problem-solving tasks. What specifically would you like to know?`,
            `Interesting point about "${message}". Based on my knowledge, I'd suggest considering multiple perspectives. Would you like me to elaborate?`,
            `Regarding "${message}", I can provide information, analyze data, or help with creative tasks. How would you like me to assist?`,
            `I've processed your input: "${message}". My approach would be to break this down into manageable parts. Shall we explore this together?`
          ];
          
          response = defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
        }
        
        // Add response to context
        this.conversationContext.push({ role: 'assistant', content: response });
        
        resolve(response);
      }, APP_CONSTANTS.AI_RESPONSE_DELAY);
    });
  }
  
  // Get a welcome message
  static getWelcomeMessage() {
    return APP_CONSTANTS.DEFAULT_WELCOME_MESSAGE;
  }
  
  // Clear conversation context
  static clearContext() {
    this.conversationContext = [];
  }
}

export default AIAssistantService;