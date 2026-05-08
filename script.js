async function sendMessage() {

  const input = document.getElementById("prompt");
  const chatBox = document.getElementById("chat-box");

  const userMessage = input.value;

  // Prevent empty messages
  if(userMessage.trim() === ""){
    return;
  }

  // User Message
  chatBox.innerHTML += `
    <div class="user-message">${userMessage}</div>
  `;

  input.value = "";

  // Auto Scroll
  chatBox.scrollTop = chatBox.scrollHeight;

const API_KEY = "Enter Your OpenRouter API Key";

  try {

    // Thinking Message
    chatBox.innerHTML += `
      <div class="ai-message">Thinking...</div>
    `;

    chatBox.scrollTop = chatBox.scrollHeight;

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "openai/gpt-3.5-turbo",
          messages: [
            {
              role: "user",
              content: userMessage
            }
          ]
        })
      }
    );

    const result = await response.json();

    console.log(result);

    // Remove Thinking message
    const thinkingMessage =
    document.querySelector(".ai-message:last-child");

    thinkingMessage.remove();

    if(result.choices){

      const aiReply =
      result.choices[0].message.content;

      // AI Message
      chatBox.innerHTML += `
        <div class="ai-message">${aiReply}</div>
      `;

    } else {

      chatBox.innerHTML += `
        <div class="ai-message">
          ${result.error.message}
        </div>
      `;
    }

    // Auto Scroll
    chatBox.scrollTop = chatBox.scrollHeight;

  } catch(error){

    console.log(error);

    chatBox.innerHTML += `
      <div class="ai-message">
        Something went wrong
      </div>
    `;
  }
}

// Enter Key Support
document
.getElementById("prompt")
.addEventListener("keypress", function(event){

  if(event.key === "Enter"){
    sendMessage();
  }

});