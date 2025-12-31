document.addEventListener('DOMContentLoaded', () => {
    const messagesArea = document.getElementById('messages-area');
    const userInput = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');
    const micBtn = document.getElementById('mic-btn');

    // Auto-focus input
    userInput.focus();

    // Voice Recognition Setup
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.lang = 'en-US';

        micBtn.addEventListener('click', () => {
            if (micBtn.classList.contains('recording')) {
                recognition.stop();
            } else {
                recognition.start();
            }
        });

        recognition.onstart = () => {
            micBtn.classList.add('recording');
            userInput.placeholder = "Listening...";
        };

        recognition.onend = () => {
            micBtn.classList.remove('recording');
            userInput.placeholder = "Type your message here...";
        };

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            userInput.value = transcript;
            setTimeout(() => handleSend(), 500); // Auto-send after a pause
        };
    } else {
        micBtn.style.display = 'none'; // Hide if not supported
        console.log("Web Speech API not supported");
    }

    // Generate a simple unique ID for this session
    const chatId = 'session-' + Date.now();

    function addMessage(content, isUser) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;

        if (isUser) {
            messageDiv.textContent = content;
        } else {
            // For bot, we add structure for avatar
            const avatar = document.createElement('div');
            avatar.className = 'avatar';
            avatar.textContent = 'AI';

            const contentDiv = document.createElement('div');
            contentDiv.className = 'content';
            contentDiv.textContent = content;

            messageDiv.appendChild(avatar);
            messageDiv.appendChild(contentDiv);
        }

        messagesArea.appendChild(messageDiv);
        scrollToBottom();
    }

    function scrollToBottom() {
        messagesArea.scrollTop = messagesArea.scrollHeight;
    }

    async function handleSend() {
        const message = userInput.value.trim();
        if (!message) return;

        // UI Updates
        addMessage(message, true);
        userInput.value = '';
        userInput.disabled = true;
        sendBtn.disabled = true;

        // Loading indicator
        const loadingId = 'loading-' + Date.now();
        const loadingDiv = document.createElement('div');
        loadingDiv.className = 'message bot-message';
        loadingDiv.id = loadingId;
        loadingDiv.innerHTML = `
            <div class="avatar">AI</div>
            <div class="content">Thinking...</div>
        `;
        messagesArea.appendChild(loadingDiv);
        scrollToBottom();

        try {
            // Check for image generation command
            if (message.toLowerCase().startsWith('/image ')) {
                const prompt = message.substring(7);
                const response = await fetch(`/image?prompt=${encodeURIComponent(prompt)}`);

                const loadingElement = document.getElementById(loadingId);
                if (loadingElement) loadingElement.remove();

                if (!response.ok) throw new Error('Image generation failed');

                const imageUrl = await response.text();

                const botMessageId = 'msg-' + Date.now();
                const messageDiv = document.createElement('div');
                messageDiv.className = 'message bot-message';
                messageDiv.innerHTML = `
                    <div class="avatar">AI</div>
                    <div class="content">
                        <img src="${imageUrl}" alt="Generated Image" style="max-width: 100%; border-radius: 8px;">
                    </div>
                `;
                messagesArea.appendChild(messageDiv);
                scrollToBottom();
                return; // Stop here
            }

            // Normal Chat: Call the Spring Boot backend with streaming and memory
            const response = await fetch(`/generate?message=${encodeURIComponent(message)}&chatId=${chatId}`);

            // Remove loading indicator immediately as we start streaming
            const loadingElement = document.getElementById(loadingId);
            if (loadingElement) loadingElement.remove();

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            // Create a new empty message for the bot
            const botMessageId = 'msg-' + Date.now();
            const messageDiv = document.createElement('div');
            messageDiv.className = 'message bot-message';
            messageDiv.innerHTML = `
                <div class="avatar">AI</div>
                <div class="content" id="${botMessageId}"></div>
            `;
            messagesArea.appendChild(messageDiv);

            const contentDiv = document.getElementById(botMessageId);
            // Add markdown-body class for styling
            contentDiv.classList.add('markdown-body');

            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let fullText = "";

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                const chunk = decoder.decode(value, { stream: true });
                fullText += chunk;

                // Parse markdown and sanitize (basic)
                contentDiv.innerHTML = marked.parse(fullText);

                // Highlight code blocks
                contentDiv.querySelectorAll('pre code').forEach((block) => {
                    hljs.highlightElement(block);
                });

                scrollToBottom();
            }

        } catch (error) {
            console.error('Error:', error);
            const loadingElement = document.getElementById(loadingId);
            if (loadingElement) loadingElement.remove();

            addMessage("Sorry, I encountered an error connecting to the AI. Please make sure the backend is running and the GROQ_API_KEY is set.", false);
        } finally {
            userInput.disabled = false;
            sendBtn.disabled = false;
            userInput.focus();
        }
    }

    // Event Listeners
    sendBtn.addEventListener('click', handleSend);

    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    });
});
