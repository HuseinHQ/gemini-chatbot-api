document.addEventListener("DOMContentLoaded", () => {
  const chatForm = document.getElementById("chat-form");
  const userInput = document.getElementById("user-input");
  const chatBox = document.getElementById("chat-box");
  const aiResponsesBox = document.getElementById("ai-responses");
  const submitButton = chatForm.querySelector('button[type="submit"]');
  const apiEndpoint = "/api/chat";

  let messages = []; // To store the history of the conversation

  chatForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const userMessageContent = userInput.value.trim();
    if (!userMessageContent) return;

    submitButton.disabled = true;

    // Add user message to chat box and history
    addMessageToChat("user", userMessageContent);
    messages.push({ role: "user", content: userMessageContent });
    userInput.value = "";

    // Add a thinking indicator to AI responses
    const thinkingIndicator = addThinkingIndicator();

    try {
      const response = await fetch(apiEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Network response was not ok");
      }

      const data = await response.json();
      const aiMessageContent = data.result;

      // Remove thinking indicator and add formatted AI response
      thinkingIndicator.remove();
      addAIResponse(aiMessageContent);

      // Add AI response to history
      messages.push({ role: "model", content: aiMessageContent });
    } catch (error) {
      console.error("Error:", error);
      thinkingIndicator.remove();
      addAIResponse(`Sorry, something went wrong: ${error.message}`, true);
    } finally {
      submitButton.disabled = false;
    }
  });

  function addMessageToChat(role, content) {
    const messageElement = document.createElement("div");
    messageElement.classList.add(
      "rounded-lg",
      "py-2",
      "px-3",
      "max-w-[85%]",
      "break-words",
      "animate-slide-in-right"
    );

    if (role === "user") {
      messageElement.classList.add(
        "self-end",
        "bg-blue-600",
        "text-white",
        "ml-auto"
      );
      messageElement.textContent = content;
    }

    chatBox.appendChild(messageElement);
    chatBox.scrollTop = chatBox.scrollHeight;
    return messageElement;
  }

  function addThinkingIndicator() {
    const indicator = document.createElement("div");
    indicator.classList.add(
      "flex",
      "items-center",
      "space-x-2",
      "p-4",
      "bg-gray-50",
      "rounded-lg",
      "border",
      "border-gray-200",
      "animate-pulse"
    );
    indicator.innerHTML = `
      <div class="flex space-x-1">
        <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
        <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.1s"></div>
        <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
      </div>
      <span class="text-gray-600">AI is thinking...</span>
    `;

    // Clear the placeholder text if it exists
    const placeholder = aiResponsesBox.querySelector(".text-gray-500");
    if (placeholder) {
      placeholder.remove();
    }

    aiResponsesBox.appendChild(indicator);
    aiResponsesBox.scrollTop = aiResponsesBox.scrollHeight;
    return indicator;
  }

  function addAIResponse(content, isError = false) {
    const responseElement = document.createElement("div");
    responseElement.classList.add(
      "mb-6",
      "p-4",
      "rounded-lg",
      "border",
      "animate-slide-in-left"
    );

    if (isError) {
      responseElement.classList.add("bg-red-50", "border-red-200");
    } else {
      responseElement.classList.add("bg-white", "border-gray-200", "shadow-sm");
    }

    // Format the content with markdown-like styling
    responseElement.innerHTML = formatMarkdown(content);

    aiResponsesBox.appendChild(responseElement);
    aiResponsesBox.scrollTop = aiResponsesBox.scrollHeight;
    return responseElement;
  }

  function formatMarkdown(text) {
    // Escape HTML first
    let formatted = text.replace(/</g, "&lt;").replace(/>/g, "&gt;");

    // Handle code blocks (```)
    formatted = formatted.replace(
      /```(\w+)?\n([\s\S]*?)```/g,
      (match, lang, code) => {
        const language = lang || "text";
        const codeId = Math.random().toString(36).substr(2, 9);
        return `<div class="relative">
        <div class="absolute top-2 right-2 flex items-center space-x-2">
          <span class="text-xs text-gray-400 bg-gray-800 px-2 py-1 rounded">${language}</span>
          <button onclick="copyCode('${codeId}')" class="text-xs text-gray-400 hover:text-white bg-gray-700 hover:bg-gray-600 px-2 py-1 rounded transition-colors">Copy</button>
        </div>
        <pre class="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto my-3 font-mono text-sm"><code id="${codeId}">${code.trim()}</code></pre>
      </div>`;
      }
    );

    // Handle inline code (`)
    formatted = formatted.replace(
      /`([^`]+)`/g,
      '<code class="bg-gray-100 px-2 py-1 rounded text-sm font-mono text-red-600">$1</code>'
    );

    // Handle bold text (**)
    formatted = formatted.replace(
      /\*\*(.*?)\*\*/g,
      '<strong class="font-semibold text-gray-900">$1</strong>'
    );

    // Handle italic text (*)
    formatted = formatted.replace(
      /\*(.*?)\*/g,
      '<em class="italic text-gray-700">$1</em>'
    );

    // Handle line breaks
    formatted = formatted.replace(/\n\n/g, '</p><p class="mb-3">');
    formatted = formatted.replace(/\n/g, "<br>");

    // Handle lists
    formatted = formatted.replace(
      /^- (.+)$/gm,
      '<li class="ml-4 mb-1 list-disc list-inside">$1</li>'
    );
    formatted = formatted.replace(
      /^(\d+)\. (.+)$/gm,
      '<li class="ml-4 mb-1 list-decimal list-inside">$1. $2</li>'
    );

    // Handle headers
    formatted = formatted.replace(
      /^### (.*$)/gm,
      '<h3 class="text-lg font-semibold text-gray-800 mt-4 mb-2 border-b border-gray-200 pb-1">$1</h3>'
    );
    formatted = formatted.replace(
      /^## (.*$)/gm,
      '<h2 class="text-xl font-semibold text-gray-800 mt-4 mb-2 border-b border-gray-300 pb-1">$1</h2>'
    );
    formatted = formatted.replace(
      /^# (.*$)/gm,
      '<h1 class="text-2xl font-bold text-gray-900 mt-4 mb-3 border-b border-gray-400 pb-2">$1</h1>'
    );

    // Handle blockquotes
    formatted = formatted.replace(
      /^> (.+)$/gm,
      '<blockquote class="border-l-4 border-blue-500 pl-4 py-2 bg-blue-50 italic text-gray-700 my-2">$1</blockquote>'
    );

    // Wrap in paragraphs if not already wrapped
    if (
      !formatted.includes("<p>") &&
      !formatted.includes("<h1>") &&
      !formatted.includes("<h2>") &&
      !formatted.includes("<h3>") &&
      !formatted.includes("<pre>") &&
      !formatted.includes("<blockquote>")
    ) {
      formatted = `<p class="mb-3 leading-relaxed text-gray-800">${formatted}</p>`;
    }

    return formatted;
  }

  // Global function for copying code
  window.copyCode = function (codeId) {
    const codeElement = document.getElementById(codeId);
    if (codeElement) {
      navigator.clipboard
        .writeText(codeElement.textContent)
        .then(() => {
          // Visual feedback for successful copy
          const button = event.target;
          const originalText = button.textContent;
          button.textContent = "Copied!";
          button.classList.add("bg-green-600", "text-white");
          setTimeout(() => {
            button.textContent = originalText;
            button.classList.remove("bg-green-600", "text-white");
          }, 2000);
        })
        .catch((err) => {
          console.error("Failed to copy code: ", err);
        });
    }
  };

  function addMessageToUI(role, content) {
    const messageElement = document.createElement("div");
    // Common classes for all messages
    messageElement.classList.add(
      "rounded-lg",
      "py-2",
      "px-4",
      "max-w-[80%]",
      "break-words"
    );

    if (role === "user") {
      messageElement.classList.add("self-end", "bg-blue-600", "text-white");
    } else {
      // model
      messageElement.classList.add(
        "self-start",
        "bg-gray-200",
        "text-gray-800"
      );
    }

    messageElement.textContent = content;
    chatBox.appendChild(messageElement);
    chatBox.scrollTop = chatBox.scrollHeight; // Scroll to bottom
    return messageElement;
  }
});
