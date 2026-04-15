# Nebula - Minecraft Server Website

Your premium Minecraft server website with a stunning space-themed design, AI chatbot, and complete management system.

## 🌟 Features

### Pages
- **Home Page** - Server overview with animated background, staff team, and community info
- **Ranks Page** - 3 rank tiers (Nebula, Eclipse, Soul) with pricing and features
- **Login Page** - User authentication with Discord integration
- **Register Page** - Account creation with email and password
- **Forgot Password Page** - Password recovery functionality
- **AI Chatbot** - Interactive bot that answers questions about the server

### Design Elements
- **Minecraft Space Theme** - Beautiful gradient backgrounds with animated stars and rockets
- **Color Scheme**:
  - Primary: Cyan Blue (#00b4ff)
  - Accent: Neon Green (#00ff88)
  - Background: Dark Navy (#0a0e27)
  - Secondary Background: Darker Navy (#050819)

### Interactive Features
- Animated rocket particles moving across the background
- Smooth page transitions and hover effects
- Copy server IP to clipboard functionality
- Discord invitation integration (https://discord.gg/zaYjMZSt)
- Notifications for user actions
- AI chatbot for server support

## 📁 Project Structure

```
Nebula Network/
├── index.html                 # Home page
├── ranks.html                 # Ranks/pricing page
├── login.html                 # Login page
├── register.html              # Registration page
├── forgot-password.html       # Password recovery
├── css/
│   ├── style.css              # Main styles
│   ├── auth.css               # Authentication pages styles
│   └── ai-chatbot.css         # Chatbot styles
├── js/
│   ├── main.js                # Main functionality
│   └── ai-chatbot.js          # Chatbot logic
└── assets/                    # Images and resources (optional)
```

## 🚀 Getting Started

1. **Open the Website**
   - Simply open `index.html` in any modern web browser
   - No server installation required for basic functionality

2. **Different Sections**
   - Home: Overview and staff information
   - Ranks: View pricing and rank features
   - Login/Register: Create or access your account
   - Discord: Join the community

3. **AI Chatbot**
   - Click the robot button in the bottom-right corner
   - Ask questions about the server, ranks, staff, or join instructions
   - The AI responds intelligently based on keywords

## 🎮 Server Information

- **Server IP**: nebula.play
- **Discord**: https://discord.gg/zaYjMZSt
- **Staff Team**:
  - Carly (the goat)
  - Voxity (The OG)
  - Xblake_2012x (dev)
  - Ramennoodles2025 (mod)
  - gamenuker (the OG and goated builder)

## 💰 Rank Pricing

| Rank | Price | Features |
|------|-------|----------|
| **Nebula** | $4.99/mo | Custom Color, 2x EXP, /home, Support, Chat Tag |
| **Eclipse** | $9.99/mo | Everything + 3x EXP, VIP Chat, Cosmetics, Queue (Most Popular!) |
| **Soul** | $19.99/mo | Everything + 5x EXP, Custom Pet, Admin Commands, 24/7 Support |

## 🎨 Customization

### Colors
Edit the `:root` section in `css/style.css`:
```css
:root {
    --primary-color: #00b4ff;      /* Cyan */
    --accent: #00ff88;              /* Green */
    --dark-bg: #0a0e27;             /* Dark Navy */
}
```

### Discord Link
Update the Discord invite link in `js/main.js`:
```javascript
const DISCORD_INVITE = 'https://discord.gg/YOUR_INVITE_CODE';
```

### Server IP
Update the server IP in `js/main.js` and HTML files (search for "nebula.play")

### AI Chatbot Responses
Edit the `aiResponses` object in `js/ai-chatbot.js` to customize chatbot answers

## 📱 Responsive Design

The website is fully responsive and works on:
- Desktop (1920x1080 and above)
- Tablets (768px - 1024px)
- Mobile (320px - 767px)

## 🔧 Browser Compatibility

- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Mobile Browsers

## 💡 Tips

1. **AI Chatbot** - The chatbot can be improved by adding more keywords and responses
2. **Authentication** - For production, connect to a backend server for real authentication
3. **Animations** - All animations use CSS and JavaScript for smooth performance
4. **Hosting** - Upload all files to any web hosting service to make it live

## 🚀 Future Enhancements

- Backend authentication system
- Payment gateway integration
- Real-time player count
- Server status page
- News/blog section
- Advanced analytics
- Multi-language support

## 📞 Support

For more information, join our Discord server: https://discord.gg/zaYjMZSt

---

**Created for Nebula Minecraft Server** ⭐
