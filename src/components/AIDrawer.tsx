import React, { useState } from 'react';
import { MessageCircle, Send, X, Bot } from 'lucide-react';
import { Message } from '../types';

interface AIDrawerProps {
  isOpen: boolean;
  onToggle: () => void;
}

export const AIDrawer: React.FC<AIDrawerProps> = ({ isOpen, onToggle }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hi! I\'m your BusSync assistant. Ask me about bus routes, timings, or any travel queries! (Note: AI responses are simulated - connect your OpenAI API key in Account settings for real AI assistance)',
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');

  const mockResponses = [
    'Bus 21A is currently 8 minutes away from your location.',
    'The next bus to Railway Station will arrive in 15 minutes.',
    'Traffic is moderate on the Koramangala-Whitefield route today.',
    'I recommend taking Bus 45G as it has fewer stops to your destination.',
    'Your tracked bus is running on time and will reach in 5 minutes.',
    'There are 3 buses available for your route in the next 30 minutes.'
  ];

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');

    // Simulate AI response
    setTimeout(() => {
      // TODO: If openaiKey present, call OpenAI Chat Completion API here
      // const openaiKey = localStorage.getItem('busync_openai_key');
      // if (openaiKey) {
      //   fetch('https://api.openai.com/v1/chat/completions', {
      //     method: 'POST',
      //     headers: {
      //       'Authorization': `Bearer ${openaiKey}`,
      //       'Content-Type': 'application/json'
      //     },
      //     body: JSON.stringify({
      //       model: 'gpt-3.5-turbo',
      //       messages: [{ role: 'user', content: inputText }]
      //     })
      //   });
      // }
      
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: mockResponses[Math.floor(Math.random() * mockResponses.length)],
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 1000);
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={onToggle}
        />
      )}
      
      {/* Drawer */}
      <div className={`
        fixed md:relative top-0 right-0 h-full w-80 bg-white shadow-2xl transform transition-transform duration-300 z-50
        ${isOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="bg-blue-600 text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bot className="h-6 w-6" />
              <h3 className="text-lg font-semibold">AI Assistant</h3>
            </div>
            <button
              onClick={onToggle}
              className="p-1 hover:bg-blue-700 rounded-full transition-colors duration-200 md:hidden"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map(message => (
              <div
                key={message.id}
                className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`
                  max-w-xs px-4 py-2 rounded-lg
                  ${message.isUser 
                    ? 'bg-blue-600 text-white rounded-br-none' 
                    : 'bg-gray-100 text-gray-800 rounded-bl-none'
                  }
                `}>
                  <p className="text-sm">{message.text}</p>
                  <p className="text-xs opacity-70 mt-1">
                    {message.timestamp.toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Ask about buses..."
                className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={handleSendMessage}
                className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition-colors duration-200"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Toggle button for mobile */}
      {!isOpen && (
        <button
          onClick={onToggle}
          className="fixed bottom-20 right-4 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition-all duration-200 md:hidden z-30"
        >
          <MessageCircle className="h-6 w-6" />
        </button>
      )}
    </>
  );
};