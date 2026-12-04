
from flask import Flask, request, jsonify, session
import requests

from database import (
    create_conversation,
    save_message,
    get_conversations,
    get_messages
)

app = Flask(__name__, static_folder="frontend", static_url_path="")

app.secret_key = "intellibot-development-secret"

# Temporary development user
USER_ID = 1


# Home page
@app.route("/")
def home():
    return app.send_static_file("index.html")


# Send message to AI and save it in MySQL
@app.route("/chat", methods=["POST"])
def chat():
    try:
        data = request.get_json()

        if not data:
            return jsonify({"error": "Invalid request"}), 400

        message = data.get("message", "").strip()

        if not message:
            return jsonify({"error": "Message cannot be empty"}), 400

        # Create a conversation if one does not exist
        if "conversation_id" not in session:
            conversation_id = create_conversation(
                USER_ID,
                message[:50]
            )
            session["conversation_id"] = conversation_id

        conversation_id = session["conversation_id"]

        # Save user message
        save_message(conversation_id, "user", message)

        # Get AI response from Ollama
        url = "http://localhost:11434/api/generate"

        payload = {
            "model": "llama3.2",
            "prompt": message,
            "stream": False
        }

        response = requests.post(
            url,
            json=payload,
            timeout=120
        )

        response.raise_for_status()

        result = response.json()
        ai_reply = result["response"]

        # Save AI reply
        save_message(conversation_id, "assistant", ai_reply)

        return jsonify({
            "reply": ai_reply,
            "conversation_id": conversation_id
        })

    except requests.RequestException as error:
        print("Ollama Error:", error)
        return jsonify({
            "error": "Could not connect to Ollama"
        }), 503

    except Exception as error:
        print("Error:", error)
        return jsonify({
            "error": "Something went wrong"
        }), 500


# Get all previous conversations
@app.route("/conversations", methods=["GET"])
def conversations():
    try:
        chats = get_conversations(USER_ID)
        return jsonify(chats)

    except Exception as error:
        print("Error:", error)
        return jsonify({
            "error": "Could not load conversations"
        }), 500


# Load messages from a selected conversation
@app.route("/conversation/<int:conversation_id>", methods=["GET"])
def load_conversation(conversation_id):
    try:
        chats = get_conversations(USER_ID)

        # Check whether conversation belongs to this user
        if not any(
            chat["conversation_id"] == conversation_id
            for chat in chats
        ):
            return jsonify({
                "error": "Conversation not found"
            }), 404

        messages = get_messages(conversation_id)

        session["conversation_id"] = conversation_id

        return jsonify(messages)

    except Exception as error:
        print("Error:", error)
        return jsonify({
            "error": "Could not load messages"
        }), 500


# Start a new chat
@app.route("/new-chat", methods=["POST"])
def new_chat():
    session.pop("conversation_id", None)

    return jsonify({
        "message": "New chat started"
    })


# Run Flask application
if __name__ == "__main__":
    app.run(debug=True, port=5000)
