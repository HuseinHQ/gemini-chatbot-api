# Gemini AI Chatbot

A modern, responsive AI chatbot application powered by Google's Gemini AI with a beautiful split-view interface. Features real-time markdown formatting, code syntax highlighting, and an intuitive user experience.

## 🌟 Features

### **Split-View Interface**
- **Left Panel**: AI responses with rich formatting
- **Right Panel**: Chat interface for user messages
- **Responsive Design**: Adapts to mobile and desktop screens

### **Rich Text Formatting**
- ✅ **Markdown Support**: Bold, italic, headers, lists
- ✅ **Code Highlighting**: Syntax highlighting for code blocks
- ✅ **Copy to Clipboard**: One-click code copying
- ✅ **Inline Code**: Highlighted inline code snippets
- ✅ **Blockquotes**: Styled quote blocks
- ✅ **Lists**: Both bullet points and numbered lists

### **User Experience**
- 🎯 **Real-time Responses**: Instant AI interactions
- ⚡ **Smooth Animations**: Slide-in effects for messages
- 🔄 **Thinking Indicator**: Animated loading states
- 📱 **Mobile Friendly**: Touch-optimized interface
- 🎨 **Modern UI**: Clean, professional design

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- Google Gemini API Key

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd gemini-chatbot-api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   PORT=3001
   ```

4. **Start the application**
   ```bash
   # Development mode (with auto-reload)
   npm run dev
   
   # Production mode
   npm start
   ```

5. **Open your browser**
   Navigate to `http://localhost:3001`

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Your Google Gemini API key | ✅ Yes |
| `PORT` | Server port (default: 3001) | ❌ No |

### Gemini Model Configuration

The application uses `gemini-2.5-flash` model by default. You can modify this in `config/gemini.js`:

```javascript
export const GEMINI_MODEL = "gemini-2.5-flash";
```

## 📁 Project Structure

```
gemini-chatbot-api/
├── 📁 config/
│   └── gemini.js          # Gemini AI configuration
├── 📁 public/
│   ├── index.html         # Main HTML file
│   ├── script.js          # Frontend JavaScript
│   └── style.css          # Custom styles
├── helpers.js             # Utility functions
├── index.js               # Express server
├── package.json           # Dependencies
└── README.md              # This file
```

## 🛠️ API Endpoints

### `POST /api/chat`

Send a message to the AI and receive a response.

**Request Body:**
```json
{
  "messages": [
    {
      "role": "user",
      "content": "Hello, how are you?"
    }
  ]
}
```

**Response:**
```json
{
  "result": "I'm doing well, thank you for asking! How can I help you today?"
}
```

**Error Response:**
```json
{
  "error": "Error message here"
}
```

## 🎨 UI Components

### Chat Interface (Right Panel)
- User message input
- Send button with icon
- Message history
- Smooth scrolling

### AI Response Panel (Left Panel)
- Formatted AI responses
- Code blocks with syntax highlighting
- Copy buttons for code snippets
- Thinking animation during processing

### Supported Markdown Features

| Feature | Syntax | Rendered |
|---------|--------|----------|
| **Bold** | `**text**` | **text** |
| *Italic* | `*text*` | *text* |
| `Code` | `` `code` `` | `code` |
| Headers | `# ## ###` | Various header sizes |
| Lists | `- item` or `1. item` | Bullet/numbered lists |
| Code Blocks | ``` ```language``` ``` | Syntax highlighted |
| Quotes | `> quote` | Styled blockquotes |

## 🔧 Customization

### Styling
Modify `public/style.css` to customize:
- Color schemes
- Layout dimensions
- Animation effects
- Responsive breakpoints

### AI Model
Change the Gemini model in `config/gemini.js`:
```javascript
export const GEMINI_MODEL = "gemini-pro"; // or other models
```

### Response Formatting
Customize markdown rendering in `public/script.js`:
```javascript
function formatMarkdown(text) {
  // Add your custom formatting rules here
}
```

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- **Desktop**: Split-view layout (70% AI responses, 30% chat)
- **Tablet**: Adjusted proportions
- **Mobile**: Stacked layout for optimal touch interaction

## 🚀 Deployment

### Local Development
```bash
npm run dev
```

### Production
```bash
npm start
```

### Environment Setup
For production deployment, ensure:
1. Set `NODE_ENV=production`
2. Configure proper `PORT` if needed
3. Secure your `GEMINI_API_KEY`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

## 🆘 Troubleshooting

### Common Issues

**API Key Issues**
- Ensure your Gemini API key is valid
- Check that the key is properly set in `.env`

**Port Conflicts**
- Change the port in `.env` if 3001 is in use
- Use `PORT=3002` or any available port

**Module Issues**
- Run `npm install` to ensure all dependencies are installed
- Check Node.js version compatibility

### Debug Mode
Enable debug logging by setting:
```env
NODE_ENV=development
```

## 🔗 Links

- [Google Gemini AI Documentation](https://ai.google.dev/)
- [Express.js Documentation](https://expressjs.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)

---

**Built with ❤️ using Google Gemini AI, Express.js, and modern web technologies.**
