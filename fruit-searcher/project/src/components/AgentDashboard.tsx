import React, { useState, useEffect } from 'react';
import { ArrowLeft, Bot, Activity, Clock, TrendingUp, AlertTriangle } from 'lucide-react';
import { agenticAI } from '../lib/agenticAI';
import { Agent, AgentMessage } from '../types/agent';

interface AgentDashboardProps {
  onBack: () => void;
}

export const AgentDashboard: React.FC<AgentDashboardProps> = ({ onBack }) => {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [messages, setMessages] = useState<AgentMessage[]>([]);
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);

  useEffect(() => {
    const updateData = () => {
      setAgents(agenticAI.getAgents());
      setMessages(agenticAI.getMessages());
    };

    updateData();
    const interval = setInterval(updateData, 3000);

    return () => clearInterval(interval);
  }, []);

  const getAgentColor = (color: string) => {
    const colors = {
      green: 'from-green-500 to-emerald-600',
      blue: 'from-blue-500 to-cyan-600',
      purple: 'from-purple-500 to-indigo-600',
      orange: 'from-orange-500 to-red-600'
    };
    return colors[color as keyof typeof colors] || colors.green;
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />;
      case 'processing':
        return <div className="w-3 h-3 bg-yellow-500 rounded-full animate-spin" />;
      default:
        return <div className="w-3 h-3 bg-gray-400 rounded-full" />;
    }
  };

  const filteredMessages = selectedAgent 
    ? messages.filter(m => m.agentId === selectedAgent)
    : messages;

  const systemStats = {
    totalMessages: messages.length,
    activeAgents: agents.filter(a => a.status === 'active').length,
    avgConfidence: agents.reduce((sum, a) => sum + a.confidence, 0) / agents.length,
    highPriorityAlerts: messages.filter(m => m.priority === 'high' || m.priority === 'urgent').length
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      <div className="bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center space-x-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-green-800 rounded-lg transition-colors"
            >
              <ArrowLeft className="h-6 w-6" />
            </button>
            <div>
              <h1 className="text-3xl font-bold">AI Agent Dashboard</h1>
              <p className="text-green-100 mt-1">
                Monitor and manage your autonomous AI assistants
              </p>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* System Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-blue-100 rounded-full">
                <Bot className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">{systemStats.activeAgents}</h3>
                <p className="text-gray-600">Active Agents</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-green-100 rounded-full">
                <Activity className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">{systemStats.totalMessages}</h3>
                <p className="text-gray-600">Total Messages</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-purple-100 rounded-full">
                <TrendingUp className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">
                  {Math.round(systemStats.avgConfidence * 100)}%
                </h3>
                <p className="text-gray-600">Avg Confidence</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-red-100 rounded-full">
                <AlertTriangle className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">{systemStats.highPriorityAlerts}</h3>
                <p className="text-gray-600">Priority Alerts</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Agents Panel */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">AI Agents</h2>
              
              <div className="space-y-4">
                {agents.map((agent) => (
                  <div
                    key={agent.id}
                    className={`p-4 rounded-xl cursor-pointer transition-all ${
                      selectedAgent === agent.id
                        ? 'ring-2 ring-green-500 bg-green-50'
                        : 'hover:bg-gray-50'
                    }`}
                    onClick={() => setSelectedAgent(
                      selectedAgent === agent.id ? null : agent.id
                    )}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className={`p-2 rounded-lg bg-gradient-to-r ${getAgentColor(agent.color)}`}>
                        <Bot className="h-4 w-4 text-white" />
                      </div>
                      {getStatusIcon(agent.status)}
                    </div>
                    
                    <h3 className="font-semibold text-gray-900 mb-1">{agent.name}</h3>
                    <p className="text-sm text-gray-600 mb-3">{agent.description}</p>
                    
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-500">
                        Confidence: {Math.round(agent.confidence * 100)}%
                      </span>
                      <span className="text-gray-500">
                        {agent.lastAction.toLocaleTimeString([], { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </span>
                    </div>
                    
                    <div className="mt-2 w-full bg-gray-200 rounded-full h-1">
                      <div
                        className={`h-1 rounded-full bg-gradient-to-r ${getAgentColor(agent.color)}`}
                        style={{ width: `${agent.confidence * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Messages Panel */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  {selectedAgent 
                    ? `${agents.find(a => a.id === selectedAgent)?.name} Messages`
                    : 'All Messages'
                  }
                </h2>
                {selectedAgent && (
                  <button
                    onClick={() => setSelectedAgent(null)}
                    className="text-sm text-gray-600 hover:text-gray-800"
                  >
                    Show All
                  </button>
                )}
              </div>

              <div className="space-y-4 max-h-96 overflow-y-auto">
                {filteredMessages.length > 0 ? (
                  filteredMessages.map((message) => {
                    const agent = agents.find(a => a.id === message.agentId);
                    return (
                      <div
                        key={message.id}
                        className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center space-x-3">
                            {agent && (
                              <div className={`p-1 rounded bg-gradient-to-r ${getAgentColor(agent.color)}`}>
                                <Bot className="h-3 w-3 text-white" />
                              </div>
                            )}
                            <div>
                              <h4 className="font-semibold text-gray-900 text-sm">
                                {message.title}
                              </h4>
                              <p className="text-xs text-gray-500">
                                {agent?.name} • {message.timestamp.toLocaleString()}
                              </p>
                            </div>
                          </div>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            message.priority === 'urgent' ? 'bg-red-100 text-red-800' :
                            message.priority === 'high' ? 'bg-orange-100 text-orange-800' :
                            message.priority === 'medium' ? 'bg-blue-100 text-blue-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {message.priority}
                          </span>
                        </div>
                        
                        <p className="text-gray-700 text-sm mb-2">{message.content}</p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <span className="text-xs text-gray-500">
                              Confidence: {Math.round(message.confidence * 100)}%
                            </span>
                            <div className="w-12 bg-gray-200 rounded-full h-1">
                              <div
                                className="bg-green-500 h-1 rounded-full"
                                style={{ width: `${message.confidence * 100}%` }}
                              />
                            </div>
                          </div>
                          <span className={`px-2 py-1 rounded text-xs ${
                            message.type === 'alert' ? 'bg-red-50 text-red-700' :
                            message.type === 'recommendation' ? 'bg-green-50 text-green-700' :
                            message.type === 'insight' ? 'bg-yellow-50 text-yellow-700' :
                            'bg-blue-50 text-blue-700'
                          }`}>
                            {message.type}
                          </span>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="text-center py-8">
                    <Clock className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No Messages Yet</h3>
                    <p className="text-gray-600">
                      {selectedAgent 
                        ? 'This agent hasn\'t generated any messages yet.'
                        : 'AI agents are analyzing and will provide insights soon.'
                      }
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};