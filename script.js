
// =============================================
// INTELLIBOT - INITIALIZATION
// =============================================

console.log("IntelliBot JavaScript Loaded Successfully!");

// HTML ELEMENTS
const input = document.querySelector("#message-input");
const sendButton = document.querySelector("#send-button");
const chatArea = document.querySelector(".chat-area");
const welcome = document.querySelector(".welcome");

const newChatButton = document.querySelector("#new-chat");
const recentChats = document.querySelector("#recent-chats");
const themeButton = document.querySelector("#theme-button");

// ATTACHMENT ELEMENTS
const attachButton = document.querySelector("#attach-button");
const attachmentMenu = document.querySelector("#attachment-menu");
const uploadFilesButton = document.querySelector("#upload-files");
const fileInput = document.querySelector("#file-input");
const filePreview = document.querySelector("#file-preview");

// SELECTED FILES
let selectedFiles = [];

// CURRENT MESSAGE STATE
let isSending = false;


// =============================================
// CHECK HTML ELEMENTS
// =============================================

if (
    !input ||
    !sendButton ||
    !chatArea ||
    !welcome ||
    !newChatButton ||
    !recentChats ||
    !themeButton
) {
    console.error("IntelliBot: Required HTML elements are missing.");
}


// =============================================
// CREATE CHAT MESSAGE CONTAINER
// =============================================

let messagesContainer = document.querySelector("#messages-container");

if (!messagesContainer) {

    messagesContainer = document.createElement("div");

    messagesContainer.id = "messages-container";

    messagesContainer.style.flex = "1";
    messagesContainer.style.minHeight = "0";
    messagesContainer.style.overflowY = "auto";
    messagesContainer.style.width = "100%";
    messagesContainer.style.padding = "10px 20px";

    chatArea.insertBefore(
        messagesContainer,
        document.querySelector(".input-section")
    );

}


// =============================================
// DISPLAY CHAT MESSAGES
// =============================================

function displayMessage(message, className) {

    const messageElement = document.createElement("div");

    messageElement.className = className;
    messageElement.textContent = message;

    messagesContainer.appendChild(messageElement);

    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    return messageElement;

}


// =============================================
// CLEAR CURRENT MESSAGES
// =============================================

function clearMessages() {

    messagesContainer.innerHTML = "";

}


// =============================================
// LOAD RECENT CONVERSATIONS
// =============================================

async function loadRecentChats() {

    try {

        const response = await fetch("/conversations");

        if (!response.ok) {
            throw new Error("Unable to load recent chats");
        }

        const conversations = await response.json();

        recentChats.innerHTML = "";

        if (!Array.isArray(conversations) || conversations.length === 0) {

            recentChats.innerHTML = "<p>No conversation yet</p>";

            return;

        }

        conversations.forEach(function(chat) {

            const chatItem = document.createElement("div");

            chatItem.textContent = chat.title || "New Chat";

            chatItem.className = "recent-chat-item";

            chatItem.addEventListener("click", function() {

                loadConversation(chat.conversation_id);

            });

            recentChats.appendChild(chatItem);

        });

    }

    catch (error) {

        console.error("Recent chats error:", error);

    }

}


// =============================================
// LOAD PREVIOUS CONVERSATION
// =============================================

async function loadConversation(conversationId) {

    try {

        const response = await fetch(
            `/conversation/${conversationId}`
        );

        const messages = await response.json();

        if (!response.ok) {

            throw new Error(
                messages.error || "Unable to load conversation"
            );

        }

        if (!Array.isArray(messages)) {

            throw new Error("Invalid conversation data");

        }

        clearMessages();

        welcome.style.display = "none";

        messages.forEach(function(message) {

            if (message.sender === "user") {

                displayMessage(
                    "You: " + message.message_text,
                    "user-message"
                );

            }

            else {

                displayMessage(
                    "IntelliBot: " + message.message_text,
                    "bot-message"
                );

            }

        });

    }

    catch (error) {

        console.error("Conversation loading error:", error);

        alert(error.message);

    }

}


// =============================================
// SEND MESSAGE TO FLASK AND OLLAMA
// =============================================

async function sendMessage() {

    const message = input.value.trim();

    if (isSending) {
        return;
    }

    if (message === "") {

        alert("Please enter a message!");

        input.focus();

        return;

    }

    isSending = true;

    sendButton.disabled = true;

    sendButton.textContent = "...";

    welcome.style.display = "none";

    // DISPLAY USER MESSAGE
    displayMessage(
        "You: " + message,
        "user-message"
    );

    input.value = "";

    try {

        console.log("Sending message to Flask...");

        const response = await fetch("/chat", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                message: message

            })

        });

        const data = await response.json();

        if (!response.ok) {

            throw new Error(
                data.error || "Flask server error"
            );

        }

        if (!data.reply) {

            throw new Error("AI response is empty");

        }

        // DISPLAY AI RESPONSE
        displayMessage(
            "IntelliBot: " + data.reply,
            "bot-message"
        );

        console.log("AI response received successfully!");

        // UPDATE RECENT CHATS
        await loadRecentChats();

    }

    catch (error) {

        displayMessage(
            "Error: " + error.message,
            "bot-message"
        );

        console.error("Message sending error:", error);

    }

    finally {

        isSending = false;

        sendButton.disabled = false;

        sendButton.textContent = "↑";

        input.focus();

    }

}


// =============================================
// SEND BUTTON CLICK
// =============================================

sendButton.addEventListener("click", function() {

    console.log("Send button clicked!");

    sendMessage();

});


// =============================================
// ENTER KEY TO SEND MESSAGE
// =============================================

input.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        event.preventDefault();

        sendMessage();

    }

});


// =============================================
// NEW CHAT
// =============================================

newChatButton.addEventListener("click", async function() {

    try {

        const response = await fetch("/new-chat", {

            method: "POST"

        });

        if (!response.ok) {

            throw new Error("Unable to start a new chat");

        }

        // CLEAR OLD MESSAGES
        clearMessages();

        // SHOW WELCOME SCREEN
        welcome.style.display = "flex";

        // CLEAR INPUT
        input.value = "";

        // CLEAR SELECTED FILES
        selectedFiles = [];

        fileInput.value = "";

        filePreview.innerHTML = "";

        // CLOSE ATTACHMENT MENU
        attachmentMenu.classList.remove("show");

        // REFRESH RECENT CHATS
        await loadRecentChats();

        input.focus();

    }

    catch (error) {

        console.error("New chat error:", error);

        alert(error.message);

    }

});


// =============================================
// DARK MODE / LIGHT MODE
// =============================================

themeButton.addEventListener("click", function() {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {

        themeButton.textContent = "🌙 Dark Mode";

    }

    else {

        themeButton.textContent = "☀️ Light Mode";

    }

});


// =============================================
// OPEN ATTACHMENT MENU
// =============================================

attachButton.addEventListener("click", function(event) {

    event.stopPropagation();

    const isOpen = attachmentMenu.classList.toggle("show");

    attachButton.setAttribute("aria-expanded", String(isOpen));

});


// =============================================
// CLOSE MENU WHEN CLICKING OUTSIDE
// =============================================

document.addEventListener("click", function(event) {

    if (!event.target.closest(".attachment-container")) {

        attachmentMenu.classList.remove("show");

        attachButton.setAttribute("aria-expanded", "false");

    }

});


// =============================================
// OPEN FILE SELECTOR
// =============================================

uploadFilesButton.addEventListener("click", function(event) {

    event.stopPropagation();

    attachmentMenu.classList.remove("show");

    attachButton.setAttribute("aria-expanded", "false");

    fileInput.click();

});


// =============================================
// DISPLAY SELECTED FILES
// =============================================

fileInput.addEventListener("change", function() {

    selectedFiles = Array.from(fileInput.files);

    filePreview.innerHTML = "";

    selectedFiles.forEach(function(file) {

        const fileItem = document.createElement("div");

        fileItem.className = "file-item";

        const fileName = document.createElement("span");

        fileName.textContent = "📎 " + file.name;

        fileItem.appendChild(fileName);

        filePreview.appendChild(fileItem);

    });

    console.log("Selected files:", selectedFiles);

});


// =============================================
// LOAD RECENT CHATS WHEN APP OPENS
// =============================================

loadRecentChats();

