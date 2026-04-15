/* ==================== AI Chatbot Functions ==================== */

// AI Responses Dictionary
const aiResponses = {
    greeting: [
        "Hey! Welcome to Nebula! How can I help you today?",
        "Hi there! I'm Nebula AI. What would you like to know?",
        "Hello! Ask me anything about our Minecraft server!"
    ],
    server: [
        "Nebula is a premium Minecraft server with custom content, active community, and dedicated staff!",
        "Our server IP is: nebula.play",
        "We offer amazing gameplay with 24/7 uptime and minimal lag!"
    ],
    ranks: [
        "We have 3 awesome ranks: Nebula ($4.99), Eclipse ($9.99 - Most Popular!), and Soul ($19.99)",
        "Each rank comes with exclusive perks like exp boosts, custom cosmetics, and priority support!",
        "Check out our Ranks page to see detailed features for each rank!"
    ],
    staff: [
        "Our amazing staff team includes: Carly (the goat), Voxity (The OG), Xblake_2012x (dev), Ramennoodles2025 (mod), and gamenuker (the OG and goated builder)!",
        "Our team works hard to keep Nebula running smooth and fun for everyone!"
    ],
    discord: [
        "Join our Discord community at: https://discord.gg/zaYjMZSt",
        "Our Discord is the best place to connect with players, get support, and hear about events!",
        "Click the Discord link in the nav bar or just ask me and I'll help you!"
    ],
    help: [
        "I can help you with: server info, ranks, staff, Discord, gameplay tips, and more!",
        "Just ask me any question about Nebula and I'll do my best to help!"
    ],
    join: [
        "To join Nebula, use the server IP: nebula.play",
        "You can also purchase a rank on our Ranks page to get exclusive benefits!"
    ]
};

// Keywords for response matching
const keywords = {
    greeting: ['hello', 'hi', 'hey', 'greetings', 'sup', 'yo'],
    server: ['server', 'ip', 'about', 'what', 'minecraft', 'play'],
    ranks: ['rank', 'price', 'pricing', 'cost', 'nebula rank', 'eclipse', 'soul', 'buy', 'purchase'],
    staff: ['staff', 'team', 'owner', 'admin', 'moderator', 'carly', 'voxity', 'xblake', 'ramennoodles', 'gamenuker'],
    discord: ['discord', 'invite', 'join the discord', 'support', 'help'],
    help: ['help', 'assist', 'how', 'what can', 'tell me'],
    join: ['join', 'play', 'connect', 'start', 'begin']
};

// Get random response from category
function getRandomResponse(category) {
    const responses = aiResponses[category] || aiResponses.help;
    return responses[Math.floor(Math.random() * responses.length)];
}

// Analyze user message and generate response
function generateAIResponse(userMessage) {
    const message = userMessage.toLowerCase().trim();
    
    // Check for keyword matches
    for (const [category, words] of Object.entries(keywords)) {
        if (words.some(word => message.includes(word))) {
            return getRandomResponse(category);
        }
    }
    
    // Default responses for common questions
    if (message.includes('thanks') || message.includes('thank you')) {
        return "You're welcome! Feel free to ask me anything else! 😊";
    }
    
    if (message.includes('bye') || message.includes('goodbye')) {
        return "See you later! Have fun on Nebula! 👋";
    }
    
    if (message.includes('?')) {
        return "That's a great question! Feel free to join our Discord for more detailed answers at: https://discord.gg/zaYjMZSt";
    }
    
    // Fallback response
    return "I'm not sure about that, but feel free to check out our Discord server for more help: https://discord.gg/zaYjMZSt";
}

// Toggle Chatbot
function toggleChatbot() {
    const modal = document.getElementById('aiChatbotModal');
    modal.classList.toggle('active');
    
    if (modal.classList.contains('active')) {
        document.getElementById('chatInput').focus();
    }
}

// Send Message
function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Add user message
    addMessage(message, 'user');
    input.value = '';
    
    // Simulate AI thinking
    setTimeout(() => {
        const response = generateAIResponse(message);
        addMessage(response, 'ai');
    }, 500);
}

// Handle Enter Key
function handleChatInput(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

// Add Message to Chat
function addMessage(text, sender) {
    const messagesContainer = document.getElementById('chatbotMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    // Allow links in messages
    if (text.includes('http')) {
        contentDiv.innerHTML = text.replace(/(https?:\/\/[^\s]+)/g, '<a href="$1" target="_blank">$1</a>');
    } else {
        contentDiv.textContent = text;
    }
    
    messageDiv.appendChild(contentDiv);
    messagesContainer.appendChild(messageDiv);
    
    // Auto scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Initialize chatbot on page load
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('aiChatbotModal');
    if (modal) {
        // Add initial greeting
        setTimeout(() => {
            // Don't show initial message, let user start the conversation
        }, 100);
    }
});

// Close chatbot when pressing Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const modal = document.getElementById('aiChatbotModal');
        if (modal && modal.classList.contains('active')) {
            toggleChatbot();
        }
    }
});
