import { Agent, AgentMessage, UserContext, AgentAction } from '../types/agent';
import { fruits } from '../data/fruits';

class AgenticAISystem {
  private agents: Agent[] = [];
  private messages: AgentMessage[] = [];
  private userContext: UserContext;
  private isRunning = false;
  private intervalId?: NodeJS.Timeout;

  constructor() {
    this.userContext = this.loadUserContext();
    this.initializeAgents();
  }

  private loadUserContext(): UserContext {
    const saved = localStorage.getItem('user-context');
    if (saved) {
      const context = JSON.parse(saved);
      return {
        ...context,
        lastActivity: new Date(context.lastActivity)
      };
    }
    
    return {
      preferences: [],
      searchHistory: [],
      favorites: JSON.parse(localStorage.getItem('fruitfinder-favorites') || '[]'),
      lastActivity: new Date(),
      growingExperience: 'beginner'
    };
  }

  private saveUserContext() {
    localStorage.setItem('user-context', JSON.stringify(this.userContext));
  }

  private initializeAgents() {
    this.agents = [
      {
        id: 'crop-advisor',
        name: 'Crop Advisor',
        type: 'advisor',
        status: 'active',
        description: 'Provides intelligent farming recommendations',
        lastAction: new Date(),
        confidence: 0.85,
        color: 'green'
      },
      {
        id: 'weather-monitor',
        name: 'Weather Monitor',
        type: 'monitor',
        status: 'active',
        description: 'Tracks climate patterns and seasonal changes',
        lastAction: new Date(),
        confidence: 0.92,
        color: 'blue'
      },
      {
        id: 'market-analyst',
        name: 'Market Analyst',
        type: 'analyst',
        status: 'active',
        description: 'Analyzes market trends and opportunities',
        lastAction: new Date(),
        confidence: 0.78,
        color: 'purple'
      },
      {
        id: 'personal-assistant',
        name: 'Personal Assistant',
        type: 'assistant',
        status: 'active',
        description: 'Helps optimize your fruit growing journey',
        lastAction: new Date(),
        confidence: 0.88,
        color: 'orange'
      }
    ];
  }

  public start() {
    if (this.isRunning) return;
    
    this.isRunning = true;
    this.runAgentCycle();
    this.intervalId = setInterval(() => {
      this.runAgentCycle();
    }, 45000); // Run every 45 seconds
  }

  public stop() {
    this.isRunning = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  private async runAgentCycle() {
    for (const agent of this.agents) {
      if (agent.status === 'active') {
        await this.executeAgent(agent);
      }
    }
  }

  private async executeAgent(agent: Agent) {
    agent.status = 'processing';
    
    try {
      const messages = await this.generateAgentMessages(agent);
      
      // Add new messages
      messages.forEach(message => {
        this.addMessage(message);
      });
      
      agent.lastAction = new Date();
      agent.status = 'active';
      
    } catch (error) {
      console.error(`Agent ${agent.id} error:`, error);
      agent.status = 'idle';
    }
  }

  private async generateAgentMessages(agent: Agent): Promise<AgentMessage[]> {
    const messages: AgentMessage[] = [];
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentSeason = this.getCurrentSeason();

    switch (agent.id) {
      case 'crop-advisor':
        // Seasonal recommendations
        if (Math.random() > 0.7) {
          const seasonalFruits = this.getSeasonalFruits(currentSeason);
          if (seasonalFruits.length > 0) {
            const fruit = seasonalFruits[Math.floor(Math.random() * seasonalFruits.length)];
            messages.push({
              id: `crop-${Date.now()}`,
              type: 'recommendation',
              title: `Perfect Season for ${fruit.name}`,
              content: `${currentSeason} is ideal for growing ${fruit.name}. Best regions: ${fruit.mauritiusRegions[0]?.district}`,
              confidence: 0.85,
              priority: 'medium',
              timestamp: now,
              agentId: agent.id,
              actionable: true,
              actions: [{
                id: 'view-fruit',
                label: `Learn about ${fruit.name}`,
                type: 'search',
                data: fruit.name
              }]
            });
          }
        }

        // Experience-based tips
        if (this.userContext.growingExperience === 'beginner' && Math.random() > 0.8) {
          messages.push({
            id: `tip-${Date.now()}`,
            type: 'insight',
            title: 'Beginner Growing Tip',
            content: 'Start with easy-to-grow fruits like papaya and banana. They\'re forgiving and produce fruit quickly!',
            confidence: 0.9,
            priority: 'low',
            timestamp: now,
            agentId: agent.id
          });
        }
        break;

      case 'weather-monitor':
        // Seasonal alerts
        if (currentMonth >= 10 || currentMonth <= 3) { // Cyclone season
          if (Math.random() > 0.6) {
            messages.push({
              id: `weather-${Date.now()}`,
              type: 'alert',
              title: 'Cyclone Season Active',
              content: 'Secure young plants and ensure proper drainage. Consider protective structures for vulnerable crops.',
              confidence: 0.92,
              priority: 'high',
              timestamp: now,
              agentId: agent.id
            });
          }
        }

        // Planting reminders
        if (Math.random() > 0.75) {
          messages.push({
            id: `planting-${Date.now()}`,
            type: 'recommendation',
            title: 'Optimal Planting Window',
            content: `Current weather conditions are excellent for planting. Soil temperature and moisture levels are ideal.`,
            confidence: 0.88,
            priority: 'medium',
            timestamp: now,
            agentId: agent.id
          });
        }
        break;

      case 'market-analyst':
        // Market opportunities
        if (Math.random() > 0.8) {
          const trendingFruits = ['dragon-fruit', 'passion-fruit', 'avocado'];
          const fruit = fruits.find(f => f.id === trendingFruits[Math.floor(Math.random() * trendingFruits.length)]);
          if (fruit) {
            messages.push({
              id: `market-${Date.now()}`,
              type: 'insight',
              title: `${fruit.name} Market Opportunity`,
              content: `Demand for ${fruit.name} is increasing. Consider expanding cultivation for potential profit.`,
              confidence: 0.78,
              priority: 'medium',
              timestamp: now,
              agentId: agent.id,
              actionable: true,
              actions: [{
                id: 'explore-fruit',
                label: `Explore ${fruit.name}`,
                type: 'search',
                data: fruit.name
              }]
            });
          }
        }
        break;

      case 'personal-assistant':
        // Personalized recommendations based on favorites
        if (this.userContext.favorites.length > 0 && Math.random() > 0.7) {
          const favoriteFruit = fruits.find(f => f.id === this.userContext.favorites[0]);
          if (favoriteFruit) {
            messages.push({
              id: `personal-${Date.now()}`,
              type: 'recommendation',
              title: 'Based on Your Favorites',
              content: `Since you like ${favoriteFruit.name}, you might also enjoy growing ${this.getSimilarFruit(favoriteFruit.id)?.name}`,
              confidence: 0.88,
              priority: 'low',
              timestamp: now,
              agentId: agent.id
            });
          }
        }

        // Engagement suggestions
        if (this.userContext.searchHistory.length === 0 && Math.random() > 0.9) {
          messages.push({
            id: `engage-${Date.now()}`,
            type: 'task',
            title: 'Start Your Fruit Journey',
            content: 'Explore our fruit database to find the perfect crops for your location and experience level.',
            confidence: 0.95,
            priority: 'low',
            timestamp: now,
            agentId: agent.id,
            actionable: true,
            actions: [{
              id: 'explore-fruits',
              label: 'Browse Fruits',
              type: 'navigate',
              data: 'main'
            }]
          });
        }
        break;
    }

    return messages;
  }

  private getCurrentSeason(): string {
    const month = new Date().getMonth();
    if (month >= 10 || month <= 3) return 'Summer';
    return 'Winter';
  }

  private getSeasonalFruits(season: string) {
    return fruits.filter(fruit => 
      fruit.seasonality.includes(season) || fruit.seasonality.includes('Year-round')
    );
  }

  private getSimilarFruit(fruitId: string) {
    const currentFruit = fruits.find(f => f.id === fruitId);
    if (!currentFruit) return null;

    // Find fruits with similar growing conditions
    return fruits.find(f => 
      f.id !== fruitId && 
      f.mauritiusRegions.some(region => 
        currentFruit.mauritiusRegions.some(cr => cr.district === region.district)
      )
    );
  }

  private addMessage(message: AgentMessage) {
    // Avoid duplicate messages
    const exists = this.messages.some(m => 
      m.title === message.title && 
      Date.now() - m.timestamp.getTime() < 300000 // 5 minutes
    );
    
    if (!exists) {
      this.messages.unshift(message);
      // Keep only last 20 messages
      if (this.messages.length > 20) {
        this.messages = this.messages.slice(0, 20);
      }
    }
  }

  public getMessages(): AgentMessage[] {
    return [...this.messages];
  }

  public getAgents(): Agent[] {
    return [...this.agents];
  }

  public dismissMessage(messageId: string) {
    this.messages = this.messages.filter(m => m.id !== messageId);
  }

  public updateUserContext(updates: Partial<UserContext>) {
    this.userContext = { ...this.userContext, ...updates };
    this.saveUserContext();
  }

  public executeAction(action: AgentAction): any {
    switch (action.type) {
      case 'search':
        return { type: 'search', query: action.data };
      case 'navigate':
        return { type: 'navigate', destination: action.data };
      case 'save':
        return { type: 'save', data: action.data };
      default:
        return null;
    }
  }
}

export const agenticAI = new AgenticAISystem();