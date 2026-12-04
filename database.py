import mysql.connector

# Connect to MySQL
def get_connection():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="",
        database="intellibot_db"
    )


# Create a new conversation
def create_conversation(user_id, title="New Chat"):
    connection = get_connection()
    cursor = connection.cursor()

    query = """
        INSERT INTO conversations (user_id, title)
        VALUES (%s, %s)
    """

    cursor.execute(query, (user_id, title))
    connection.commit()

    conversation_id = cursor.lastrowid

    cursor.close()
    connection.close()

    return conversation_id


# Save user message or AI reply
def save_message(conversation_id, sender, message_text):
    connection = get_connection()
    cursor = connection.cursor()

    query = """
        INSERT INTO messages
        (conversation_id, sender, message_text)
        VALUES (%s, %s, %s)
    """

    cursor.execute(query, (conversation_id, sender, message_text))
    connection.commit()

    cursor.close()
    connection.close()


# Retrieve all conversations
def get_conversations(user_id):
    connection = get_connection()
    cursor = connection.cursor(dictionary=True)

    query = """
        SELECT * FROM conversations
        WHERE user_id = %s
        ORDER BY created_at DESC
    """

    cursor.execute(query, (user_id,))
    conversations = cursor.fetchall()

    cursor.close()
    connection.close()

    return conversations


# Retrieve messages from a conversation
def get_messages(conversation_id):
    connection = get_connection()
    cursor = connection.cursor(dictionary=True)

    query = """
        SELECT * FROM messages
        WHERE conversation_id = %s
        ORDER BY sent_at ASC
    """

    cursor.execute(query, (conversation_id,))
    messages = cursor.fetchall()

    cursor.close()
    connection.close()

    return messages

# Test database connection
if __name__ == "__main__":
    try:
        connection = get_connection()
        print("MySQL Database Connected Successfully!")
        connection.close()

    except mysql.connector.Error as error:
        print("Database Connection Failed:", error)