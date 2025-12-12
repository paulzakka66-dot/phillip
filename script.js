// Postie AI - JavaScript Functionality

class PostieAI {
    constructor() {
        this.name = "Postie AI";
        this.isActive = false;
        this.conversationHistory = [];
        this.dataSources = [
            "Cloud Databases",
            "Real-time APIs", 
            "Weather Service",
            "News Feeds",
            "Stock Market Data",
            "Scientific Databases",
            "Historical Archives",
            "Social Media Feeds",
            "Government APIs",
            "Academic Journals",
            "Business Intelligence",
            "User Preferences"
        ];
        
        this.initializeEventListeners();
        this.loadInitialState();
    }
    
    initializeEventListeners() {
        // Start button
        document.getElementById('startBtn').addEventListener('click', () => this.toggleAI());
        document.getElementById('startAnalyticsBtn').addEventListener('click', () => this.startAnalytics());
        
        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.switchSection(link.dataset.section);
            });
        });
        
        // Send message
        document.getElementById('sendBtn').addEventListener('click', () => this.sendMessage());
        document.getElementById('userInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });
        
        // Suggestion buttons
        document.querySelectorAll('.suggestion-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const question = btn.dataset.question;
                document.getElementById('userInput').value = question;
                this.sendMessage();
            });
        });
        
        // Settings navigation
        document.querySelectorAll('.settings-menu-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                this.switchSettings(item.dataset.setting);
            });
        });
        
        // Help navigation
        document.querySelectorAll('.help-category').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                this.switchHelp(item.dataset.help);
            });
        });
    }
    
    loadInitialState() {
        // Set active navigation
        this.switchSection('chat');
        
        // Initialize charts
        this.initializeCharts();
    }
    
    toggleAI() {
        this.isActive = !this.isActive;
        const startBtn = document.getElementById('startBtn');
        const statusIndicator = document.querySelector('.status-indicator');
        
        if (this.isActive) {
            startBtn.innerHTML = '<i class="fas fa-pause"></i> Stop Postie';
            startBtn.classList.add('active');
            statusIndicator.classList.add('active');
            
            this.addMessage('ai', `${this.name} is now active and connected to ${this.dataSources.length} data sources. How can I help you today?`);
            
            // Animate status indicator
            this.animateStatus();
        } else {
            startBtn.innerHTML = '<i class="fas fa-play"></i> Start Postie';
            startBtn.classList.remove('active');
            statusIndicator.classList.remove('active');
            
            this.addMessage('ai', `${this.name} has been stopped. Data connections are now closed.`);
        }
    }
    
    animateStatus() {
        const indicator = document.querySelector('.status-indicator');
        if (!this.isActive) return;
        
        indicator.style.animation = 'pulse 2s infinite';
        setTimeout(() => {
            if (this.isActive) this.animateStatus();
        }, 2000);
    }
    
    switchSection(sectionId) {
        // Update navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.dataset.section === sectionId) {
                link.classList.add('active');
            }
        });
        
        // Show selected section
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
            if (section.id === sectionId) {
                section.classList.add('active');
            }
        });
        
        // Special handling for analytics section
        if (sectionId === 'analytics') {
            this.updateAnalytics();
        }
    }
    
    switchSettings(settingId) {
        // Update settings navigation
        document.querySelectorAll('.settings-menu-item').forEach(item => {
            item.classList.remove('active');
            if (item.dataset.setting === settingId) {
                item.classList.add('active');
            }
        });
        
        // Show selected settings section
        document.querySelectorAll('.settings-section').forEach(section => {
            section.classList.remove('active');
            if (section.id === settingId) {
                section.classList.add('active');
            }
        });
    }
    
    switchHelp(helpId) {
        // Update help navigation
        document.querySelectorAll('.help-category').forEach(item => {
            item.classList.remove('active');
            if (item.dataset.help === helpId) {
                item.classList.add('active');
            }
        });
        
        // Show selected help section
        document.querySelectorAll('.help-section').forEach(section => {
            section.classList.remove('active');
            if (section.id === helpId) {
                section.classList.add('active');
            }
        });
    }
    
    sendMessage() {
        const input = document.getElementById('userInput');
        const message = input.value.trim();
        
        if (!message) return;
        
        // Add user message
        this.addMessage('user', message);
        input.value = '';
        
        // If AI is not active, start it
        if (!this.isActive) {
            this.toggleAI();
            setTimeout(() => this.processAIResponse(message), 1000);
        } else {
            this.processAIResponse(message);
        }
    }
    
    addMessage(sender, text) {
        const chatMessages = document.getElementById('chatMessages');
        const messageDiv = document.createElement('div');
        const timestamp = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        
        messageDiv.className = `message ${sender}-message`;
        messageDiv.innerHTML = `
            <div class="message-avatar">
                <div class="avatar-icon">${sender === 'ai' ? '📮' : '👤'}</div>
            </div>
            <div class="message-content">
                <div class="message-header">
                    <span class="message-sender">${sender === 'ai' ? 'Postie AI' : 'You'}</span>
                    <span class="message-time">${timestamp}</span>
                </div>
                <div class="message-text">${this.formatMessage(text)}</div>
            </div>
        `;
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        // Store in conversation history
        this.conversationHistory.push({
            sender,
            text,
            timestamp: new Date().toISOString()
        });
    }
    
    formatMessage(text) {
        // Convert URLs to clickable links
        text = text.replace(/(https?:\/\/[^\s]+)/g, '<a href="$1" target="_blank">$1</a>');
        
        // Convert markdown-style bold
        text = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        
        // Convert newlines to br tags
        text = text.replace(/\n/g, '<br>');
        
        return text;
    }
    
    processAIResponse(userMessage) {
        // Show typing indicator
        this.showTypingIndicator();
        
        // Simulate AI processing time
        setTimeout(() => {
            this.removeTypingIndicator();
            const response = this.generateAIResponse(userMessage);
            this.addMessage('ai', response);
        }, 1000 + Math.random() * 1500);
    }
    
    showTypingIndicator() {
        const chatMessages = document.getElementById('chatMessages');
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message ai-message';
        typingDiv.id = 'typingIndicator';
        typingDiv.innerHTML = `
            <div class="message-avatar">
                <div class="avatar-icon">📮</div>
            </div>
            <div class="message-content">
                <div class="message-header">
                    <span class="message-sender">Postie AI</span>
                    <span class="message-time">Just now</span>
                </div>
                <div class="message-text">
                    <div class="typing-indicator">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </div>
            </div>
        `;
        
        chatMessages.appendChild(typingDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        // Add CSS for typing indicator if not already present
        if (!document.getElementById('typingStyles')) {
            const style = document.createElement('style');
            style.id = 'typingStyles';
            style.textContent = `
                .typing-indicator {
                    display: inline-flex;
                    align-items: center;
                    gap: 4px;
                    height: 20px;
                }
                .typing-indicator span {
                    width: 8px;
                    height: 8px;
                    border-radius: 50%;
                    background: #3b82f6;
                    opacity: 0.6;
                    animation: typing 1.4s infinite ease-in-out both;
                }
                .typing-indicator span:nth-child(1) { animation-delay: -0.32s; }
                .typing-indicator span:nth-child(2) { animation-delay: -0.16s; }
                @keyframes typing {
                    0%, 80%, 100% { transform: scale(0.8); opacity: 0.6; }
                    40% { transform: scale(1); opacity: 1; }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    removeTypingIndicator() {
        const typingIndicator = document.getElementById('typingIndicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }
    
    generateAIResponse(userMessage) {
        const message = userMessage.toLowerCase();
        const dataSourcesUsed = this.getRandomDataSources(2, 4);
        
        // Define response templates based on query type
        let response = '';
        
        if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
            response = `Hello! I'm ${this.name}. I'm currently connected to ${this.dataSources.length} data sources and ready to help you with any question.`;
        } 
        else if (message.includes('weather')) {
            response = `Based on real-time data from weather APIs and satellite imagery, I can provide accurate weather information. Current conditions show partly cloudy with a temperature of 72°F. Forecast for tomorrow: Sunny with highs around 75°F.`;
        }
        else if (message.includes('news') || message.includes('headline')) {
            response = `Analyzing news from multiple sources including major publications and real-time feeds. Today's top stories include advancements in AI research, global market updates, and technology breakthroughs. I've cross-referenced 12 different news sources for accuracy.`;
        }
        else if (message.includes('stock') || message.includes('market')) {
            response = `Accessing financial databases and real-time market data. Major indices are showing mixed performance today. Technology sector is up 1.2% while energy is down 0.8%. I can provide detailed analysis on specific stocks or sectors if you're interested.`;
        }
        else if (message.includes('calculate') || message.includes('math')) {
            const numbers = message.match(/\d+/g);
            if (numbers && numbers.length >= 2) {
                const a = parseInt(numbers[0]);
                const b = parseInt(numbers[1]);
                const sum = a + b;
                response = `Using computational algorithms, I've calculated that ${a} + ${b} = ${sum}. I can perform complex calculations across multiple data points if needed.`;
            } else {
                response = `I can help with calculations! Just provide me with the numbers and operation you'd like me to perform. I can access computational databases for complex mathematical operations.`;
            }
        }
        else if (message.includes('time') || message.includes('date')) {
            const now = new Date();
            response = `Based on synchronized time servers and calendar databases, the current time is ${now.toLocaleTimeString()} and the date is ${now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}.`;
        }
        else if (message.includes('who are you') || message.includes('your name')) {
            response = `I'm ${this.name}, an advanced AI assistant designed to access and process data from multiple sources. I can tap into databases, APIs, real-time feeds, and historical archives to provide comprehensive answers to your questions.`;
        }
        else if (message.includes('data') && message.includes('access')) {
            response = `I'm currently connected to ${this.dataSources.length} data sources including ${dataSourcesUsed.join(', ')}. I can cross-reference information across these sources to provide accurate and comprehensive answers.`;
        }
        else if (message.includes('help')) {
            response = `I can help you with a wide range of tasks! Here's what I can do:
            <br><br>
            • Answer questions using real-time data from multiple sources
            <br>
            • Provide analysis and insights on various topics
            <br>
            • Perform calculations and data processing
            <br>
            • Summarize information from different data streams
            <br>
            • Generate reports based on available data
            <br><br>
            Just ask me anything!`;
        }
        else {
            // Generic intelligent response
            const topics = ['data analysis', 'real-time information', 'historical context', 'predictive insights'];
            const topic = topics[Math.floor(Math.random() * topics.length)];
            
            response = `I've processed your query by accessing multiple data sources including ${dataSourcesUsed.join(', ')}. Based on my analysis across these sources, I can provide comprehensive information about this topic. Would you like me to focus on any specific aspect such as ${topic}?`;
        }
        
        // Add data source reference
        response += `<br><br><small><i class="fas fa-database"></i> Data sources accessed: ${dataSourcesUsed.join(', ')}</small>`;
        
        return response;
    }
    
    getRandomDataSources(min, max) {
        const count = Math.floor(Math.random() * (max - min + 1)) + min;
        const shuffled = [...this.dataSources].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, count);
    }
    
    startAnalytics() {
        this.updateAnalytics();
        this.addMessage('ai', 'Analytics dashboard has been refreshed with latest data. I\'ve processed performance metrics from all connected data sources.');
    }
    
    updateAnalytics() {
        // Update metric values with animations
        const metrics = document.querySelectorAll('.metric-value');
        metrics.forEach(metric => {
            const current = parseInt(metric.textContent.replace(/[^0-9]/g, ''));
            const change = Math.floor(Math.random() * 10) - 2;
            const newValue = Math.max(100, current + change);
            
            // Animate the change
            this.animateValue(metric, current, newValue, 1000);
        });
        
        // Update progress bars
        const progressBars = document.querySelectorAll('.progress-bar');
        progressBars.forEach(bar => {
            const currentWidth = parseInt(bar.style.width);
            const newWidth = Math.min(100, Math.max(10, (currentWidth || 75) + (Math.random() * 20 - 10)));
            
            bar.style.width = `${newWidth}%`;
        });
        
        // Update change indicators
        const changes = document.querySelectorAll('.metric-change');
        changes.forEach(change => {
            const isPositive = Math.random() > 0.3;
            const value = isPositive ? 
                `+${(Math.random() * 5).toFixed(1)}%` : 
                `-${(Math.random() * 3).toFixed(1)}%`;
            
            change.textContent = value;
            change.className = `metric-change ${isPositive ? 'positive' : 'negative'}`;
        });
    }
    
    animateValue(element, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const value = Math.floor(progress * (end - start) + start);
            element.textContent = this.formatNumber(value) + (element.textContent.includes('TB') ? ' TB' : element.textContent.includes('s') ? 's' : '');
            
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }
    
    formatNumber(num) {
        if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'k';
        }
        return num.toString();
    }
    
    initializeCharts() {
        // Add CSS for pulse animation if not already present
        if (!document.getElementById('pulseAnimation')) {
            const style = document.createElement('style');
            style.id = 'pulseAnimation';
            style.textContent = `
                @keyframes pulse {
                    0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }
                    70% { box-shadow: 0 0 0 10px rgba(16, 185, 129, 0); }
                    100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
                }
            `;
            document.head.appendChild(style);
        }
    }
}

// Initialize Postie AI when the page loads
document.addEventListener('DOMContentLoaded', () => {
    window.postieAI = new PostieAI();
    
    // Add some sample conversation
    setTimeout(() => {
        if (window.postieAI) {
            window.postieAI.addMessage('ai', 'Try asking me questions like: "What\'s the latest tech news?" or "Can you help me analyze this data?" or "What data sources do you have access to?"');
        }
    }, 2000);
});