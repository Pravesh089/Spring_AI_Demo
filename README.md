# Pravesh AI - IntelliaTech 🚀

A high-performance, modern AI Chat Platform built with **Spring Boot** and **Spring AI**, leveraging **Groq** for lightning-fast text generation and **Stability AI** for stunning image creation.

![Pravesh AI Interface](https://via.placeholder.com/800x400?text=Pravesh+AI+UI+Preview) <!-- Replace with your actual screenshot URL if you have one -->

## ✨ Features

- ⚡ **Real-time Streaming**: Enjoy a synchronous typing experience with ultra-fast responses from Groq's Llama models.
- 🖼️ **Text-to-Image Generation**: Generate high-quality images directly in chat using Stability AI (SDXL).
- 🧠 **Smart Conversation Memory**: Context-aware chat that remembers your previous messages in the current session.
- 🎙️ **Voice Interaction**: Integrated Web Speech API for hands-free interaction.
- 📝 **Markdown & Code Support**: Fully rendered Markdown with syntax highlighting for code blocks.
- 💎 **Premium UI**: Modern dark-mode interface with glassmorphism effects and smooth animations.

## 🛠️ Technology Stack

- **Backend**: Java 17, Spring Boot 3.4+, Spring AI
- **LLM**: Groq (Llama 3.1 / 3.3)
- **Image Gen**: Stability AI (Stable Diffusion XL)
- **Frontend**: Vanilla JS, HTML5, CSS3 (Glassmorphism)
- **Libraries**: `marked.js` (Markdown), `highlight.js` (Syntax Highlighting)

## 🚀 Getting Started

### Prerequisites

- **Java 17** or higher
- **Maven 3.6+**
- **API Keys**:
  - [Groq API Key](https://console.groq.com/)
  - [Stability AI API Key](https://platform.stability.ai/)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/Spring-ai-demo.git
   cd Spring-ai-demo
   ```

2. Configure your API keys in `src/main/resources/application.properties`:
   ```properties
   spring.ai.openai.api-key=${GROQ_API_KEY}
   spring.ai.stabilityai.api-key=${STABILITY_API_KEY}
   ```
   *Note: It is recommended to use environment variables instead of hardcoding keys.*

### Setting Environment Variables

**Windows (CMD):**
```cmd
set GROQ_API_KEY=your_groq_key
set STABILITY_API_KEY=your_stability_key
```

**Windows (PowerShell):**
```powershell
$env:GROQ_API_KEY="your_groq_key"
$env:STABILITY_API_KEY="your_stability_key"
```

### Running the App

```bash
mvn clean spring-boot:run
```

The application will be available at [http://localhost:8080](http://localhost:8080).

## 💡 Usage Guide

- **Normal Chat**: Just type your query and press Enter.
- **Generate Images**: Use the `/image` command followed by your prompt.
  - Example: `/image A futuristic cityscape in 8k resolution`
- **Voice Input**: Click the microphone icon to start speaking.

## 🛡️ License

Distributed under the MIT License. See `LICENSE` for more information.

---
Built with ❤️ by [Pravesh](https://github.com/Pravesh089)
