import React, { useState, useEffect } from 'react';
import { Bot, X, AlertCircle, Lightbulb, TrendingUp, CheckCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { agenticAI } from '../lib/agenticAI';
import { AgentMessage, AgentAction } from '../types/agent';

interface AgenticAIInterfaceProps {
  onAction?: (action: { type: string; query?: string; destination?: string; data?: any }) => void;
}

export const AgenticAIInterface: React.FC<AgenticAIInterfaceProps> = ({ onAction }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<AgentMessage[]>([]);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    // Start the agentic AI system
    agenticAI.start();

    // Update messages every 5 seconds
    const updateMessages = () => {
      setMessages(agenticAI.getMessages());
    };

    updateMessages();
    const interval = setInterval(updateMessages, 5000);

    return () => {
      clearInterval(interval);
      agenticAI.stop();
    };
  }, []);

  const getMessageIcon = (type: string) => {
    switch (type) {
      case 'alert':
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      case 'insight':
        return <Lightbulb className="h-4 w-4 text-yellow-500" />;
      case 'recommendation':
        return <TrendingUp className="h-4 w-4 text-green-500" />;
      case 'task':
        return <CheckCircle className="h-4 w-4 text-blue-500" />;
      default:
        return <Bot className="h-4 w-4 text-gray-500" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'border-l-red-500 bg-red-50';
      case 'high':
        return 'border-l-orange-500 bg-orange-50';
      case 'medium':
        return 'border-l-blue-500 bg-blue-50';
      default:
        return 'border-l-gray-500 bg-gray-50';
    }
  };

  const handleAction = (action: AgentAction) => {
    const result = agenticAI.executeAction(action);
    if (result && onAction) {
      onAction(result);
    }
  };

  const dismissMessage = (messageId: string) => {
    agenticAI.dismissMessage(messageId);
    setMessages(agenticAI.getMessages());
  };

  const recentMessages = messages.slice(0, isExpanded ? 10 : 3);
  const hasMoreMessages = messages.length > 3;

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsOpen(true)}
          className="relative bg-gradient-to-r from-green-500 to-emerald-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110 animate-pulse"
        >
          <Bot className="h-6 w-6" />
          {messages.length > 0 && (
            <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center font-bold animate-bounce">
              {messages.length > 9 ? '9+' : messages.length}
            </div>
          )}
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-96 max-w-[calc(100vw-2rem)]">
      <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-white/20 rounded-full">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-lg">AI Assistant</h3>
                <p className="text-green-100 text-sm">Smart farming insights</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-white/20 rounded-full transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="max-h-96 overflow-y-auto">
          {recentMessages.length > 0 ? (
            <div className="p-4 space-y-3">
              {recentMessages.map((message) => (
                <div
                  key={message.id}
                  className={`border-l-4 p-3 rounded-r-lg ${getPriorityColor(message.priority)}`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      {getMessageIcon(message.type)}
                      <h4 className="font-semibold text-gray-900 text-sm">
                        {message.title}
                      </h4>
                    </div>
                    <button
                      onClick={() => dismissMessage(message.id)}
                      className="text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  
                  <p className="text-gray-700 text-sm mb-2">{message.content}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="text-xs text-gray-500">
                        Confidence: {Math.round(message.confidence * 100)}%
                      </div>
                      <div className="w-16 bg-gray-200 rounded-full h-1">
                        <div
                          className="bg-green-500 h-1 rounded-full transition-all duration-300"
                          style={{ width: `${message.confidence * 100}%` }}
                        />
                      </div>
                    </div>
                    <div className="text-xs text-gray-400">
                      {message.timestamp.toLocaleTimeString([], { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </div>
                  </div>

                  {message.actions && message.actions.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {message.actions.map((action) => (
                        <button
                          key={action.id}
                          onClick={() => handleAction(action)}
                          className="px-3 py-1 bg-green-500 hover:bg-green-600 text-white text-xs rounded-full transition-colors"
                        >
                          {action.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {hasMoreMessages && (
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="w-full flex items-center justify-center space-x-2 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                >
                  {isExpanded ? (
                    <>
                      <ChevronUp className="h-4 w-4" />
                      <span className="text-sm">Show Less</span>
                    </>
                  ) : (
                    <>
                      <ChevronDown className="h-4 w-4" />
                      <span className="text-sm">Show {messages.length - 3} More</span>
                    </>
                  )}
                </button>
              )}
            </div>
          ) : (
            <div className="p-8 text-center">
              <Bot className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                AI Assistant Active
              </h3>
              <p className="text-gray-600 text-sm">
                Your AI agents are analyzing conditions and will provide insights shortly.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-4 py-3 border-t border-gray-200">
          <div className="flex items-center justify-between text-xs text-gray-600">
            <span>🤖 4 AI agents active</span>
            <span className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>Live monitoring</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};