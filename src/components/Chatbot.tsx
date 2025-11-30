/**
 * Chatbot Component
 * 
 * Interactive chatbot that collects visitor contact details
 * and provides confirmation that VB Groups will reach out.
 * 
 * @author VB Groups
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageCircle, 
  X, 
  Send, 
  User, 
  Mail, 
  Phone, 
  Building,
  CheckCircle,
  Bot,
  Minimize2,
  Maximize2
} from 'lucide-react';
import { API_BASE_URL } from '../config';

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
  component?: React.ReactNode;
}

interface ContactData {
  name: string;
  message: string;
}

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentInput, setCurrentInput] = useState('');
  const [currentStep, setCurrentStep] = useState(0);
  const [contactData, setContactData] = useState<ContactData>({
    name: '',
    message: ''
  });
  const [isCompleted, setIsCompleted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Initial greeting
      setTimeout(() => {
        addBotMessage("Hi there! 👋 I'm VIBE, your VB Groups assistant. I'd love to help you get in touch with our team!");
        setTimeout(() => {
          addBotMessage("To get started, could you please tell me your name?");
        }, 1000);
      }, 500);
    }
  }, [isOpen]);

  const addBotMessage = (text: string, component?: React.ReactNode) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      isBot: true,
      timestamp: new Date(),
      component
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const addUserMessage = (text: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      isBot: false,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentInput.trim() || isCompleted) return;

    addUserMessage(currentInput);
    processUserInput(currentInput);
    setCurrentInput('');
  };

  const processUserInput = (input: string) => {
    const trimmedInput = input.trim();
    
    switch (currentStep) {
      case 0: // Name
        setContactData(prev => ({ ...prev, name: trimmedInput }));
        setTimeout(() => {
          addBotMessage(`Nice to meet you, ${trimmedInput}! 😊`);
          setTimeout(() => {
            addBotMessage("How can I help you today? Feel free to ask about our services, company, or anything else!");
          }, 800);
        }, 500);
        setCurrentStep(1);
        break;

      case 1: // Message/Question
        setContactData(prev => ({ ...prev, message: trimmedInput }));
        setTimeout(() => {
          addBotMessage("Thank you for your question! Let me help you with that.");
          setTimeout(() => {
            handleUserQuestion(trimmedInput);
          }, 800);
        }, 500);
        break;
    }
  };

  const handleUserQuestion = (question: string) => {
    // Simple keyword-based responses
    const lowerQuestion = question.toLowerCase();
    let response = "";

    if (lowerQuestion.includes("service") || lowerQuestion.includes("offer")) {
      response = "We offer a wide range of services including web development, mobile app development, digital marketing, and more. Would you like to know more about any specific service?";
    } else if (lowerQuestion.includes("price") || lowerQuestion.includes("cost") || lowerQuestion.includes("quote")) {
              response = "Our pricing varies based on project requirements. For a detailed quote, please call us at +918347975060 or contact us at info@thevbgroups.com.";
    } else if (lowerQuestion.includes("contact") || lowerQuestion.includes("reach") || lowerQuestion.includes("talk")) {
              response = "You can reach us by:\n1. Phone: +918347975060\n2. Email: info@thevbgroups.com\n3. WhatsApp: +918347975060\n\nOur office hours are Mon-Fri 9am-6pm IST.";
    } else if (lowerQuestion.includes("location") || lowerQuestion.includes("address") || lowerQuestion.includes("office")) {
              response = "We are a digital-first company serving clients globally. You can reach us via phone at +918347975060 or email at info@thevbgroups.com. Our business hours are Monday to Friday, 9am to 6pm IST.";
    } else {
              response = "Thank you for your question. For detailed information, please call us at +918347975060 or email us at info@thevbgroups.com.";
    }

    addBotMessage(response);
  };

  const completeConversation = async () => {
    setIsCompleted(true);
    addBotMessage("Thank you so much for providing all the details! 🎉");
    
    // Send lead to email service
    try {
      const response = await fetch(`${API_BASE_URL}/chatbot-lead`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(contactData)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: `HTTP error! status: ${response.status}` }));
        console.error('Failed to send chatbot lead:', errorData.error || `Server error: ${response.status}`);
        return;
      }

      const result = await response.json();
      
      if (!result.success) {
        console.error('Failed to send chatbot lead:', result.error);
      }
    } catch (error) {
      console.error('Chatbot lead submission error:', error);
    }
    
    setTimeout(() => {
      const summaryComponent = (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mt-2">
          <div className="flex items-center mb-3">
            <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
            <span className="font-semibold text-green-800">Contact Details Received!</span>
          </div>
          <div className="space-y-2 text-sm text-green-700">
            <p><strong>Name:</strong> {contactData.name}</p>
            <p><strong>Message:</strong> {contactData.message}</p>
          </div>
        </div>
      );
      
      addBotMessage("Here's what I've collected:", summaryComponent);
      
      setTimeout(() => {
        addBotMessage("Our team will review your inquiry and reach out to you within 24 hours! 🚀");
        setTimeout(() => {
          addBotMessage("Is there anything else you'd like to know about VB Groups in the meantime?");
        }, 1500);
      }, 1000);
    }, 1000);
  };

  const isValidEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const resetChat = () => {
    setMessages([]);
    setCurrentStep(0);
    setContactData({
      name: '',
      message: ''
    });
    setIsCompleted(false);
    setCurrentInput('');
  };

  const getPlaceholderText = () => {
    if (isCompleted) return "Ask me anything about VB Groups...";
    
    switch (currentStep) {
      case 0: return "Enter your name...";
      case 1: return "Enter your message...";
      default: return "Type your message...";
    }
  };

  return (
    <>
      {/* Chatbot Toggle Button */}
      {!isOpen && (
        <motion.button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 bg-gradient-to-r from-primary-600 to-accent-500 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-50"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2, duration: 0.5 }}
        >
          <MessageCircle className="w-6 h-6" />
          <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center animate-pulse">
            1
          </div>
        </motion.button>
      )}

      {/* Chatbot Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 100 }}
            animate={{ 
              opacity: 1, 
              scale: 1, 
              y: 0,
              height: isMinimized ? 60 : 500 
            }}
            exit={{ opacity: 0, scale: 0.8, y: 100 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-6 right-6 w-96 bg-white rounded-2xl shadow-2xl border border-gray-200 z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary-600 to-accent-500 text-white p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="bg-white/20 p-2 rounded-full">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold">VIBE</h3>
                  <p className="text-xs text-blue-100">VB Groups Assistant • Online now</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {!isMinimized && (
              <>
                {/* Messages */}
                <div className="h-80 overflow-y-auto p-4 space-y-4 bg-gray-50">
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
                    >
                      <div className={`max-w-xs ${
                        message.isBot 
                          ? 'bg-white border border-gray-200' 
                          : 'bg-gradient-to-r from-primary-600 to-accent-500 text-white'
                      } rounded-2xl p-3 shadow-sm`}>
                        {message.isBot && (
                          <div className="flex items-center mb-1">
                            <Bot className="w-4 h-4 mr-1 text-primary-600" />
                            <span className="text-xs font-medium text-gray-600">VIBE</span>
                          </div>
                        )}
                        <p className="text-sm">{message.text}</p>
                        {message.component && (
                          <div className="mt-2">
                            {message.component}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="p-4 border-t border-gray-200 bg-white">
                  <form onSubmit={handleSubmit} className="flex space-x-2">
                    <input
                      type="text"
                      value={currentInput}
                      onChange={(e) => setCurrentInput(e.target.value)}
                      placeholder={getPlaceholderText()}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      disabled={!isOpen}
                    />
                    <motion.button
                      type="submit"
                      disabled={!currentInput.trim()}
                      className="bg-gradient-to-r from-primary-600 to-accent-500 text-white p-2 rounded-full hover:from-primary-700 hover:to-accent-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Send className="w-4 h-4" />
                    </motion.button>
                  </form>
                  
                  {isCompleted && (
                    <div className="mt-2 flex justify-center">
                      <button
                        onClick={resetChat}
                        className="text-xs text-primary-600 hover:text-primary-700 transition-colors"
                      >
                        Start new conversation
                      </button>
                    </div>
                  )}
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot; 